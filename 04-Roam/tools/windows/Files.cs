using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using System.Text;

// Shared build-time and runtime validation. Compatible with the Framework C# compiler.
internal static class Files
{
    internal const string Manifest = ".roam.sha256";
    internal static readonly Encoding Utf8 = new UTF8Encoding(false, true);
    internal static string Hex(byte[] bytes)
    {
        return BitConverter.ToString(bytes).Replace("-", "").ToLowerInvariant();
    }
    internal static string Hash(Stream input)
    {
        using (SHA256 sha = SHA256.Create()) return Hex(sha.ComputeHash(input));
    }
    internal static void Require(bool condition, string message)
    {
        if (!condition) throw new InvalidDataException(message);
    }
    internal static string Relative(string value)
    {
        Require(!String.IsNullOrEmpty(value) && value.Length <= 145
            && !value.Contains('\\') && !value.StartsWith("/", StringComparison.Ordinal), "路径必须是普通相对路径");
        foreach (string segment in value.Split('/')) {
            string stem = segment.Split('.')[0].Trim().ToUpperInvariant();
            Require(segment.Length > 0 && !segment.EndsWith(".") && !segment.EndsWith(" ")
                && segment.IndexOfAny(Path.GetInvalidFileNameChars()) == -1
                && !segment.Any(Char.IsControl) && !segment.Contains(':')
                && stem != "CON" && stem != "AUX" && stem != "PRN" && stem != "NUL"
                && stem != "CONIN$" && stem != "CONOUT$"
                && !(stem.Length == 4 && (stem.StartsWith("COM") || stem.StartsWith("LPT"))
                    && "0123456789¹²³".Contains(stem[3].ToString())), "资源名无效");
        }
        return value;
    }
    internal static string Inside(string root, string rel)
    {
        string dir = Path.GetFullPath(root).TrimEnd('\\') + "\\";
        string full = Path.GetFullPath(Path.Combine(dir, Relative(rel).Replace('/','\\')));
        Require(full.StartsWith(dir, StringComparison.OrdinalIgnoreCase) && full.Length < 248,
            "请改用较短的本地文件夹路径");
        return full;
    }
    internal static void Plain(string full, bool expectDirectory)
    {
        FileAttributes a = File.GetAttributes(full);
        Require((a & FileAttributes.ReparsePoint) == 0
            && ((a & FileAttributes.Directory) != 0) == expectDirectory,
            "无法使用链接、挂载点或类型不符的路径");
    }
    internal static string EnsureChild(string root, string rel)
    {
        string dir = Path.GetFullPath(root);
        Plain(dir, true);
        foreach (string sub in Relative(rel).Split('/')) {
            dir = Inside(dir, sub);
            Directory.CreateDirectory(dir);
            Plain(dir, true);
        }
        return dir;
    }
    internal static IEnumerable<string> Tree(string root)
    {
        Plain(root, true);
        foreach (string file in Directory.GetFiles(root)) {
            Plain(file, false);
            yield return Relative(Path.GetFileName(file));
        }
        foreach (string dir in Directory.GetDirectories(root)) {
            Plain(dir, true);
            foreach (string item in Tree(dir)) yield return Relative(Path.GetFileName(dir) + "/" + item);
        }
    }
}
