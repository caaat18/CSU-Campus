using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Globalization;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;

[assembly: AssemblyTitle("湘行 · ROAM")]
[assembly: AssemblyDescription("湘行 · 中南大学六校区漫游")]
[assembly: AssemblyCompany("ROAM")]
[assembly: AssemblyProduct("湘行 · ROAM")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

internal static class Launcher
{
    const string Name = "湘行 · ROAM";
    const string Signature = "ROAM-CSU-DESKTOP/1";
    const string Token = ".roam-local";
    const string Payload = "roam.world";

    // A pre-existing non-game folder is never adopted as either a cache or profile.
    static string Owned(string parent, string label)
    {
        Files.Plain(parent, true);
        for (int i = 0; i < 24; i++) {
            string sub = i == 0 ? label : label + "." + i.ToString(CultureInfo.InvariantCulture);
            string dir = Files.Inside(parent, sub);
            string marker = Files.Inside(dir, Token);
            if (File.Exists(dir)) continue;
            if (!Directory.Exists(dir)) {
                Files.EnsureChild(parent, sub);
                using (var f = new FileStream(marker, FileMode.CreateNew, FileAccess.Write))
                using (var w = new StreamWriter(f, Files.Utf8)) w.Write(Signature);
                return dir;
            }
            Files.Plain(dir, true);
            if (!File.Exists(marker)) continue;
            Files.Plain(marker, false);
            if (new FileInfo(marker).Length == Signature.Length && File.ReadAllText(marker, Files.Utf8) == Signature)
                return dir;
        }
        throw new IOException("没有可用的游戏缓存目录。");
    }
    static string LocalDirectory(string path, bool test)
    {
        Files.Require(!String.IsNullOrWhiteSpace(path), "找不到本地应用目录");
        string full = Path.GetFullPath(path);
        Files.Require(full.Length >= 3 && Char.IsLetter(full[0]) && full[1] == ':' && full[2] == '\\',
            "请使用本地磁盘上的目录");
        // Reject directory links leading away from the chosen local location.
        for (DirectoryInfo p = new DirectoryInfo(full); p != null; p = p.Parent)
            if (p.Exists) Files.Plain(p.FullName, true);
        if (test) Directory.CreateDirectory(full);
        Files.Plain(full, true);
        return full;
    }
    sealed class Asset
    {
        internal readonly ZipArchiveEntry Entry;
        internal readonly string Expected;
        internal Asset(ZipArchiveEntry e, string hash) { Entry=e; Expected=hash; }
    }
    static List<Asset> ReadList(ZipArchive zip)
    {
        var catalog = zip.GetEntry(Files.Manifest);
        Files.Require(catalog != null && catalog.Length <= 16000000 && zip.Entries.Count <= 20001,
            "内置资源清单异常");
        var unique = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var assets = new List<Asset>();
        long bytes = 0;
        using (var text = new StreamReader(catalog.Open(), Files.Utf8)) {
            string row;
            while ((row = text.ReadLine()) != null) {
                string[] v = row.Split('\t');
                Files.Require(v.Length == 3 && v[0].Length == 64 && v[0].All(Uri.IsHexDigit), "完整性记录格式错误");
                string rel = Files.Relative(v[2]);
                var entry = zip.GetEntry(rel);
                Files.Require(unique.Add(rel) && entry != null && rel != Files.Manifest &&
                    entry.Length.ToString(CultureInfo.InvariantCulture) == v[1], "内置资源数量或大小不符");
                bytes = checked(bytes + entry.Length);
                Files.Require(bytes < 1024L*1024*1024, "资源包过大");
                assets.Add(new Asset(entry, v[0]));
            }
        }
        Files.Require(assets.Count + 1 == zip.Entries.Count && unique.Contains("index.html"), "入口文件缺失");
        return assets;
    }
    static bool Matches(string dir, List<Asset> assets)
    {
        if (!Directory.Exists(dir)) return false;
        Files.Plain(dir, true);
        var present = new HashSet<string>(Files.Tree(dir), StringComparer.Ordinal);
        if (present.Count != assets.Count) return false;
        foreach (Asset file in assets) {
            string name = file.Entry.FullName;
            if (!present.Contains(name)) return false;
            string path = Files.Inside(dir, name);
            Files.Plain(path, false);
            using (var f = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.Read)) {
                if (f.Length != file.Entry.Length || Files.Hash(f) != file.Expected) return false;
            }
        }
        return true;
    }
    static string Install(string root, List<Asset> assets, out bool reused)
    {
        reused = false;
        for (int n=0; n<48; n++) {
            string suffix = n == 0 ? "" : "." + n.ToString(CultureInfo.InvariantCulture);
            string dir = Files.Inside(root, "v-" + Site.Hash + suffix);
            if (File.Exists(dir)) continue;
            if (Directory.Exists(dir)) {
                if (!Matches(dir, assets)) continue; // keep changed files untouched
                reused = true;
                return dir;
            }
            // New private staging directory. Existing folders are never overwritten.
            string name = "staging-" + Guid.NewGuid().ToString("N");
            string stage = Files.Inside(root, name);
            Files.Require(!Directory.Exists(stage), "暂存目录冲突");
            Files.EnsureChild(root, name);
            foreach (Asset asset in assets) {
                string rel = asset.Entry.FullName;
                string output = Files.Inside(stage, rel);
                int slash = rel.LastIndexOf('/');
                if (slash > 0) Files.EnsureChild(stage, rel.Substring(0, slash));
                using (Stream from = asset.Entry.Open())
                using (var to = new FileStream(output, FileMode.CreateNew, FileAccess.Write, FileShare.None))
                    from.CopyTo(to);
            }
            Files.Require(Matches(stage, assets), "解压后的资源校验失败。请重新获取完整程序。");
            Directory.Move(stage, dir);
            return dir;
        }
        throw new IOException("无法选择有效的资源目录。");
    }
    static string Browser(out bool edge)
    {
        string[] locations = {
            Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86),
            Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles),
            Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData)
        };
        string[] rel = { @"Microsoft\Edge\Application\msedge.exe", @"Google\Chrome\Application\chrome.exe" };
        for (int i=0; i<rel.Length; i++) foreach (string folder in locations) {
            if (String.IsNullOrWhiteSpace(folder)) continue;
            string exe = Path.Combine(folder, rel[i]);
            if (File.Exists(exe)) { edge = i == 0; return exe; }
        }
        edge = false;
        return "";
    }
    static string Args(string url, string profile)
    {
        // Keep the normal Chromium security model and hardware acceleration policy.
        return "--no-first-run --no-default-browser-check --disable-sync --disable-background-networking " +
            "--disable-background-mode --user-data-dir=\"" + profile + "\" --app=\"" + url + "\"";
    }
    static void Open(bool test, string location)
    {
        string parent = LocalDirectory(location, test);
        string root = Owned(parent, "RoamCSU"), dir;
        bool reused; int count;
        using (Stream data = Assembly.GetExecutingAssembly().GetManifestResourceStream(Payload)) {
            Files.Require(data != null && Files.Hash(data) == Site.Hash, "资源包校验失败。请重新获取完整的湘行程序。");
            data.Position = 0;
            using (var archive = new ZipArchive(data, ZipArchiveMode.Read, true, Files.Utf8)) {
                var files = ReadList(archive);
                count = files.Count;
                dir = Install(root, files, out reused);
            }
        }
        var page = new Uri(Files.Inside(dir, "index.html"), UriKind.Absolute);
        Files.Require(page.IsFile && !page.IsUnc && File.Exists(page.LocalPath), "本地入口路径无效");
        bool edge;
        string exe = Browser(out edge);
        string label = edge ? "Edge" : "Chrome";
        if (test) {
            // No browser is started and no browser profile is created in verify mode.
            string output = "SHA256=" + Site.Hash + "\nCount=" + count + "\nReused=" + reused +
                "\nEntry=" + page.LocalPath + "\nUrl=" + page.AbsoluteUri + "\nBrowser=" + exe +
                "\nArguments=" + Args(page.AbsoluteUri, Files.Inside(root, label)) + "\n";
            string result = Files.Inside(root, "verified-" + Guid.NewGuid().ToString("N") + ".txt");
            using (var f = new FileStream(result, FileMode.CreateNew, FileAccess.Write))
            using (var w = new StreamWriter(f, Files.Utf8)) w.Write(output);
            return;
        }
        if (exe.Length == 0)
            throw new FileNotFoundException("需要本机安装 Microsoft Edge 或 Google Chrome。也可解压网页版，在支持 WebGL 2 的浏览器中打开 index.html。");
        string profile = Owned(root, label);
        var start = new ProcessStartInfo(exe, Args(page.AbsoluteUri, profile)) {
            UseShellExecute = false, WorkingDirectory = Path.GetDirectoryName(exe)
        };
        using (Process process = Process.Start(start)) {
            if (process == null) throw new IOException("窗口未能启动。可改用解压后的网页版。");
        }
    }
    [STAThread]
    static int Main(string[] args)
    {
        bool test = args.Length == 2 && args[0] == "--verify";
        if (!test && args.Length > 0) return 2;
        string location = test ? args[1] : Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData);
        try {
            using (var mutex = new Mutex(false, @"Local\ROAM-CSU-6F4D90C4-B154-4FC2-9E76-3ED88453122A")) {
                bool owned;
                try { owned = mutex.WaitOne(TimeSpan.FromSeconds(100)); }
                catch (AbandonedMutexException) { owned = true; }
                if (!owned) throw new IOException("另一份程序仍在准备资源。请稍后重试。");
                try { Open(test, location); }
                finally { mutex.ReleaseMutex(); }
            }
            return 0;
        } catch (Exception issue) {
            if (!test) MessageBox.Show(issue.Message, Name, MessageBoxButtons.OK, MessageBoxIcon.Error);
            return issue is InvalidDataException ? 3 : 5;
        }
    }
}
