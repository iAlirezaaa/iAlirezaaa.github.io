"""HADES title motion REVIEW: render the existing editor to silent H.264 MP4.
Usage: python render_title.py EDITOR.html GENERATED_IMAGE.png OUTPUT_DIR
Requires Python playwright, Chromium and ffmpeg on PATH.
"""
import sys, pathlib, shutil, subprocess, tempfile
from playwright.sync_api import sync_playwright

def render(editor, image, out):
    out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
        for lang,ratio,w,h in [('fa','9:16',360,640)]:
            page=browser.new_page(viewport={'width':max(w+32,430),'height':1000},device_scale_factor=2,reduced_motion='no-preference')
            page.set_content(editor.read_text(encoding='utf-8'))
            page.evaluate("lang=>{location.hash=lang;window.dispatchEvent(new Event('hashchange'))}",lang)
            page.locator('#file').set_input_files(str(image.resolve()))
            page.wait_for_function("document.querySelector('#art').src.startsWith('data:') && document.querySelector('#art').complete && document.querySelector('#art').naturalWidth>500")
            page.locator('#ratio').select_option(ratio)
            page.add_style_tag(content=f'.stage{{width:{w}px!important;max-width:none!important;height:{h}px!important;aspect-ratio:auto!important}} main{{max-width:none!important}}')
            page.locator('#play').click()
            page.evaluate("clearTimeout(timer); animations.forEach(a=>a.pause())")
            name=f'HADES_Textile_Title_{lang.upper()}_{ratio.replace(":","x")}_REVIEW'
            with tempfile.TemporaryDirectory() as td:
                for i in range(64):
                    page.evaluate('(ms)=>animations.forEach(a=>a.currentTime=ms)',i*1000/24)
                    page.locator('#stage').screenshot(path=f'{td}/{i:03}.jpg',type='jpeg',quality=94,animations='allow')
                    if i==63: shutil.copyfile(f'{td}/{i:03}.jpg',out/(name+'.jpg'))
                for i in range(64,96): shutil.copyfile(f'{td}/063.jpg',f'{td}/{i:03}.jpg')
                subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-framerate','24','-i',f'{td}/%03d.jpg','-vf',f'crop={w*2}:{h*2}','-threads','2','-c:v','libx264','-crf','19','-pix_fmt','yuv420p','-an','-movflags','+faststart',str(out/(name+'.mp4'))],check=True)
            page.close()
        browser.close()
if __name__=='__main__': render(*map(pathlib.Path,sys.argv[1:4]))
