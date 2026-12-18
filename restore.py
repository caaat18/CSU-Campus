"""还原 CSU Campus 的 GitHub Release 文件。需要 Python 3.9 或更新版本，无第三方依赖。"""
import argparse
import hashlib
from http.client import HTTPException
import json
from pathlib import Path
import re
import stat
import sys
from urllib.parse import quote
from urllib.request import Request, urlopen
import zipfile
import zlib


ROOT = Path(__file__).resolve().parent
MANIFEST = "release-manifest.json"
CACHE = ".csucache"
CHUNK = 2 * 1024 * 1024
DEVICE = re.compile(r"(?:CON|PRN|AUX|NUL|CONIN\$|CONOUT\$|(?:COM|LPT)[0-9¹²³])", re.I)


def unique(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"清单中的键重复了　{key}")
        result[key] = value
    return result


def checked(name):
    """清单及 ZIP 只接受可在 Windows 和 POSIX 上安全使用的相对路径。"""
    if not isinstance(name, str) or re.search(r'[\\:*?"<>|\x00-\x1f]', name):
        raise ValueError(f"非法文件名　{name!r}")
    for part in name.split("/"):
        if (not part or part.endswith((".", " ")) or part.casefold() in (".git", CACHE)
                or DEVICE.fullmatch(part.split(".", 1)[0].rstrip())):
            raise ValueError(f"非法相对路径　{name!r}")
    return name


def regular(root, name):
    """拒绝符号链接、Windows 联接点以及中间目录中的其他重解析点。"""
    path = root
    parts = name.split("/")
    for i, part in enumerate(parts):
        path = path / part
        try:
            s = path.lstat()
        except FileNotFoundError:
            continue
        if (stat.S_ISLNK(s.st_mode)
                or getattr(s, "st_file_attributes", 0) & getattr(stat, "FILE_ATTRIBUTE_REPARSE_POINT", 0x400)):
            raise ValueError(f"拒绝经过链接或联接点　{path}")
        if not (stat.S_ISREG if i == len(parts) - 1 else stat.S_ISDIR)(s.st_mode):
            raise ValueError(f"文件或目录类型不匹配　{path}")
    return path


def read_manifest():
    with regular(ROOT, MANIFEST).open(encoding="utf-8-sig") as f:
        info = json.load(f, object_pairs_hook=unique)
    repo, tag = info["repository"], info["tag"]
    if not re.fullmatch(r"[\w.-]+/[\w.-]+", repo) or not re.fullmatch(r"[\w.+-]+", tag):
        raise ValueError("仓库名称或版本号无效")
    checked(repo)
    checked(tag)
    expected = {}
    for name, sha in info["files"].items():
        expected[checked(name)] = sha
    for filename, meta in info["assets"].items():
        if not checked(filename).isascii() or "/" in filename:
            raise ValueError(f"非法发布文件名　{filename}")
        if (not isinstance(meta["size"], int) or meta["size"] < 0
                or not re.fullmatch("[0-9a-f]{64}", meta["sha256"])):
            raise ValueError(f"大小或校验值无效　{filename}")
        if ("paths" in meta) == ("members" in meta):
            raise ValueError(f"请为 {filename} 指定 paths 或 members 中的一项")
        if "paths" in meta:
            if not isinstance(meta["paths"], list):
                raise ValueError(f"paths 必须是列表　{filename}")
            entries = ((p, meta["sha256"]) for p in meta["paths"])
        else:
            entries = meta["members"].items()
        for name, sha in entries:
            if checked(name) in expected:
                raise ValueError(f"重复目标　{name}")
            expected[name] = sha
    seen = set()
    for name, sha in expected.items():
        if not re.fullmatch("[0-9a-f]{64}", sha) or name.casefold() in seen:
            raise ValueError(f"目标重复或校验值无效　{name}")
        seen.add(name.casefold())
    for name in seen:
        if any(p.as_posix() in seen for p in Path(name).parents):
            raise ValueError(f"文件和文件夹重名　{name}")
    return info, expected


def check_file(path, sha, size=None):
    if size is not None and path.stat().st_size != size:
        raise ValueError(f"文件大小不符　{path}")
    h = hashlib.sha256()
    with path.open("rb") as f:
        for data in iter(lambda: f.read(CHUNK), b""):
            h.update(data)
    if h.hexdigest() != sha:
        raise ValueError(f"SHA-256 不符　{path}")


def write_new(source, path, sha, size=None):
    # 每个目标独立写入。排他创建，以免覆盖检查完成后才出现的同名文件。
    path.parent.mkdir(parents=True, exist_ok=True)
    output = path.open("xb")
    try:
        h = hashlib.sha256()
        total = 0
        with output:
            for data in iter(lambda: source.read(CHUNK), b""):
                total += len(data)
                if size is not None and total > size:
                    raise ValueError(f"下载超出预期大小　{path}")
                h.update(data)
                output.write(data)
        if (size is not None and total != size) or h.hexdigest() != sha:
            raise ValueError(f"写入校验未通过　{path}")
    except BaseException:
        path.unlink(missing_ok=True)
        raise


def get_asset(info, name, folder):
    meta = info["assets"][name]
    digest, size = meta["sha256"], meta["size"]
    if folder is None:
        path = regular(ROOT, f"{CACHE}/{info['tag']}/{name}")
    else:
        path = regular(folder, name)
    if path.exists():
        check_file(path, digest, size)
    elif folder is not None:
        raise ValueError(f"离线目录缺少发布文件　{path}")
    else:
        url = f"https://github.com/{info['repository']}/releases/download/{quote(info['tag'])}/{quote(name)}"
        print(f"下载 {name}　{size / 2**20:.1f} MiB", flush=True)
        with urlopen(Request(url, headers={"User-Agent": "CSU-Campus-restore"}), timeout=90) as stream:
            write_new(stream, path, digest, size)
    return path


def restore_zip(path, names, dest, expected):
    with zipfile.ZipFile(path) as archive:
        safe = {}
        for member in archive.infolist():
            name = checked(member.orig_filename.removesuffix("/") if member.is_dir() else member.orig_filename)
            mode = stat.S_IFMT(member.external_attr >> 16)
            if name in safe or mode not in (0, stat.S_IFREG, stat.S_IFDIR):
                raise ValueError(f"压缩包内有重复文件或特殊文件　{name}")
            safe[name] = member
        for name in names:
            if name not in safe or safe[name].is_dir():
                raise ValueError(f"{path.name} 缺少文件　{name}")
            with archive.open(safe[name]) as stream:
                write_new(stream, regular(dest, name), expected[name])


def main():
    parser = argparse.ArgumentParser(description=__doc__, epilog="默认在仓库目录还原全部项目。已修改的文件不会被覆盖。")
    parser.add_argument("--project", nargs="+", action="extend", metavar="项目", help="只处理指定根目录，例如 CSU-2026 04-Roam")
    parser.add_argument("--from-dir", type=Path, metavar="目录", help="从本地 Release 文件夹读取，完全离线")
    parser.add_argument("--dest", type=Path, metavar="目录", help="将 Git 源文件和发布文件一并还原至此目录")
    parser.add_argument("--verify-only", action="store_true", help="只校验目标目录，不下载、不写入")
    args = parser.parse_args()
    info, expected = read_manifest()
    dest = args.dest.expanduser().resolve() if args.dest else ROOT
    folder = args.from_dir.expanduser().resolve() if args.from_dir else None
    if args.project:
        wanted = set(args.project)
        valid = {p.split("/")[0] for p in expected}
        if wanted - valid:
            raise ValueError(f"未知项目　{', '.join(sorted(wanted - valid))}。可选项有 {', '.join(sorted(valid))}")
        expected = {p: h for p, h in expected.items() if p.split("/")[0] in wanted}
    if not expected:
        raise ValueError("清单没有列出需要处理的文件")
    print(f"{info['repository']}　{info['tag']}　共 {len(expected)} 个文件\n目标目录　{dest}", flush=True)
    missing = set()
    errors = []
    # 先检查整个目标集合，发现冲突时不写入任何新文件。
    for name, sha in expected.items():
        path = regular(dest, name)
        if not path.exists():
            missing.add(name)
            if args.verify_only or (name in info["files"] and dest == ROOT):
                errors.append(f"缺少文件　{name}")
        else:
            try:
                check_file(path, sha)
            except ValueError as exc:
                errors.append(str(exc))
    if errors:
        print("\n".join(errors[:20]), file=sys.stderr)
        raise ValueError(f"{len(errors)} 个文件缺失或有变动。请保留修改并用完整仓库还原到空目录。")
    if not missing:
        print(f"校验通过，{len(expected)} 个文件全部匹配。")
        return
    print(f"已有 {len(expected) - len(missing)} 个文件匹配，将还原 {len(missing)} 个文件。", flush=True)
    for name in info["files"]:
        if name in missing:
            with regular(ROOT, name).open("rb") as stream:
                write_new(stream, regular(dest, name), expected[name])
    for filename, meta in info["assets"].items():
        paths = [p for p in meta.get("paths", meta.get("members")) if p in missing]
        if not paths:
            continue
        print(f"处理 {filename}　{len(paths)} 个目标", flush=True)
        asset = get_asset(info, filename, folder)
        if "members" in meta:
            restore_zip(asset, paths, dest, expected)
        else:
            for name in paths:
                with asset.open("rb") as stream:
                    write_new(stream, regular(dest, name), expected[name])
    print(f"还原完成，{len(expected)} 个文件均已通过 SHA-256 校验。")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit("操作已取消。可重新运行同一条命令继续还原。")
    except (OSError, HTTPException, ValueError, TypeError, KeyError, AttributeError,
            zipfile.BadZipFile, zlib.error, RuntimeError) as error:
        sys.exit(f"还原未完成　{error}")
