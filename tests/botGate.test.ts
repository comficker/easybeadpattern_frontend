import { expect, test } from 'bun:test'
import { gateFor, whenHuman, type Gate } from '../app/utils/botGate'
const WIN='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36'
const LIN='Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36'
const MAC='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15'
const AND='Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36'
const IPH='Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1'
const mk=(ua:string,width:number,height:number,o:any={})=>({navigator:{userAgent:ua,webdriver:!!o.wd,languages:o.lang??['en'],maxTouchPoints:o.touch??(/Mobile/.test(ua)?5:0)},screen:{width,height},location:{search:o.q??''},document:{cookie:o.ck??'',referrer:o.ref??'https://www.google.com/',visibilityState:o.vis??'visible'}}) as any
const cases:[string,any,Gate][]=[
 ['Windows laptop from Google',mk(WIN,1536,864),'now'],
 ['iPhone from Google',mk(IPH,375,812),'now'],
 ['Android from Google',mk(AND,412,915),'now'],
 ['iPad in desktop mode',mk(MAC,820,1180,{touch:5}),'now'],
 ['iPad mini in desktop mode',mk(MAC,744,1133,{touch:5}),'now'],
 ['small netbook 1024x600',mk(WIN,1024,600),'now'],
 ['returning, direct',mk(WIN,1920,1080,{ref:'',ck:'a=1; _ga=GA1.1.2.3'}),'now'],
 ['ad click without referrer',mk(AND,412,915,{ref:'',q:'?gclid=x'}),'now'],
 ['new, direct',mk(WIN,1920,1080,{ref:''}),'settle'],
 ['bot: Windows on 375x812',mk(WIN,375,812,{ref:''}),'touch'],
 ['phone with Desktop site on',mk(LIN,412,915,{touch:5}),'touch'],
 ['bot: 1280x1200 Windows',mk(WIN,1280,1200,{ref:''}),'touch'],
 ['headless 800x600',mk(MAC,800,600),'touch'],
 ['Lighthouse 412x823',mk(AND,412,823),'touch'],
 ['Android without touch',mk(AND,393,851,{touch:0}),'touch'],
 ['Googlebot',mk(AND.replace('Safari','Safari (compatible; Googlebot/2.1)'),412,732),'never'],
 ['webdriver',mk(WIN,1920,1080,{wd:1}),'never'],
 ['no languages',mk(WIN,1920,1080,{lang:[]}),'never'],
 ['debug flag',mk(WIN,375,812,{wd:1,q:'?analytics_debug=1'}),'now'],
]
for(const [n,w,g] of cases) test(n,()=>expect(gateFor(w)).toBe(g))
const live=(vis='visible')=>{const L:Record<string,Set<any>>={};const w:any={document:{visibilityState:vis},addEventListener:(s:string,f:any)=>(L[s]??=new Set()).add(f),removeEventListener:(s:string,f:any)=>L[s]?.delete(f)};return{w,fire:(s:string,isTrusted=true)=>[...(L[s]??[])].forEach(f=>f({isTrusted})),left:()=>Object.values(L).reduce((a,x)=>a+x.size,0)}}
test('touch gate ignores fake events, opens once on a real one',()=>{let c=0;const l=live();whenHuman(()=>c++,'touch',l.w);l.fire('pointermove',false);expect(c).toBe(0);l.fire('pointerdown');l.fire('keydown');expect(c).toBe(1);expect(l.left()).toBe(0)})
test('never stays shut, now runs at once',()=>{let c=0;whenHuman(()=>c++,'never',live().w);expect(c).toBe(0);whenHuman(()=>c++,'now',live().w);expect(c).toBe(1)})
test('settle opens after 10 s visible; touch and hidden tabs do not',async()=>{let a=0,b=0,h=0;whenHuman(()=>a++,'settle',live().w);whenHuman(()=>b++,'touch',live().w);const hid=live('hidden');whenHuman(()=>h++,'settle',hid.w);await Bun.sleep(9300);expect(a).toBe(0);await Bun.sleep(1300);expect([a,b,h]).toEqual([1,0,0]);hid.fire('keydown')},15000)
