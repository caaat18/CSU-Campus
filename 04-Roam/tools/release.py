"""Assemble a distributable offline website or an editable, self-contained Windows build tree."""
from pathlib import Path
import hashlib, os, sys, zipfile
from uuid import uuid4
root=Path(__file__).resolve().parents[1]
work=root/'work'
work.mkdir(exist_ok=True)
def digest(f):
    h=hashlib.sha256()
    while chunk:=f.read(1<<20):
        h.update(chunk)
    return h.hexdigest()
def sha(path):
    with path.open('rb') as f:
        return digest(f)
def gather(path):
    if path.is_file():
        return [path]
    if not path.is_dir():
        raise FileNotFoundError(path)
    files=[]
    for f in path.rglob('*'):
        if any(d in f.parts for d in ('__pycache__','.cache','.git')):continue
        if f.is_symlink() or not f.is_file() or f.suffix in ('.pyc','.blend1','.tmp','.log'):continue
        assert f.resolve().is_relative_to(root)
        files.append(f)
    return sorted(files)
def build(dest,prefix,basis,files):
    temp=work/('release-'+uuid4().hex+'.tmp')
    if dest.exists():
        raise FileExistsError('Please rename existing '+str(dest))
    records={}
    with zipfile.ZipFile(temp,'x',allowZip64=True,compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
        for f in files:
            name=prefix+'/'+f.relative_to(basis).as_posix()
            assert name not in records
            records[name]=sha(f)
            method=zipfile.ZIP_STORED if f.suffix in ('.blend','.jpg','.png','.exe','.zip') else zipfile.ZIP_DEFLATED
            z.write(f,name,compress_type=method)
        z.writestr(prefix+'/SHA256SUMS.txt',''.join(h+'  '+n[len(prefix)+1:]+'\n' for n,h in records.items()))
    with zipfile.ZipFile(temp) as z:
        assert z.testzip() is None
        for name,h in records.items():
            with z.open(name) as f:
                assert digest(f)==h, name
        if basis==root/'web':
            trial=work/('browser-test-'+uuid4().hex[:8])
            z.extractall(trial)
            (work/'standalone-web.path').write_text(str((trial/prefix/'index.html').relative_to(root)),encoding='utf8')
    os.rename(temp,dest)
    print(dest.name, len(records),'files',dest.stat().st_size,'bytes, CRC32 and SHA256 PASS',flush=True)
def main(mode):
    web=root/'湘行-网页版.zip'
    src=root/'湘行-工程.zip'
    app=root/'湘行.exe'
    if mode in ('web','all'):
        build(web,'湘行',root/'web',gather(root/'web'))
    if mode in ('project','all'):
        files=[]
        for folder in ('src','tools','web','models','测试','模型与资料','node_modules','README.md','package.json','package-lock.json','湘行.exe'):
            files.extend(gather(root/folder))
        build(src,'04-Roam',root,files)
    sums=[sha(f)+'  '+f.name for f in (app,web,src) if f.is_file()]
    (root/'校验值.txt').write_text('\n'.join(sums)+'\n',encoding='utf8')
    print(*sums,sep='\n')
if __name__=='__main__':
    main(sys.argv[1] if len(sys.argv)>1 else 'all')
