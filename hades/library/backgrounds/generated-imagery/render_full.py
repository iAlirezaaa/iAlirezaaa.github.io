"""HADES / REVIEW: render textile editor to silent 24 fps H.264.
Usage: python render_matrix.py EDITOR.html IMAGE OUTPUT_DIR [--all]
Requires Playwright, Chromium, FFmpeg and ffprobe. Default: 6 cross-language proofs.
"""
import argparse, json, pathlib, shutil, subprocess, tempfile, hashlib
from playwright.sync_api import sync_playwright
SIZES={'16:9':(640,360),'1:1':(360,360),'9:16':(360,640)}
def render(editor,image,out,all_cases=False,only=None,complement=False):
    out.mkdir(parents=True,exist_ok=True)
    results=[]
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
        for ri,(ratio,(w,h)) in enumerate(SIZES.items()):
            for mi,mode in enumerate(('modern','classic')):
                for lang in (('en','fa') if all_cases or only else (('en','fa')[(ri+mi+int(complement))%2],)):
                    if only and (ratio,mode,lang)!=tuple(only): continue
                    page=browser.new_page(viewport={'width':max(w+40,430),'height':1100},device_scale_factor=2,reduced_motion='no-preference')
                    page.set_content(editor.read_text(encoding='utf-8')); page.evaluate("lang=>{location.hash=lang;window.dispatchEvent(new Event('hashchange'))}",lang)
                    page.locator('#file').set_input_files(str(image.resolve()))
                    page.wait_for_function("document.querySelector('#art').src.startsWith('data:') && document.querySelector('#art').complete && document.querySelector('#art').naturalWidth>500")
                    page.locator('#ratio').select_option(ratio)
                    page.locator('#mode').select_option(mode)
                    page.add_style_tag(content=f'.stage{{width:{w}px!important;max-width:none!important;height:{h}px!important;aspect-ratio:auto!important}} main{{max-width:none!important}}')
                    page.evaluate('document.fonts.ready')
                    assert page.locator('#frame').evaluate('(e)=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1'), 'Text overflow'
                    page.evaluate('play(); clearTimeout(timer); animations.forEach(a=>a.pause())')
                    name=f'HADES_Textile_{mode}_{lang.upper()}_{ratio.replace(":","x")}_REVIEW'
                    target=out/(name+'.mp4')
                    with tempfile.TemporaryDirectory() as td:
                        for i in range(64):
                            page.evaluate('(ms)=>animations.forEach(a=>a.currentTime=ms)',i*1000/24)
                            page.locator('#stage').screenshot(path=f'{td}/{i:03}.jpg',type='jpeg',quality=94,animations='allow')
                        for i in range(64,96): shutil.copyfile(f'{td}/063.jpg',f'{td}/{i:03}.jpg')
                        subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-framerate','24','-i',f'{td}/%03d.jpg','-vf',f'crop={w*2}:{h*2}','-threads','2','-c:v','libx264','-crf','19','-pix_fmt','yuv420p','-an','-movflags','+faststart',str(target)],check=True)
                        shutil.copyfile(f'{td}/063.jpg',out/(name+'.jpg'))
                    info=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(target)]))
                    assert len(info['streams'])==1
                    v=info['streams'][0]
                    assert (v['codec_name'],v['width'],v['height'],v['r_frame_rate'],int(v['nb_frames']))==('h264',w*2,h*2,'24/1',96)
                    assert abs(float(info['format']['duration'])-4)<0.001
                    subprocess.run(['ffmpeg','-v','error','-xerror','-i',str(target),'-f','null','-'],check=True)
                    results.append(dict(file=target.name,mode=mode,lang=lang,ratio=ratio,width=w*2,height=h*2,frames=96,sha256=hashlib.sha256(target.read_bytes()).hexdigest()))
                    page.close()
                    print(name,'PASS',flush=True)
        browser.close()
    (out/'manifest.REVIEW.json').write_text(json.dumps(results,indent=2)+'\n')
if __name__=='__main__':
    a=argparse.ArgumentParser(description=__doc__)
    for key in ('editor','image','out'): a.add_argument(key,type=pathlib.Path)
    a.add_argument('--all',action='store_true'); a.add_argument('--complement',action='store_true'); a.add_argument('--only',nargs=3,metavar=('RATIO','MODE','LANG')); args=a.parse_args()
    if args.only and (args.only[0] not in SIZES or args.only[1] not in ('classic','modern') or args.only[2] not in ('en','fa')): a.error('invalid --only combination')
    render(args.editor,args.image,args.out,args.all,args.only,args.complement)
