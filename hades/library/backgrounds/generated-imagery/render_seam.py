#!/usr/bin/env python3
"""HADES Textile Seam frame-exact REVIEW export. Pillow + FFmpeg; no audio."""
import argparse, hashlib, json, subprocess
from pathlib import Path
from PIL import Image, ImageOps

SIZES = {'16x9': (1280,720), '1x1': (720,720), '9x16': (720,1280)}
FPS, FRAMES = 24, 96

def ease(x):
    x = max(0., min(1., x))
    return x*x*(3-2*x)

def cover(path, size):
    with Image.open(path) as src:
        return ImageOps.fit(ImageOps.exif_transpose(src).convert('RGB'), size, Image.Resampling.LANCZOS)

def frame(images, index, mode):
    a,b,c = images
    w,h = a.size
    t = index/(FRAMES-1)
    result = a.copy()
    classic = mode == 'Classic'
    for layer,v in ((b,ease((t-.05)/.40)),(c,ease((t-.55)/.40))):
        n = round(v*w)
        if n:
            x = w-n if classic else 0
            result.paste(layer.crop((x,0,x+n,h)),(x,0))
        if 0 < n < w:
            edge = w-n if classic else n
            thickness = max(2,round(w*.003))
            x = max(0,edge-thickness//2)
            result.paste((239,75,50),(x,0,min(w,x+thickness),h))
    return result

def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()

def render(inputs, out, ratio, mode):
    size=SIZES[ratio]; w,h=size
    imgs=[cover(p,size) for p in inputs]
    assert frame(imgs,0,mode).tobytes()==imgs[0].tobytes()
    assert frame(imgs,FRAMES-1,mode).tobytes()==imgs[2].tobytes()
    assert frame(imgs,48,mode).tobytes()==imgs[1].tobytes()
    target=out/f'HADES_Seam_{mode}_{ratio}_REVIEW.mp4'
    temp=target.with_suffix('.partial.mp4')
    cmd=['ffmpeg','-hide_banner','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{w}x{h}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-threads','2','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',str(temp)]
    with subprocess.Popen(cmd,stdin=subprocess.PIPE) as p:
        try:
            for i in range(FRAMES): p.stdin.write(frame(imgs,i,mode).tobytes())
        finally: p.stdin.close()
        if p.wait(): raise RuntimeError('FFmpeg encode failed')
    meta=json.loads(subprocess.check_output(['ffprobe','-v','error','-count_frames','-show_streams','-of','json',str(temp)]))['streams']
    assert len(meta)==1 and meta[0]['codec_name']=='h264' and int(meta[0]['nb_read_frames'])==FRAMES
    assert (meta[0]['width'],meta[0]['height'])==size and meta[0]['avg_frame_rate']=='24/1' and float(meta[0]['duration'])==4
    subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(temp),'-f','null','-'],check=True)
    temp.replace(target)
    frame(imgs,24,mode).save(target.with_suffix('.jpg'),quality=90)
    return {'file':target.name,'ratio':ratio,'mode':mode,'width':w,'height':h,'fps':FPS,'frames':FRAMES,'seconds':4,'sha256':sha(target),'status':'REVIEW'}

def main():
    p=argparse.ArgumentParser(description=__doc__)
    for name in ('outgoing','fabric','incoming'): p.add_argument(name,type=Path)
    p.add_argument('--out',type=Path,default=Path('seam-proofs'))
    p.add_argument('--ratio',choices=['all',*SIZES],default='all')
    p.add_argument('--mode',choices=['all','Classic','Modern'],default='all')
    a=p.parse_args(); inputs=[a.outgoing,a.fabric,a.incoming]
    a.out.mkdir(parents=True,exist_ok=True)
    rows=[render(inputs,a.out,r,m) for r in (SIZES if a.ratio=='all' else [a.ratio]) for m in (['Classic','Modern'] if a.mode=='all' else [a.mode])]
    (a.out/'manifest.REVIEW.json').write_text(json.dumps({'inputs':[{'name':x.name,'sha256':sha(x)} for x in inputs],'outputs':rows},indent=2)+'\n')
    print(f'{len(rows)} exports decoded and verified')
if __name__=='__main__': main()
