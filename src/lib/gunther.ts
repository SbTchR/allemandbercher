import { GUNTHER_TIPS } from './gunther-tips';

type Position = { x: number; y: number };
type Area = { left: number; top: number; right: number; bottom: number };
type Motion = 'walk' | 'run' | 'climb' | 'lamp';
const scenes = {
  wave: 6100, dance: 6600, snack: 6650, laugh: 6100, mine: 6100, handstand: 6500,
  sleep: 7415, turn: 6800, hat: 7300, pirouette: 7235,
} as const;
type Scene = keyof typeof scenes;
const slowerClips = new Set<string>(['wave','dance','snack','laugh','mine','handstand','sleep']);
type Act = Motion | Scene;
type Clip = Act | 'idle' | 'walk-front' | 'walk-back';
const accents: Act[] = ['run','climb','lamp',...Object.keys(scenes) as Scene[]];
const QUIET_BEAT = 3000;
const motionSpecs = {
  walk:  { speed: .036, min: 5200, max: 9000, facing: 1 },
  lamp:  { speed: .030, min: 5900, max: 9000, facing: 1 },
  run:   { speed: .095, min: 4000, max: 5600, facing: -1 },
  climb: { speed: .039, min: 4800, max: 8500, facing: 0 },
} as const;
const isMotion = (name:Act): name is Motion => name in motionSpecs;
const desktop = '(min-width: 1050px) and (min-height: 470px) and (hover: hover) and (pointer: fine)';
const controls = 'a[href], button, input:not([type="hidden"]), textarea, select, summary, [contenteditable="true"], [role="button"], [role="combobox"], main form, .weil-answer-lane, [data-gunther-protect], iframe, audio[controls], video[controls]';
const answering = 'input:not([type="hidden"]), textarea, select, [contenteditable="true"], [role="combobox"], [role="textbox"], [role="listbox"], [role="dialog"], dialog[open], main form, main #practice button';
const SIZE = 112;
const MARGIN = 12;
const TIP_INTERVAL = 45_000;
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
  let maskUntil = 0, lastMove = '', playback = 0;
  let localWalks = Number(get('ab-gunther-local-walks','sessionStorage') ?? '1');
  let lastAct: string | null = get('ab-gunther-last-act','sessionStorage');
  let bag: Act[] = [];
  let lampRetries=1;
  let rhythm = Number(get('ab-gunther-rhythm','sessionStorage')) % 3 || 0;
  const storedTip = Number(get('ab-gunther-next-tip','sessionStorage'));
  let nextTip = storedTip>0 && storedTip<=Date.now()+TIP_INTERVAL ? storedTip : Date.now()+TIP_INTERVAL;
  save('ab-gunther-next-tip',String(nextTip),'sessionStorage');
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
  function paintVisibility() {
    // Pendant le défilement, laisser les clics passer jusqu’au contrôle sous Günther.
    const clear = safe(pos);
    avatar!.style.visibility = paused ? 'hidden' : '';
    avatar!.classList.toggle('over-control', !clear);
    if(!bubble!.hidden) pinBubble(!paused && clear);
  }
  function put(point:Position, facing?:number) {
    pos = fit(point);
    avatar!.style.transform = `translate3d(${Math.round(pos.x)}px,${Math.round(pos.y)}px,0)`;
    if (facing!==undefined) sprite!.style.transform = facing<0?'scaleX(-1)':'';
    paintVisibility();
  }
  function park(point = pos) {
    const opts = edgePositions().sort((a,b)=>Math.hypot(a.x-point.x,a.y-point.y)-Math.hypot(b.x-point.x,b.y-point.y));
    if (!opts.length) { paintVisibility(); return false; }
    put(opts[0]); remember();
    return true;
  }
  function loadClip(name:Clip) {
    if(!loaded.has(name)) loaded.set(name,fetch(assets+(slowerClips.has(name)?'v4/':'v3/')+(name==='climb'?'climb-back':name)+'.webp').then(r=>{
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
      if(root!.dataset.clip!=='idle' || !sprite!.hasAttribute('src')) sprite!.src=assets+'v3/idle.webp';
      root!.dataset.clip='idle';
      return;
    }
    void loadClip(name).then(blob=>{
      if(ticket!==playback||root!.hidden||paused||reduced.matches||document.hidden)return;
      const prior=objectURL;
      objectURL=URL.createObjectURL(blob);
      sprite!.src=objectURL;
      if(prior)URL.revokeObjectURL(prior);
      root!.dataset.clip=name.startsWith('walk')?'walk':name;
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
    frame=0;root!.dataset.walkRoute='';clip('idle');
  }
  function pickAccent(inPlace:boolean) {
    if(!bag.length) {
      bag=[...accents]; lampRetries=1;
      for(let i=bag.length-1;i>0;i--) {
        const j=Math.floor(Math.random()*(i+1));
        [bag[i],bag[j]]=[bag[j],bag[i]];
      }
    }
    const at=bag.findIndex(n=>n!==lastAct&&(!inPlace||!isMotion(n)));
    if(at>=0)return bag.splice(at,1)[0];
    const local=(Object.keys(scenes) as Scene[]).filter(n=>n!==lastAct);
    return local[Math.floor(Math.random()*local.length)];
  }
  function rememberAct(name:Act) {
    lastAct=name; save('ab-gunther-last-act',name,'sessionStorage');
  }
  function play(inPlace = false) {
    if(root!.hidden||paused||reduced.matches||document.hidden||drag||root!.querySelector(':focus-visible')) {
      schedule(650,inPlace);return;
    }
    if(Date.now()<maskUntil){schedule(maskUntil-Date.now(),inPlace);return;}
    readObstacles();
    if(!safe(pos)){recoverPosition();return;}
    const bubbleIsOpen=!bubble!.hidden;
    let kind:Act;
    if(!inPlace&&!bubbleIsOpen){
      kind=rhythm===0?'walk':pickAccent(false);
      rhythm=(rhythm+1)%3;
      save('ab-gunther-rhythm',String(rhythm),'sessionStorage');
    } else kind=pickAccent(true);
    if(isMotion(kind)){ move(kind);return; }
    const scene=kind;
    put(pos,1);
    clip(scene,()=>{
      rememberAct(scene);
      const warming=rhythm===0?'walk':bag[0];
      if(warming&&warming!==scene)void loadClip(warming).catch(()=>{});
      timer=window.setTimeout(()=>{
        // The WebP plays once. Leave its closing pose still during the pause.
        root!.dataset.clip='pause';
        schedule();
      },scenes[scene]);
    },()=>schedule(700,true));
  }
  function schedule(delay=QUIET_BEAT, inPlace=false) {
    clearTimeout(timer);
    if(!root!.hidden&&!reduced.matches&&!document.hidden) timer=window.setTimeout(()=>play(inPlace),delay);
  }
  function safeLine(from:Position,to:Position) {
    const steps=Math.ceil(Math.hypot(to.x-from.x,to.y-from.y)/9);
    if(!steps)return safe(to);
    for(let i=1;i<=steps;i++){
      if(!safe({x:from.x+(to.x-from.x)*i/steps,y:from.y+(to.y-from.y)*i/steps}))return false;
    }
    return true;
  }
  function crossRoute(start:Position) {
    const {maxX,maxY}=box();
    const destination=start.x+SIZE/2<innerWidth/2?maxX:MARGIN;
    const departure=destination===MARGIN?maxX:MARGIN;
    const yList=[start.y];
    for(let y=MARGIN;y<=maxY;y+=32)yList.push(y);
    yList.push(maxY);
    const xList=[start.x,departure,clamp(start.x-64,MARGIN,maxX),clamp(start.x+64,MARGIN,maxX)];
    const possibilities:Array<{path:Position[];score:number}>=[];
    for(const x of new Set(xList)) {
      const beside={x,y:start.y};
      if(!safeLine(start,beside))continue;
      for(const y of new Set(yList)) {
        const turn={x,y};
        const stop={x:destination,y};
        if(Math.abs(stop.x-turn.x)<innerWidth*.40||!safeLine(beside,turn)||!safeLine(turn,stop))continue;
        const score=Math.abs(beside.x-start.x)+Math.abs(turn.y-beside.y)*1.8+Math.abs(stop.x-turn.x);
        possibilities.push({path:[beside,turn,stop],score});
      }
    }
    return possibilities.sort((a,b)=>a.score-b.score)[0]?.path;
  }
  function longWalk(path:Position[], crossing = true) {
    root!.dataset.walkRoute=crossing?'crossing':'recovery';
    const pathStart={...pos};
    const legs=path.filter((pt,i)=> {
      const prev=i?path[i-1]:pathStart;
      return Math.hypot(pt.x-prev.x,pt.y-prev.y)>3;
    });
    const finish=(complete:boolean)=>{
      frame=0; root!.dataset.walkRoute='';
      if(complete && crossing) {
        localWalks=0;
        save('ab-gunther-local-walks','0','sessionStorage');
        remember();
      }
      clip('idle');schedule();
    };
    const advance=()=>{
      const target=legs.shift();
      if(!target){finish(true);return;}
      const start={...pos};
      const dx=target.x-start.x,dy=target.y-start.y;
      const vertical=Math.abs(dy)>Math.abs(dx);
      const asset:Clip=vertical?(dy>0?'walk-front':'walk-back'):'walk';
      const facing=vertical?1:Math.sign(dx);
      // About 50 px/s, even for a full-width journey.
      const duration=Math.hypot(dx,dy)/(vertical?.043:.052);
      clip(asset,()=>{
        root!.dataset.walkAxis=vertical?(dy>0?'south':'north'):(dx>0?'east':'west');
        rememberAct('walk');put(start,facing);
        const started=performance.now();
        const step=(now:number)=>{
          const f=clamp((now-started)/duration,0,1);
          const point={x:start.x+dx*f,y:start.y+dy*f};
          if(root!.hidden||paused||reduced.matches){finish(false);return;}
          put(point,facing);
          if(f<1)frame=requestAnimationFrame(step);
          else advance();
        };
        frame=requestAnimationFrame(step);
      },()=>finish(false));
    };
    advance();
  }
  function recoverPosition() {
    // The page may roll underneath him. Wait in the same place until he can
    // stroll out of the protected area; never snap him to a screen edge.
    const nearby:Position[]=[];
    for(const distance of [24,48,72,96,144,192,260]) {
      nearby.push(...[
        {x:pos.x+distance,y:pos.y},{x:pos.x-distance,y:pos.y},
        {x:pos.x,y:pos.y+distance},{x:pos.x,y:pos.y-distance},
      ].map(fit));
    }
    const goal=nearby.filter(safe).sort((a,b)=>Math.hypot(a.x-pos.x,a.y-pos.y)-Math.hypot(b.x-pos.x,b.y-pos.y))[0];
    if(goal)longWalk([goal],false);
    else {paintVisibility();schedule(900);}
  }
  function move(kind:Motion) {
    const start={...pos};
    const {maxX}=box();
    const spec=motionSpecs[kind];
    if(kind==='walk'&&localWalks>=1&&nextTip-Date.now()>6000){
      const crossing=crossRoute(start);
      if(crossing){longWalk(crossing);return;}
    }
    let options:Position[];
    if(kind==='climb'){
      options=edgePositions().filter(p=>(p.x===MARGIN||p.x===maxX)&&Math.abs(p.x-start.x)<22&&p.y<start.y-95);
    } else {
      // Choose a matching sprite for each axis instead of sliding along a diagonal.
      options=[];
      for(const dx of [-360,-300,-240,-190,-140,-95,95,140,190,240,300,360]) {
        for(const dy of [0,28,-28,55,-55,90,-90]) {
          const q=fit({x:start.x+dx,y:start.y+dy});
          if(Math.abs(q.x-start.x)>=75&&Math.abs(q.y-start.y)<=Math.abs(q.x-start.x)*.32)options.push(q);
        }
      }
      if(kind==='walk'){
        for(const dy of [-350,-285,-220,-160,-110,-80,80,110,160,220,285,350]){
          for(const dx of [0,-10,10]){
            const q=fit({x:start.x+dx,y:start.y+dy});
            if(Math.abs(q.y-start.y)>=75)options.push(q);
          }
        }
      }
    }
    const available=options.filter(point=>{
      const distance=Math.hypot(point.x-start.x,point.y-start.y);
      if(distance<75||distance>410||!safe(point))return false;
      const key=`${Math.round(point.x)}:${Math.round(point.y)}`;
      if(key===lastMove)return false;
      return safeLine(start,point);
    });
    if(!available.length) {
      // Save the lantern for a stretch where he can actually go looking.
      if(kind==='lamp'&&lampRetries>0){lampRetries--;bag.push('lamp');}
      schedule(QUIET_BEAT,true);
      return;
    }
    // Cross the page when the coast is clear, otherwise follow the open margin.
    const across=kind==='walk'?available.filter(p=>Math.abs(p.x-start.x)>=100):[];
    const pool=across.length?across:available;
    const target=pool[Math.floor(Math.random()*pool.length)];
    lastMove=`${Math.round(start.x)}:${Math.round(start.y)}`;
    const distance=Math.hypot(target.x-start.x,target.y-start.y);
    const duration=clamp(distance/spec.speed,spec.min,spec.max);
    const dx=target.x-start.x, dy=target.y-start.y;
    const vertical=kind==='walk'&&Math.abs(dy)>Math.abs(dx);
    const asset:Clip=vertical?(dy>0?'walk-front':'walk-back'):kind;
    const facing=vertical||spec.facing===0?1:Math.sign(dx)*spec.facing;
    let started=0;
    const step=(now:number)=>{
      const progress=Math.min(1,(now-started)/duration);
      const p={x:start.x+(target.x-start.x)*progress,y:start.y+(target.y-start.y)*progress};
      if(root!.hidden||paused||reduced.matches){frame=0;clip('idle');schedule(QUIET_BEAT,true);return;}
      put(p,facing);
      if(progress<1) frame=requestAnimationFrame(step);
      else {
        frame=0;remember();
        if(kind==='walk'){localWalks++;save('ab-gunther-local-walks',String(localWalks),'sessionStorage');}
        clip('idle');schedule();
      }
    };
    clip(asset,()=>{
      root!.dataset.walkAxis=kind==='walk'?(vertical?(dy>0?'south':'north'):(dx>0?'east':'west')):'';
      rememberAct(kind);put(start,facing);
      started=performance.now();
      frame=requestAnimationFrame(step);
    },()=>schedule(700,true));
  }
  function setTipTime(time:number) {
    nextTip=time;save('ab-gunther-next-tip',String(time),'sessionStorage');
    planTip();
  }
  function planTip() {
    clearTimeout(tipTimer);
    if(!root!.hidden&&!document.hidden) tipTimer=window.setTimeout(()=>showTip(),Math.max(450,nextTip-Date.now()));
  }
  function closeTip() {
    clearTimeout(bubbleTimer);
    bubble!.hidden=true;
    bubble!.style.visibility='';
    delete bubble!.dataset.compact;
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
  function pinBubble(spotIsClear:boolean) {
    if(!spotIsClear){bubble!.style.visibility='hidden';return false;}
    let placed=placeBubble();
    if(!placed&&bubble!.dataset.compact!=='true'){
      bubble!.dataset.compact='true';
      placed=placeBubble();
    }
    bubble!.style.visibility=placed?'':'hidden';
    return placed;
  }
  function showTip(manual = false) {
    readObstacles();
    if(root!.hidden||paused||drag||(!manual&&Date.now()<maskUntil)||document.hidden||!safe(pos)) {
      if(!manual)setTipTime(Date.now()+1200);
      return;
    }
    const current = new Set(location.pathname.split('/'));
    const seen = new Set((get('ab-gunther-tip-history','sessionStorage')||'').split(','));
    const eligible=GUNTHER_TIPS.filter(t=>!t.topics.some(slug=>current.has(slug)));
    const fresh=eligible.filter(t=>!seen.has(t.id));
    if(!eligible.length){setTipTime(Date.now()+TIP_INTERVAL);return;}
    if(!fresh.length)seen.clear();
    const choices=fresh.length?fresh:eligible;
    const tip=choices[Math.floor(Math.random()*choices.length)];
    closeTip();
    tipLine!.textContent=tip.text;
    example!.replaceChildren(...(tip.example??[]).map(([text,role])=>{
      if(!role)return document.createTextNode(text);
      const token=document.createElement('span');
      token.dataset.role=role; token.textContent=text;
      return token;
    }));
    example!.hidden=!tip.example?.length;
    bubble!.hidden=false;
    if(!pinBubble(true)){
      closeTip();
      if(!manual)setTipTime(Date.now()+1200);
      return;
    }
    if(manual){stopAction();schedule(11500);}
    seen.add(tip.id);
    save('ab-gunther-tip-history',[...seen].join(','),'sessionStorage');
    bubbleTimer=window.setTimeout(function dismissIfFree(){
      if(bubble!.matches(':hover')||bubble!.contains(document.activeElement)) {
        bubbleTimer=window.setTimeout(dismissIfFree,1200);
      } else closeTip();
    },11500);
    setTipTime(Date.now()+TIP_INTERVAL);
  }
  let settleTimer = 0;
  function recheck() {
    if(root!.hidden||paused||geometryFrame)return;
    geometryFrame=requestAnimationFrame(()=>{
      geometryFrame=0;
      if (root!.hidden || paused) return;
      readObstacles();
      paintVisibility();
      clearTimeout(settleTimer);
      if (!safe(pos)) {
        settleTimer = window.setTimeout(() => {
          if (root!.hidden || paused || drag || document.hidden || safe(pos)) return;
          // Sans animation, aucune marche ne viendrait libérer le contrôle.
          if (reduced.matches) park();
          else if (!frame && !avatar!.matches(':focus-visible')) {
            stopAction();
            recoverPosition();
          }
        }, 240);
      }
    });
  }
  function adjustFocus() {
    if(root!.hidden) return;
    const isBusy=busy();
    if(isBusy===paused) return;
    paused=isBusy;
    if(paused){stopAction();closeTip(); avatar!.style.visibility='hidden';}
    else {readObstacles();paintVisibility();recheck();schedule();planTip();}
  }
  function refresh() {
    toggle!.hidden=!desktopQuery.matches;
    toggle!.textContent=dismissed?'Afficher Günther':'Masquer Günther';
    root!.hidden=dismissed||!desktopQuery.matches;
    if(root!.hidden){
      clearTimeout(tipTimer);cancelAnimationFrame(frame);cancelAnimationFrame(geometryFrame);clearTimeout(timer);closeTip();
      frame=0;geometryFrame=0;root!.dataset.walkRoute='';
      if(objectURL){URL.revokeObjectURL(objectURL);objectURL='';}
      ++playback;sprite!.removeAttribute('src');
      return;
    }
    paused=busy();
    readObstacles();
    put(pos);
    if(reduced.matches)stopAction();
    if (!paused && !safe(pos)) recheck();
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
  avatar.addEventListener('contextmenu',(event)=>{
    event.preventDefault();
    showTip(true);
  });
  avatar.addEventListener('keydown',(event)=>{
    if(event.key==='ContextMenu'||(event.shiftKey&&event.key==='F10')){
      event.preventDefault();
      showTip(true);
    }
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
  window.addEventListener('resize',()=>{put(pos);recheck();},{passive:true});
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
