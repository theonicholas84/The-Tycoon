# Optional isolated browser test: python tests/browser-smoke.py
# Needs Python Playwright and Chromium. Uses original sources with imports inlined,
# an in-memory localStorage, blob URL of the exact MP3, and no service worker.
# Does not verify HTTP deployment, native localStorage, or physical Android.
from playwright.sync_api import sync_playwright
from pathlib import Path
import re,base64,json,os,tempfile
root=Path(__file__).resolve().parents[1]
mods=['data/catalog','engine/economy','engine/clock','map/render','audio/sound','save/storage','ui/property','main']
code='\n'.join(re.sub(r'import\s+[^;]+?\s+from\s+[\'\"][^\'\"]+[\'\"];','', (root/'src'/f'{m}.js').read_text()).replace('export ','') for m in mods)
code=code.replace("new Audio('/assets/audio/java-breeze.mp3')","new Audio(window.__audioURL)").replace("import.meta.env?.PROD!==false","false")
code+='\nwindow.__tycoon={get game(){return s},city,clock,audio};'
mp3=base64.b64encode((root/'public/assets/audio/java-breeze.mp3').read_bytes()).decode()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=user-gesture-required'])
 for width,height in [(1280,800),(390,844)]:
  page=b.new_page(viewport={'width':width,'height':height},has_touch=width<500)
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content('<html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+(root/'src/ui/style.css').read_text()+'</style></head><body><div id="app"></div></body></html>')
  page.evaluate('''(mp3)=>{let map=new Map;crypto.getRandomValues=a=>{a[0]=42;return a};Object.defineProperty(window,'localStorage',{value:{getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v)}});window.__audioURL=URL.createObjectURL(new Blob([Uint8Array.from(atob(mp3),c=>c.charCodeAt(0))],{type:'audio/mpeg'}));}''',mp3)
  page.add_script_tag(content=code)
  page.locator('[data-action=new]').click();page.locator('#company').fill('Jakarta Test');page.locator('[data-action=begin]').click();page.wait_for_timeout(700)
  result=page.evaluate('''()=>({day:__tycoon.game.day,playing:!__tycoon.audio.track.paused,time:__tycoon.audio.track.currentTime,duration:__tycoon.audio.track.duration,points:__tycoon.city.points.length})''');print(width,'initial',result,flush=True)
  assert result['day']==1 and result['points']==12 and result['playing'] and result['time']>0 and result['duration']>179
  point=page.evaluate('''()=>{let p=__tycoon.game.properties.find(p=>p.d===0&&p.kind===0&&p.status==='rent');let pt=__tycoon.city.points.find(q=>q.id===p.id);let r=document.querySelector('canvas').getBoundingClientRect();return {x:r.left+pt.x,y:r.top+pt.y-pt.h*.4,id:p.id}}''')
  page.mouse.click(point['x'],point['y']);page.locator('[data-action=start]').click(timeout=4000);page.locator('#staff').fill('0');assert page.locator('[data-action=confirm]').is_disabled();page.locator('#staff').fill('1');page.locator('#shopName').fill('Warung Jakarta');page.locator('[data-action=confirm]').click();assert page.locator('.panel h2').inner_text()=='Warung Jakarta'
  page.locator('[data-detail=ops]').click();page.locator('[data-action=fire]').click();assert 'Tutup sementara' in page.locator('.status-strip').inner_text();page.locator('[data-action=hire]').click();page.locator('[data-detail=property]').click();assert 'Pemilik properti' in page.locator('#panel').inner_text();page.locator('[data-tab=market]').click();page.locator('[data-stock]').click();page.locator('[data-tab=finance]').click();assert 'Arus kas' in page.locator('#panel').inner_text();page.locator('[data-tab=map]').click();page.locator('[data-speed="5"]').click();page.evaluate('()=>__tycoon.clock.advance(6000)');assert 'Hari 2' in page.locator('#date').inner_text();page.locator('[data-speed="0"]').click();page.locator('[data-tab=business]').click();page.locator('[data-property]').click();page.locator('[data-detail=ops]').click()
  if width<500:
   r=page.locator('.sheet-handle').bounding_box();page.mouse.move(r['x']+r['width']/2,r['y']+r['height']/2);page.mouse.down();page.mouse.move(r['x']+r['width']/2,r['y']+70,steps=5);page.mouse.up();assert page.locator('#panel').evaluate("el=>el.style.getPropertyValue('--sheet-height')")
  page.screenshot(path=str(Path(tempfile.gettempdir())/f'tycoon-ui-{width}.png'));assert page.evaluate('document.documentElement.scrollWidth===innerWidth');assert not errors,errors;print(width,'UI PASS',flush=True);page.close()
 b.close()
