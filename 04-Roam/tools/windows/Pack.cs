using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Text;

// Usage: Pack.exe source-directory fresh-build-directory
internal static class Pack
{
    static ZipArchiveEntry Entry(ZipArchive z, string name)
    {
        ZipArchiveEntry e = z.CreateEntry(name, CompressionLevel.Optimal);
        e.LastWriteTime = new DateTimeOffset(2026, 1, 1, 0, 0, 0, TimeSpan.Zero);
        return e;
    }
    static int Main(string[] args)
    {
        try {
            if (args.Length != 2) return 2;
            string root = Path.GetFullPath(args[0]), stage = Path.GetFullPath(args[1]);
            string zipPath = Files.Inside(stage, "World.zip");
            string[] fileNames = Files.Tree(root).OrderBy(v => v, StringComparer.Ordinal).ToArray();
            var names = new HashSet<string>(fileNames, StringComparer.OrdinalIgnoreCase);
            Files.Require(!names.Contains(Files.Manifest) && names.Count == fileNames.Length
                && fileNames.Contains("index.html") && fileNames.Length <= 20000,
                "Missing index.html, duplicate file names or reserved file name.");
            var list = new StringBuilder();
            long total = 0;
            using (var stream = new FileStream(zipPath, FileMode.CreateNew, FileAccess.Write, FileShare.None))
            using (var z = new ZipArchive(stream, ZipArchiveMode.Create, false, Files.Utf8)) {
                foreach (string name in fileNames) {
                    string full = Files.Inside(root, name);
                    using (var from = new FileStream(full, FileMode.Open, FileAccess.Read, FileShare.Read)) {
                        string digest = Files.Hash(from);
                        total = checked(total + from.Length);
                        Files.Require(total < 1024L*1024*1024, "Payload too large.");
                        list.Append(digest).Append('\t').Append(from.Length.ToString(CultureInfo.InvariantCulture))
                            .Append('\t').Append(name).Append('\n');
                        from.Position = 0;
                        using (var to = Entry(z, name).Open()) from.CopyTo(to);
                    }
                }
                using (var to = new StreamWriter(Entry(z, Files.Manifest).Open(), Files.Utf8)) to.Write(list.ToString());
            }
            string hash;
            using (var f = File.OpenRead(zipPath)) hash = Files.Hash(f);
            string source = "internal static class Site { internal const string Hash = \"" + hash + "\"; }";
            using (var file = new FileStream(Files.Inside(stage, "Site.cs"), FileMode.CreateNew))
            using (var text = new StreamWriter(file, Files.Utf8)) text.WriteLine(source);
            Console.WriteLine("Web bundle: {0} files, {1} bytes, zip {2} bytes", fileNames.Length, total, new FileInfo(zipPath).Length);
            Console.WriteLine("Web archive SHA-256: " + hash);
            return 0;
        } catch (Exception e) {
            Console.Error.WriteLine(e.Message);
            return 1;
        }
    }
}
