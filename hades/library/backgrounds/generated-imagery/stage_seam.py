#!/usr/bin/env python3
"""Stage only the exact PUBLIC REVIEW seam package into a checked-out public site. No git push."""
import argparse, hashlib, json, zipfile
from pathlib import Path
ZIP_NAME='HADES_Seam_Render_REVIEW.zip'
ZIP_SHA='82d0f83c27a7ac58f2283879a7464bc3a498771f9a199d89d66327b490a21461'
DEST='hades/library/backgrounds/generated-imagery/native-seam-review'
MEMBERS={
'proofs/HADES_Seam_Classic_16x9_REVIEW.mp4':'f7f33eb529a83e147faaa2d1975b86e0bda16aa4b28c6af122464c85e7ceec6a',
'proofs/HADES_Seam_Classic_1x1_REVIEW.mp4':'f037b3977e34fc226b76b478c789bf3d69cd9b776198f0fe734a1a87f210d5fd',
'proofs/HADES_Seam_Classic_9x16_REVIEW.mp4':'ada77d5c9f7bbfee5046f1aac0f6039f0b531f65550d33d026a1607f73240976',
'proofs/HADES_Seam_Modern_16x9_REVIEW.mp4':'778bc20a18da1658f6861cfee77a58aaef5a6d203c07443824cf3b5bca40697c',
'proofs/HADES_Seam_Modern_1x1_REVIEW.mp4':'381a3c0f0d20397581978b0a1fa491693150b58017cfdd9f4ad16fb56dbf529f',
'proofs/HADES_Seam_Modern_9x16_REVIEW.mp4':'99cfdb5d1a0ceabb4ef3907be6f423756f7bae7fd9e1723b10cb740527a805b3',
'inputs/vermillion_stitched_charcoal_fabric_folds.png':'d8d6d8b3d18c4426f68025e8c8cb7ef88ab8445c6a4ad425f057b5fc7c8f2232'}
def sha(b): return hashlib.sha256(b).hexdigest()
def stage(archive,root,apply=False):
    root=root.resolve(); b=archive.read_bytes()
    if sha(b)!=ZIP_SHA: raise ValueError('ZIP hash mismatch; no files written')
    if not (root/'site/public/hades').is_dir() or not (root/'hades').is_dir(): raise ValueError('Expected public site checkout with both HADES roots')
    payload={}
    with zipfile.ZipFile(archive) as z:
        for name,h in MEMBERS.items():
            if z.namelist().count(name)!=1: raise ValueError('Missing or duplicate member: '+name)
            data=z.read(name)
            if sha(data)!=h: raise ValueError('Member hash mismatch: '+name)
            payload[Path(name).name]=data
    # Do not publish the whole ZIP: only explicitly allowlisted members are staged.
    manifest={'status':'REVIEW','scope':'native bytes staged locally; live hosting OPEN','files':[{'name':n,'bytes':len(d),'sha256':sha(d)} for n,d in payload.items()]}
    payload['manifest.REVIEW.json']=(json.dumps(manifest,indent=2)+'\n').encode()
    paths=[]
    for prefix in ('site/public',''):
        for name,data in payload.items():
            p=root/prefix/DEST/name
            if p.resolve()!=p or not p.is_relative_to(root): raise ValueError('Unexpected symlink/path: '+str(p))
            if p.exists() and p.read_bytes()!=data: raise ValueError('Refusing to overwrite differing file: '+str(p))
            paths.append((p,data))
    if apply:
        for p,data in paths:
            p.parent.mkdir(parents=True,exist_ok=True)
            if not p.exists():
                with p.open('xb') as f: f.write(data)
            if p.read_bytes()!=data: raise IOError('Readback mismatch: '+str(p))
    return {'mode':'applied locally' if apply else 'dry-run','files':len(paths),'paths':[str(p.relative_to(root)) for p,_ in paths]}
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('archive',type=Path);p.add_argument('site_root',type=Path);p.add_argument('--apply',action='store_true');a=p.parse_args();print(json.dumps(stage(a.archive,a.site_root,a.apply),indent=2))
