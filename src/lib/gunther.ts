import { GUNTHER_TIPS } from './gunther-tips';

type Position = { x: number; y: number };
type Area = { left: number; top: number; right: number; bottom: number };
type Clip = 'idle' | 'walk' | 'run' | 'climb' | 'wave' | 'lamp' | 'dance' | 'snack' | 'laugh' | 'mine' | 'handstand';
const scenes = {
  wave: 1911, lamp: 2220, dance: 4116, snack: 3840, laugh: 2448, mine: 3080, handstand: 3250,
} as const;
const acts: Exclude<Clip, 'idle'>[] = ['walk','run','climb','wave','lamp','dance','snack','laugh','mine','handstand'];
const desktop = '(min-width: 1050px) and (min-height: 470px) and (hover: hover) and (pointer: fine)';
const controls = 'a[href], button, input:not([type="hidden"]), textarea, select, summary, [contenteditable="true"], [role="button"], [role="combobox"], main form, .weil-answer-lane, [data-gunther-protect], iframe, audio[controls], video[controls]';
const answering = 'input:not([type="hidden"]), textarea, select, [contenteditable="true"], [role="combobox"], [role="textbox"], [role="listbox"], [role="dialog"], dialog[open], main form, main #practice button';
const SIZE = 112;
const MARGIN = 12;
const tipInterval = () => chooseMs(55_000, 65_000);
const chooseMs = (a: number, b: number) => Math.round(a + Math.random() * (b - a));
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const intersect = (a: Area, b: Area) => a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom;
const boxAt = ({x,y}:Position): Area => ({left:x,top:y,right:x+SIZE,bottom:y+SIZE});
function get(key: string, storage: 'localStorage'|'sessionStorage') {
  try { return window[storage].getItem(key); } catch { return null; }
}
function save(key: string, value: string, storage: 'localStorage'|'sessionStorage') {
  try { window[storage].setItem(key,value); } catch { /* Storage is optional. */ }
}

export function mountGunther() {
  const root = document.querySelector<HTMLElement>('#gunther');
  const toggle = document.querySelector<HTMLButtonElement>('.gunther-toggle');
  const avatar = root?.querySelector<HTMLButtonElement>('.gunther-avatar');
  const sprite = avatar?.querySelector<HTMLImageElement>('img');
  const bubble = root?.querySelector<HTMLElement>('.gunther-bubble');
  const tipLine = bubble?.querySelector<HTMLParagraphElement>('.gunther-tip');
  const example = bubble?.querySelector<HTMLParagraphElement>('.gunther-example');
  const close = bubble?.querySelector<HTMLButtonElement>('.gunther-bubble__close');
  const assets = root?.dataset.assets;
  if (!root || !toggle || !avatar || !sprite || !bubble || !tipLine || !example || !close || !assets) return;
  const desktopQuery = matchMedia(desktop);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let dismissed = get('ab-gunther-hidden','localStorage') === 'yes';
  const box = () => ({maxX:innerWidth-SIZE-MARGIN,maxY:innerHeight-SIZE-MARGIN});
  const fit = ({x,y}:Position) => ({x:clamp(x,MARGIN,box().maxX),y:clamp(y,MARGIN,box().maxY)});
  let pos = {x:box().maxX,y:box().maxY-40};
  const raw = get('ab-gunther-pos','sessionStorage');
  if (raw) {
    const [x,y] = raw.split(',').map(Number);
    if (Number.isFinite(x) && Number.isFinite(y)) pos = fit({x: x*innerWidth,y:y*innerHeight});
  }
  const remember = () => save('ab-gunther-pos',`${pos.x/innerWidth},${pos.y/innerHeight}`,'sessionStorage');
  let avoid: Area[] = [];
  let paused = false;
  let timer = 0, tipTimer = 0, bubbleTimer = 0, frame = 0, geometryFrame = 0;
  let maskUntil = 0, lastMove = '', activeClip: Clip = 'idle', playback = 0;
  let lastAct: string | null = get('ab-gunther-last-act','sessionStorage');
  let bag: typeof acts = [];
  let nextTip = Math.min(Number(get('ab-gunther-next-tip','sessionStorage')) || Infinity, Date.now()+tipInterval());
  let objectURL = '';
  const loaded = new Map<Clip,Promise<Blob>>();
  let drag: {id:number; origin:Position; pointer:Position; moved:boolean} | null = null;
  let swallowClick = false;

  function readObstacles() {
    avoid = [];
    for (const el of document.querySelectorAll<HTMLElement>(controls)) {
      if (el.closest('#gunther')) continue;
      const b = el.getBoundingClientRect();
      if (b.width && b.height && b.right > 0 && b.left < innerWidth && b.bottom > 0 && b.top < innerHeight) {
        avoid.push({left:b.left-7,top:b.top-7,right:b.right+7,bottom:b.bottom+7});
      }
    }
    const nav = document.querySelector('.site-header')?.getBoundingClientRect();
    if (nav && nav.width && nav.bottom>0) avoid.push(nav);
  }
  const safe = (point:Position) => !avoid.some(a=>intersect(boxAt(point),a));
  const edgePositions = () => {
    const {maxX,maxY}=box();
    const vertical=[MARGIN,...[.18,.34,.52,.69,.86].map(z=>z*maxY),maxY];
    const horizontal=[MARGIN,...[.16,.36,.58,.8].map(z=>z*maxX),maxX];
    return [
      ...vertical.flatMap(y=>[{x:MARGIN,y},{x:maxX,y}]),
      ...horizontal.flatMap(x=>[{x,y:MARGIN},{x,y:maxY}])
    ].filter(safe);
  };
  function put(point:Position, facing?:number) {
    pos = fit(point);
    avatar!.style.transform = `translate3d(${Math.round(pos.x)}px,${Math.round(pos.y)}px,0)`;
    if (facing) sprite!.style.transform = facing<0?'scaleX(-1)':'';
  }
  function park(point = pos) {
    const opts = edgePositions().sort((a,b)=>Math.hypot(a.x-point.x,a.y-point.y)-Math.hypot(b.x-point.x,b.y-point.y));
    if (!opts.length) { avatar!.style.visibility='hidden'; return false; }
    avatar!.style.visibility='';
    put(opts[0]); remember();
    return true;
  }
  function loadClip(name:Clip) {
    if(!loaded.has(name)) loaded.set(name,fetch(assets+(name==='climb'?'climb-back':name)+'.webp').then(r=>{
      if(!r.ok) throw Error('Image unavailable');
      return r.blob();
    }).catch(e=>{loaded.delete(name);throw e;}));
    return loaded.get(name)!;
  }
  function clip(name:Clip, started?:()=>void, failed?:()=>void) {
    const ticket=++playback;
    if(name==='idle') {
      if(objectURL) URL.revokeObjectURL(objectURL);
      objectURL='';
      activeClip='idle';
      if(root!.dataset.clip!=='idle' || !sprite!.hasAttribute('src')) sprite!.src=assets+'idle.webp';
      root!.dataset.clip='idle';
      return;
    }
    void loadClip(name).then(blob=>{
      if(ticket!==playback||root!.hidden||paused||reduced.matches||document.hidden)return;
      const prior=objectURL;
      objectURL=URL.createObjectURL(blob);
      sprite!.src=objectURL;
      if(prior)URL.revokeObjectURL(prior);
      activeClip=name;
      root!.dataset.clip=name;
      started?.();
    }).catch(()=>{
      if(ticket!==playback)return;
      if(failed)failed();
      else schedule(700);
    });
  }
  function busy() {
    return !!document.activeElement?.closest(answering) || !![...document.querySelectorAll('dialog[open], [role="dialog"][aria-modal="true"]')].find(el=>el.getClientRects().length);
  }
  function stopAction() {
    clearTimeout(timer); cancelAnimationFrame(frame);
    frame=0; clip('idle');
  }
  function pickAct(stationary = false) {
    if(!bag.length) {
      bag=[...acts];
      for(let i=bag.length-1;i>0;i--) {
        const j=Math.floor(Math.random()*(i+1));
        [bag[i],bag[j]]=[bag[j],bag[i]];
      }
      if(bag[0]===lastAct) bag.push(bag.shift()!);
    }
    const wanted=stationary ? bag.findIndex(name=>name in scenes && name!==lastAct) : 0;
    const name=wanted<0
      ? (Object.keys(scenes) as Array<keyof typeof scenes>).filter(name=>name!==lastAct).sort(()=>Math.random()-.5)[0]
      : bag.splice(wanted,1)[0];
    lastAct=name; save('ab-gunther-last-act',name,'sessionStorage');
    const hint=bag[0];
    if(hint) void loadClip(hint).catch(()=>{});
    return name;
  }
  function play(stationary = false) {
    if (root!.hidden||paused||reduced.matches||document.hidden||drag||root!.querySelector(":focus-visible")) {
      schedule(650);return;
    }
    if(Date.now()<maskUntil){schedule(maskUntil-Date.now());return;}
    readObstacles();
    if(!safe(pos)&&!park()){schedule(900);return;}
    const kind=pickAct(stationary || !bubble!.hidden);
    if(kind==='walk'||kind==='run'||kind==='climb') move(kind);
    else clip(kind,()=>{timer=window.setTimeout(()=>schedule(),scenes[kind]);});
  }
  function schedule(delay=0, stationary=false) {
    clearTimeout(timer);
    if(!root!.hidden&&!reduced.matches&&!document.hidden) timer=window.setTimeout(()=>play(stationary),delay);
  }
  function move(kind:'walk'|'run'|'climb', approach=true) {
    const start={...pos};
    const {maxX,maxY}=box();
    let options=edgePositions();
    if(kind==='climb') options=options.filter(p=> Math.abs(p.x-start.x)<110 && p.y<start.y-140);
    else options=options.concat(
      [{x:innerWidth*.24,y:maxY*.3},{x:innerWidth*.52,y:maxY*.64},{x:innerWidth*.74,y:maxY*.43}].map(fit).filter(safe)
    );
    const available=options.filter(point=>{
      const distance=Math.hypot(point.x-start.x,point.y-start.y);
      if(distance<150) return false;
      if(kind!=='climb' && distance>640) return false;
      const key=`${Math.round(point.x)}:${Math.round(point.y)}`;
      if(key===lastMove)return false;
      const steps=Math.ceil(distance/12);
      for(let i=1;i<steps;i++){
        if(!safe({x:start.x+(point.x-start.x)*i/steps,y:start.y+(point.y-start.y)*i/steps}))return false;
      }
      return true;
    });
    if(!available.length && kind==='climb' && approach) {
      // If the nain is away from a wall, park on a safe edge for a future climb.
      park({x:start.x>innerWidth/2?maxX:MARGIN,y:maxY});
      if(!paused && !document.hidden && !root!.hidden) move('climb',false);
      return;
    }
    if(!available.length) {schedule(0,true);return;}
    const target=available[Math.floor(Math.random()*available.length)];
    lastMove=`${Math.round(target.x)}:${Math.round(target.y)}`;
    const distance=Math.hypot(target.x-start.x,target.y-start.y);
    const duration=clamp(distance/(kind==='run'?.25:kind==='climb'?.075:.125),1250,5200);
    let started=0;
    const step=(now:number)=>{
      const progress=Math.min(1,(now-started)/duration);
      const p={x:start.x+(target.x-start.x)*progress,y:start.y+(target.y-start.y)*progress};
      if(!safe(p)||root!.hidden||paused||reduced.matches){frame=0;schedule(0,true);return;}
      put(p,Math.sign(target.x-start.x));
      if(progress<1) frame=requestAnimationFrame(step);
      else {frame=0;remember();schedule();}
    };
    clip(kind,()=>{started=performance.now();frame=requestAnimationFrame(step);},()=>schedule(0,true));
  }
  function setTipTime(time:number) {
    nextTip=time;save('ab-gunther-next-tip',String(time),'sessionStorage');
    planTip();
  }
  function planTip() {
    clearTimeout(tipTimer);
    if(!root!.hidden&&!document.hidden) tipTimer=window.setTimeout(showTip,Math.max(1000,nextTip-Date.now()));
  }
  function closeTip() {
    clearTimeout(bubbleTimer);
    bubble!.hidden=true;
  }
  function placeBubble(at = pos) {
    const w=bubble!.offsetWidth,h=bubble!.offsetHeight;
    const tx=at.x+SIZE/2,ty=at.y+SIZE*.42;
    const gap=9;
    const candidates=[
      {d:'above',x:clamp(tx-w/2,MARGIN,innerWidth-w-MARGIN),y:at.y-h-gap},
      {d:'left',x:at.x-w-gap,y:clamp(ty-h/2,MARGIN,innerHeight-h-MARGIN)},
      {d:'right',x:at.x+SIZE+gap,y:clamp(ty-h/2,MARGIN,innerHeight-h-MARGIN)},
      {d:'below',x:clamp(tx-w/2,MARGIN,innerWidth-w-MARGIN),y:at.y+SIZE+gap},
    ];
    const found=candidates.find(({x,y})=>x>=MARGIN&&y>=MARGIN&&x+w<=innerWidth-MARGIN&&y+h<=innerHeight-MARGIN&&
      !avoid.some(a=>intersect({left:x-7,top:y-7,right:x+w+7,bottom:y+h+7},a)));
    if(!found)return false;
    const {d,x,y}=found;
    bubble!.dataset.direction=d;
    bubble!.style.setProperty('--tail',`${d==='above'||d==='below'?clamp(tx-x-6,13,w-23):clamp(ty-y-6,13,h-23)}px`);
    bubble!.style.transform=`translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`;
    return true;
  }
  function showTip() {
    if(root!.hidden||paused||drag||Date.now()<maskUntil||document.hidden||avatar!.style.visibility==='hidden') {
      setTipTime(Date.now()+5000);return;
    }
    if (frame || activeClip==='walk' || activeClip==='climb' || activeClip==='run') {setTipTime(Date.now()+1200);return;}
    readObstacles();
    if(!safe(pos)&&!park()){setTipTime(Date.now()+6500);return;}
    const current = new Set(location.pathname.split('/'));
    const seen = new Set((get('ab-gunther-tip-history','sessionStorage')||'').split(','));
    const eligible=GUNTHER_TIPS.filter(t=>!t.topics.some(slug=>current.has(slug)));
    const fresh=eligible.filter(t=>!seen.has(t.id));
    if(!eligible.length){setTipTime(Date.now()+tipInterval());return;}
    if(!fresh.length)seen.clear();
    const choices=fresh.length?fresh:eligible;
    const tip=choices[Math.floor(Math.random()*choices.length)];
    tipLine!.textContent=tip.text;
    example!.replaceChildren(...(tip.example??[]).map(([text,role])=>{
      if(!role)return document.createTextNode(text);
      const token=document.createElement('span');
      token.dataset.role=role; token.textContent=text;
      return token;
    }));
    example!.hidden=!tip.example?.length;
    bubble!.hidden=false;
    if(!placeBubble()){
      const spot = edgePositions()
        .sort((a,b)=>Math.hypot(a.x-pos.x,a.y-pos.y)-Math.hypot(b.x-pos.x,b.y-pos.y))
        .find(point=>placeBubble(point));
      if(!spot){closeTip();setTipTime(Date.now()+7500);return;}
      put(spot);remember();
    }
    seen.add(tip.id);
    save('ab-gunther-tip-history',[...seen].join(','),'sessionStorage');
    bubbleTimer=window.setTimeout(function dismissIfFree(){
      if(bubble!.matches(':hover')||bubble!.contains(document.activeElement)) {
        bubbleTimer=window.setTimeout(dismissIfFree,1200);
      } else closeTip();
    },11500);
    setTipTime(Date.now()+tipInterval());
  }
  function recheck() {
    if(root!.hidden||paused||geometryFrame)return;
    geometryFrame=requestAnimationFrame(()=>{
      geometryFrame=0;
      if (root!.hidden || paused) return;
      readObstacles();
      if(!safe(pos)||avatar!.style.visibility==='hidden') {stopAction();park();schedule();}
      if(!bubble!.hidden&&!placeBubble())closeTip();
    });
  }
  function adjustFocus() {
    if(root!.hidden) return;
    const isBusy=busy();
    if(isBusy===paused) return;
    paused=isBusy;
    if(paused){stopAction();closeTip(); avatar!.style.visibility='hidden';}
    else {avatar!.style.visibility='';recheck();schedule();}
  }
  function refresh() {
    toggle!.hidden=!desktopQuery.matches;
    toggle!.textContent=dismissed?'Afficher Günther':'Masquer Günther';
    root!.hidden=dismissed||!desktopQuery.matches;
    if(root!.hidden){
      clearTimeout(tipTimer);cancelAnimationFrame(frame);clearTimeout(timer);closeTip();
      if(objectURL){URL.revokeObjectURL(objectURL);objectURL='';}
      ++playback;activeClip='idle';sprite!.removeAttribute('src');
      return;
    }
    paused=busy();
    readObstacles();
    put(pos);
    if(!safe(pos)) park();
    else avatar!.style.visibility='';
    if(paused)avatar!.style.visibility='hidden';
    if(reduced.matches)stopAction();
    clip('idle');
    schedule();
    planTip();
  }
  toggle.addEventListener('click',()=>{
    dismissed=!dismissed;
    save('ab-gunther-hidden',dismissed?'yes':'no','localStorage');
    refresh();
  });
  avatar.addEventListener('click',(event)=>{
    if(swallowClick){swallowClick=false;event.preventDefault();return;}
    stopAction();closeTip();readObstacles();
    park();
    maskUntil=Date.now()+1400;
    schedule(1400);
  });
  avatar.addEventListener('pointerdown',(e)=>{
    if(e.button!==0)return;
    swallowClick=false;
    drag={id:e.pointerId,origin:{...pos},pointer:{x:e.clientX,y:e.clientY},moved:false};
    avatar.setPointerCapture(e.pointerId);
    stopAction();closeTip();
  });
  avatar.addEventListener('pointermove',(e)=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.pointer.x,dy=e.clientY-drag.pointer.y;
    if(!drag.moved&&Math.hypot(dx,dy)<5)return;
    drag.moved=true;
    const target=fit({x:drag.origin.x+dx,y:drag.origin.y+dy});
    if(safe(target))put(target,Math.sign(dx));
  });
  function finishDrag(e:PointerEvent){
    if(!drag||drag.id!==e.pointerId)return;
    swallowClick=drag.moved;
    drag=null;
    remember();
    if(swallowClick){maskUntil=Date.now()+1600;schedule(1600);}
    else schedule();
  }
  avatar.addEventListener('pointerup',finishDrag);
  avatar.addEventListener('pointercancel',finishDrag);
  close.addEventListener('click',()=>{closeTip();avatar.focus({preventScroll:true});});
  root.addEventListener('keydown',(e)=>{
    if(e.key==='Escape'&&!bubble.hidden){closeTip();avatar.focus({preventScroll:true});}
  });
  document.addEventListener('focusin',adjustFocus);
  document.addEventListener('focusout',()=>setTimeout(adjustFocus,0));
  window.addEventListener('scroll',recheck,{passive:true});
  window.addEventListener('resize',recheck,{passive:true});
  window.addEventListener('pagehide',remember);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAction();closeTip();clearTimeout(tipTimer);}else refresh();});
  desktopQuery.addEventListener('change',refresh);
  reduced.addEventListener('change',refresh);
  let geometryTimer=0;
  new MutationObserver((mutations)=>{
    if(root.hidden||mutations.every(m=>root.contains(m.target))||geometryTimer)return;
    geometryTimer=window.setTimeout(()=>{geometryTimer=0;adjustFocus();if(!paused)recheck();},120);
  }).observe(document.querySelector('main')??document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open','aria-expanded']});
  refresh();
}
