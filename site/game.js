'use strict';
const ASSETS={
  "man0": "media/man0.png",
  "man1": "media/man1.png",
  "man2": "media/man2.png",
  "man3": "media/man3.png",
  "house": "media/house.png",
  "tower": "media/tower.png",
  "strong_tower": "media/strong_tower.png",
  "farm1": "media/farm1.png",
  "farm2": "media/farm2.png",
  "farm3": "media/farm3.png",
  "pine": "media/pine.png",
  "palm": "media/palm.png",
  "grave": "media/grave.png",
  "castle": "media/castle.png",
  "coin": "media/coin.png"
};
const AUDIO_BANK={
  "music": [
    {
      "name": "media/track-00.mp3",
      "title": "01. The Storm (Main Theme)",
      "durationMs": 270158,
      "mime": "audio/mpeg",
      "src": "media/track-00.mp3"
    },
    {
      "name": "media/track-01.mp3",
      "title": "02. The Secret Revealed",
      "durationMs": 241659,
      "mime": "audio/mpeg",
      "src": "media/track-01.mp3"
    },
    {
      "name": "media/track-02.mp3",
      "title": "04. Snowy Mountains",
      "durationMs": 183798,
      "mime": "audio/mpeg",
      "src": "media/track-02.mp3"
    },
    {
      "name": "media/track-03.mp3",
      "title": "1281393262",
      "durationMs": 256627,
      "mime": "audio/mpeg",
      "src": "media/track-03.mp3"
    },
    {
      "name": "media/track-04.mp3",
      "title": "2272088203",
      "durationMs": 259918,
      "mime": "audio/mpeg",
      "src": "media/track-04.mp3"
    },
    {
      "name": "media/track-05.mp3",
      "title": "2498816216",
      "durationMs": 272562,
      "mime": "audio/mpeg",
      "src": "media/track-05.mp3"
    },
    {
      "name": "media/track-06.mp3",
      "title": "3254159437",
      "durationMs": 254380,
      "mime": "audio/mpeg",
      "src": "media/track-06.mp3"
    },
    {
      "name": "media/track-07.mp3",
      "title": "3824017817",
      "durationMs": 257437,
      "mime": "audio/mpeg",
      "src": "media/track-07.mp3"
    },
    {
      "name": "media/track-08.mp3",
      "title": "3869256798",
      "durationMs": 243540,
      "mime": "audio/mpeg",
      "src": "media/track-08.mp3"
    },
    {
      "name": "media/track-09.mp3",
      "title": "569047854",
      "durationMs": 268382,
      "mime": "audio/mpeg",
      "src": "media/track-09.mp3"
    },
    {
      "name": "media/track-10.mp3",
      "title": "86013499",
      "durationMs": 257045,
      "mime": "audio/mpeg",
      "src": "media/track-10.mp3"
    },
    {
      "name": "media/track-11.mp3",
      "title": "main game multiplayer Onslaught Music Vehicle Intro 02",
      "durationMs": 31869,
      "mime": "audio/mpeg",
      "src": "media/track-11.mp3"
    }
  ],
  "loop": {
    "name": "media/track-12.mp3",
    "title": "loop-bg",
    "durationMs": 241371,
    "mime": "audio/mpeg",
    "src": "media/track-12.mp3"
  },
  "sfx": {
    "move": [
      {
        "name": "media/track-13.mp3",
        "title": "move1",
        "durationMs": 1280,
        "mime": "audio/mpeg",
        "src": "media/track-13.mp3"
      },
      {
        "name": "media/track-14.mp3",
        "title": "move2",
        "durationMs": 2142,
        "mime": "audio/mpeg",
        "src": "media/track-14.mp3"
      },
      {
        "name": "media/track-15.mp3",
        "title": "move3",
        "durationMs": 1829,
        "mime": "audio/mpeg",
        "src": "media/track-15.mp3"
      },
      {
        "name": "media/track-16.mp3",
        "title": "move4",
        "durationMs": 1646,
        "mime": "audio/mpeg",
        "src": "media/track-16.mp3"
      }
    ],
    "attack": [
      {
        "name": "media/track-17.mp3",
        "title": "attack1",
        "durationMs": 966,
        "mime": "audio/mpeg",
        "src": "media/track-17.mp3"
      },
      {
        "name": "media/track-18.mp3",
        "title": "attack2",
        "durationMs": 1228,
        "mime": "audio/mpeg",
        "src": "media/track-18.mp3"
      },
      {
        "name": "media/track-19.mp3",
        "title": "attack3",
        "durationMs": 1698,
        "mime": "audio/mpeg",
        "src": "media/track-19.mp3"
      },
      {
        "name": "media/track-20.mp3",
        "title": "attack4",
        "durationMs": 1384,
        "mime": "audio/mpeg",
        "src": "media/track-20.mp3"
      }
    ],
    "spawn": [
      {
        "name": "media/track-21.mp3",
        "title": "spawn1",
        "durationMs": 2586,
        "mime": "audio/mpeg",
        "src": "media/track-21.mp3"
      },
      {
        "name": "media/track-22.mp3",
        "title": "spawn2",
        "durationMs": 2220,
        "mime": "audio/mpeg",
        "src": "media/track-22.mp3"
      },
      {
        "name": "media/track-23.mp3",
        "title": "spawn3",
        "durationMs": 1045,
        "mime": "audio/mpeg",
        "src": "media/track-23.mp3"
      },
      {
        "name": "media/track-24.mp3",
        "title": "spawn4",
        "durationMs": 2821,
        "mime": "audio/mpeg",
        "src": "media/track-24.mp3"
      }
    ],
    "build": [
      {
        "name": "media/track-25.mp3",
        "title": "build",
        "durationMs": 3168,
        "mime": "audio/mpeg",
        "src": "media/track-25.mp3"
      }
    ],
    "hitFlesh": [
      {
        "name": "media/track-26.mp3",
        "title": "hit-flesh",
        "durationMs": 966,
        "mime": "audio/mpeg",
        "src": "media/track-26.mp3"
      }
    ],
    "tankHit": [
      {
        "name": "media/track-27.mp3",
        "title": "tank-hit",
        "durationMs": 3262,
        "mime": "audio/mpeg",
        "src": "media/track-27.mp3"
      }
    ],
    "roger": [
      {
        "name": "media/track-28.mp3",
        "title": "roger",
        "durationMs": 235,
        "mime": "audio/mpeg",
        "src": "media/track-28.mp3"
      }
    ]
  }
};
let online=null;
const $=id=>document.getElementById(id), canvas=$('map'),ctx=canvas.getContext('2d');
const sprites={};let loaded=0;Object.entries(ASSETS).forEach(([k,src])=>{let im=new Image();im.onload=()=>{loaded++;draw()};im.src=src;sprites[k]=im});
const COLORS=['#35b95b','#f2cc3b','#e55757','#428de0','#ae63d5','#2dc5be','#ef8b36','#e974b2','#a0b936','#7a81d6'];
const NAMES=['Зелёные','Жёлтые','Красные','Синие','Фиолетовые','Бирюзовые','Оранжевые','Розовые','Оливковые','Сиреневые'];
const DIRS=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];
const ITEMS=[['unit1','man0','10'],['unit2','man1','20'],['unit3','man2','30'],['unit4','man3','40'],['tower','tower','15'],['strong_tower','strong_tower','35'],['farm','farm1','12+']];
let S=null, board=new Map(),provinces=[],byTile=new Map(),selected=null,unit=null,tool=null,history=[],busy=false,editing=false,over=false;
let W=innerWidth,H=innerHeight,cam={x:W/2,y:H/2,z:25},hover=null,toastTimer;
let rngState=1;let waterEffect=null;let soundSystem=null;
function makePalette(){
 const palette=Array.from({length:10},(_,i)=>i);let noise;
 if(online){const state=rngState; noise=Array.from({length:9},()=>Math.floor(rnd()*4294967296));rngState=state}
 else if(typeof crypto!=='undefined'&&crypto.getRandomValues){noise=new Uint32Array(9);crypto.getRandomValues(noise)}
 for(let i=palette.length-1;i>0;i--){const j=Math.floor((noise?noise[9-i]/4294967296:Math.random())*(i+1));[palette[i],palette[j]]=[palette[j],palette[i]]}return palette;
}
function playerPaletteIndex(i){const p=S?.palette?.[i];return Number.isInteger(p)&&p>=0&&p<10?p:i}
function playerColor(i){return COLORS[playerPaletteIndex(i)]}
function playerName(i){return NAMES[playerPaletteIndex(i)]}
const OBSERVER_SPEEDS=[.25,.5,1,2,4,8];
let observerTimer=null,observerEpoch=0,observerQueueSignature='';
function isObserver(){return !!S&&S.humans===0}
function observerState(){
 if(!isObserver())return null;
 if(!S.observer||typeof S.observer!=='object')S.observer={};
 const o=S.observer;o.paused=!!o.paused;if(!Number.isInteger(o.speedIndex)||o.speedIndex<0||o.speedIndex>=OBSERVER_SPEEDS.length)o.speedIndex=2;
 o.phase=o.phase==='done'?'done':'ready';return o;
}
function cancelObserverTimer(){observerEpoch++;if(observerTimer!==null)clearTimeout(observerTimer);observerTimer=null}
function observerTurnQueue(limit=12){
 if(!S)return[];const living=new Set(alive()),out=[];if(!living.size)return out;
 if(over||living.size===1)limit=1;
 let owner=S.turn,round=S.round;if(living.has(owner))out.push({owner,round,current:true});
 while(out.length<limit){owner=(owner+1)%S.count;if(owner===0)round++;if(living.has(owner))out.push({owner,round,current:false})}return out;
}
function updateObserverUI(){
 const active=isObserver()&&!editing;$('observerBar').hidden=!active;document.body?.classList?.toggle('observerMode',active);
 if(!active){cancelObserverTimer();observerQueueSignature='';return}
 const o=observerState(),speed=OBSERVER_SPEEDS[o.speedIndex];
 $('observerPause').textContent=o.paused?'▶ Продолжить':'Ⅱ Пауза';$('observerPause').setAttribute?.('aria-pressed',String(o.paused));$('observerPause').disabled=over;
 $('observerSpeed').value=o.speedIndex;$('observerSpeed').disabled=over;$('observerSpeedValue').textContent=speed+'×';
 $('observerState').textContent=(over?'Партия завершена':o.paused?'Пауза':'ИИ против ИИ')+' · круг '+S.round;
 const queue=observerTurnQueue(),signature=queue.map(t=>t.owner+':'+t.round).join('|')+':'+o.phase;
 if(signature!==observerQueueSignature){observerQueueSignature=signature;$('turnQueue').replaceChildren();
  for(const turn of queue){const card=document.createElement('div');card.className='turnCard'+(turn.current?' current':'');card.style.borderColor=playerColor(turn.owner);card.dataset.owner=turn.owner;
   const portrait=document.createElement('span');portrait.className='turnPortrait';portrait.style.backgroundColor=playerColor(turn.owner);const image=document.createElement('img');image.src=ASSETS['man'+turn.owner%4];image.alt='';portrait.append(image);
   const caption=document.createElement('span'),name=document.createElement('b'),when=document.createElement('small');name.textContent=playerName(turn.owner);when.textContent=turn.current?(o.phase==='done'?'Ход завершён':'Сейчас · круг '+turn.round):'Круг '+turn.round;caption.append(name,when);card.append(portrait,caption);$('turnQueue').append(card);
  }
 }
}
function scheduleObserver(restart=false){
 if(restart)cancelObserverTimer();
 if(!isObserver()||editing||over||observerState().paused){if(observerTimer!==null)cancelObserverTimer();return}
 if(observerTimer!==null)return;
 const o=observerState(),token=observerEpoch,delay=(o.phase==='done'?100:900)/OBSERVER_SPEEDS[o.speedIndex];
 observerTimer=setTimeout(()=>{if(token!==observerEpoch)return;observerTimer=null;observerTick(token)},Math.max(8,delay));
}
function observerTick(token=observerEpoch){
 if(token!==observerEpoch||!isObserver()||editing||over||observerState().paused)return;
 if(busy||document.hidden||document.querySelector('dialog[open]')){observerTimer=setTimeout(()=>{if(token!==observerEpoch)return;observerTimer=null;observerTick(token)},250);return}
 const o=observerState();
 if(outcome()){cancelObserverTimer();updateUI();draw();autosave();return}
 if(o.phase==='done'){
  for(let i=0;i<S.count;i++){const next=(S.turn+1)%S.count;if(next===0){S.round++;spread()}beginTurn(next);if(alive().includes(next))break}
  o.phase='ready';
 }else{
  busy=true;try{aiTurn(S.turn);o.phase='done'}finally{busy=false}
  if(outcome())cancelObserverTimer();
 }
 updateUI();draw();autosave();scheduleObserver();
}
function toggleObserverPause(){if(!isObserver()||editing||over)return;const o=observerState();o.paused=!o.paused;cancelObserverTimer();updateUI();draw();autosave();scheduleObserver()}
function setObserverSpeed(index){if(!isObserver())return;observerState().speedIndex=Math.max(0,Math.min(OBSERVER_SPEEDS.length-1,Math.round(Number(index)||0)));scheduleObserver(true);updateObserverUI();autosave()}
function initObserverControls(){
 $('observerPause').onclick=toggleObserverPause;$('observerSpeed').addEventListener('input',()=>setObserverSpeed($('observerSpeed').value));
 document.addEventListener?.('visibilitychange',()=>{if(isObserver()&&!document.hidden)scheduleObserver(true)});
}
function hash(s){let h=2166136261;for(const ch of s)h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0||1}
function rnd(){rngState=(rngState+0x6D2B79F5)|0;let t=Math.imul(rngState^rngState>>>15,1|rngState);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}
const pick=a=>a[Math.floor(rnd()*a.length)];const key=(q,r)=>q+','+r;
function tile(q,r){return board.get(key(q,r))}
function neighbors(t){return DIRS.map(([q,r])=>tile(t.q+q,t.r+r)).filter(Boolean)}
function position(t){if(S?.landVersion==='upstream-land-v1')return{x:1.5*t.r,y:-Math.sqrt(3)*(t.q+t.r/2)};return {x:Math.sqrt(3)*(t.q+t.r/2),y:1.5*t.r}}
function distance(a,b){return(Math.abs(a.q-b.q)+Math.abs(a.r-b.r)+Math.abs(a.q+a.r-b.q-b.r))/2}
function coord(x,y){let original=S?.landVersion==='upstream-land-v1';let r=original?(x-cam.x)/cam.z/1.5:(y-cam.y)/cam.z/1.5,q=original?-(y-cam.y)/cam.z/Math.sqrt(3)-r/2:(x-cam.x)/cam.z/Math.sqrt(3)-r/2;let a=Math.round(q),b=Math.round(r),c=Math.round(-q-r),da=Math.abs(a-q),db=Math.abs(b-r),dc=Math.abs(c+q+r);if(da>db&&da>dc)a=-b-c;else if(db>dc)b=-a-c;return{q:a,r:b}}
function toast(t){$('toast').textContent=t;$('toast').style.opacity=1;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').style.opacity=0,2600)}
function setBoard(){board=new Map(S.tiles.map(t=>[t.id,t]));waterEffect?.invalidateShore()}
const SOURCE_DIRECTIONS=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
function sourceNeighbors(t){return SOURCE_DIRECTIONS.map(([q,r])=>tile(t.q+q,t.r+r)).filter(Boolean)}
function largestProvince(list){let max=list[0];for(let i=list.length-1;i>=0;i--)if(list[i].cells.length>max.cells.length)max=list[i];return max}
function placeCapital(cells,random){
 let candidates=cells.filter(t=>!t.obj&&!t.unit);
 if(!candidates.length)candidates=cells.filter(t=>t.obj!=='tower'&&t.obj!=='strong_tower');
 if(!candidates.length)candidates=cells;
 const capital=candidates[random.nextInt(candidates.length)];capital.obj='house';capital.unit=0;capital.ready=false;return capital;
}
function refreshProvinceIndex(){byTile=new Map();for(const p of provinces)for(const t of p.cells)byTile.set(t.id,p)}
function changeOwnership(t,owner){
 const old=byTile.get(t.id),previousOwner=t.owner;
 // FieldManager.setHexFraction cleans the object before splitProvince.
 t.obj=null;t.unit=0;t.ready=false;t.owner=owner;
 if(old){
  const seen=new Set([t.id]),added=[],random=new SlayJavaRandom(t.q+t.r+(S.landVersion==='upstream-land-v1'?69:0));
  for(const start of sourceNeighbors(t)){
   if(start.owner!==previousOwner||seen.has(start.id))continue;
   const cells=[start];seen.add(start.id);
   for(let i=0;i<cells.length;i++)for(const n of sourceNeighbors(cells[i]))if(n.owner===previousOwner&&!seen.has(n.id)){cells.push(n);seen.add(n.id)}
   if(cells.length<2){clearUnsupportedBuilding(start);continue}
   const capital=cells.find(x=>x.obj==='house')||placeCapital(cells,random);
   added.push({id:capital.id,capital:capital.id,owner:previousOwner,money:0,cells});
  }
  if(added.length)largestProvince(added).money=old.money;
  provinces=provinces.filter(p=>p!==old);provinces.push(...added);
 }
 refreshProvinceIndex();
 const adjacent=[];for(const n of sourceNeighbors(t)){const p=byTile.get(n.id);if(p&&p.owner===owner&&!adjacent.includes(p))adjacent.push(p)}
 if(adjacent.length>=2){
  const keep=largestProvince(adjacent),capital=board.get(keep.capital),cells=adjacent.flatMap(p=>p.cells),money=adjacent.reduce((sum,p)=>sum+p.money,0);
  for(const c of cells)if(c.obj==='house')c.obj=null;capital.obj='house';
  provinces=provinces.filter(p=>!adjacent.includes(p));provinces.push({id:capital.id,capital:capital.id,owner,money,cells});refreshProvinceIndex();
 }
 for(const n of sourceNeighbors(t)){
  const p=byTile.get(n.id);if(!p||p.owner!==owner)continue;
  if(!p.cells.includes(t))p.cells.unshift(t);byTile.set(t.id,p);
  for(const orphan of sourceNeighbors(t))if(orphan.owner===owner&&!byTile.has(orphan.id)){p.cells.unshift(orphan);byTile.set(orphan.id,p)}
  break;
 }
 if(selected&&!provinces.includes(selected))selected=byTile.get(selected.capital)||null;
}
function components(){let seen=new Set(),out=[];for(const t of S.tiles){if(t.owner<0||seen.has(t.id))continue;let list=[t];seen.add(t.id);for(let i=0;i<list.length;i++)for(const n of sourceNeighbors(list[i]))if(n.owner===t.owner&&!seen.has(n.id)){seen.add(n.id);list.push(n)}out.push(list)}return out}
function spawnTree(t){t.obj=neighbors(t).length<6?'palm':'pine'}
function clearUnsupportedBuilding(t){
 if(t.obj==='house'){spawnTree(t);return}
 if(['tower','strong_tower','farm'].includes(t.obj))t.obj=null;
}
function killUnitByStarvation(t){t.unit=0;t.ready=false;t.obj='grave'}
function transformGraves(owner){for(const t of S.tiles)if(t.owner===owner&&t.obj==='grave'){spawnTree(t);t.blockToTreeFromExpanding=true}}
function rebuild(initial=false,capitalRandom=null){
 const old=provinces,used=new Set();byTile=new Map();provinces=[];
 for(const t of S.tiles)if(t.owner<0)clearUnsupportedBuilding(t);
 for(const cells of components()){
  if(cells.length<2){clearUnsupportedBuilding(cells[0]);continue}
  const ids=new Set(cells.map(t=>t.id));let money=initial?10:0;
  for(const p of old)if(p.owner===cells[0].owner&&!used.has(p)&&ids.has(p.capital)){money+=p.money;used.add(p)}
  let cap=cells.find(t=>t.obj==='house');
  if(!cap)cap=placeCapital(cells,capitalRandom||new SlayJavaRandom(hash(String(S.seed||'')+':capital:'+cells[0].id)));
  for(const t of cells)if(t!==cap&&t.obj==='house')t.obj=null;
  cap.obj='house';cap.unit=0;cap.ready=false;
  let p={id:cap.id,capital:cap.id,owner:cap.owner,money,cells};provinces.push(p);for(const t of cells)byTile.set(t.id,p);
 }
 if(selected&&!provinces.includes(selected))selected=byTile.get(selected.capital)||null;
}
function income(p){return p.cells.reduce((a,t)=>a+((t.obj==='pine'||t.obj==='palm')?0:1)+(S.rules==='generic'&&t.obj==='farm'?4:0),0)}
function upkeep(p){return p.cells.reduce((a,t)=>a+(t.unit?[0,2,6,18,S.rules==='slay'?54:36][t.unit]:0)+(S.rules==='generic'?(t.obj==='tower'?1:t.obj==='strong_tower'?6:0):0),0)}
const net=p=>income(p)-upkeep(p);
function defense(t){let val=x=>Math.max(x.unit||0,x.obj==='strong_tower'?3:x.obj==='tower'?2:x.obj==='house'?1:0);return Math.max(val(t),...neighbors(t).filter(n=>n.owner===t.owner).map(val))}
const attack=(strength,t)=>S.rules==='generic'&&strength===4||strength>defense(t);
function farmPrice(p){return 12+2*p.cells.filter(t=>t.obj==='farm').length}
function farmAllowed(t){return neighbors(t).some(n=>n.owner===t.owner&&(n.obj==='house'||n.obj==='farm'))}
function detectMoveZone(start,strength,limit=4){
 const directions=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]],queue=[start],flag=new Set(),remaining=new Map([[start.id,limit]]),zone=new Set();
 for(let i=0;i<queue.length;i++){
  const t=queue[i];zone.add(t.id);if(t.owner!==start.owner||remaining.get(t.id)===0)continue;
  for(const[q,r]of directions){const n=tile(t.q+q,t.r+r);if(!n||flag.has(n.id))continue;if(n.owner===start.owner){queue.push(n);remaining.set(n.id,remaining.get(t.id)-1);flag.add(n.id)}else if(attack(strength,n)){queue.push(n);flag.add(n.id)}}
 }return zone;
}
function canMoveToFriendlyHex(from,to){return to!==from&&!['house','tower','strong_tower','farm'].includes(to.obj)&&(!to.unit||from.unit+to.unit<=4)}
function moveZone(t,limit=4){return new Set([...detectMoveZone(t,t.unit,limit)].filter(id=>{const n=board.get(id);return n.owner!==t.owner||canMoveToFriendlyHex(t,n)}))}
function buyAllowed(p,t,type){
 if(!p||p.owner!==S.turn)return false;if(S.rules==='slay'&&['farm','strong_tower'].includes(type))return false;
 if(type.startsWith('unit')){let st=+type.slice(4);if(t.owner===p.owner)return byTile.get(t.id)===p&&(!t.obj||['pine','palm','grave'].includes(t.obj))&&(!t.unit||t.unit+st<=4);return neighbors(t).some(n=>byTile.get(n.id)===p)&&attack(st,t)}
 if(byTile.get(t.id)!==p||t.unit)return false;
 if(type==='tree')return false;
 if(type==='strong_tower'&&t.obj==='tower')return true;
 return (!t.obj||t.obj==='grave')&&(type!=='farm'||S.rules==='generic'&&farmAllowed(t));
}
function price(p,type){return type.startsWith('unit')?10*+type.slice(4):type==='tower'?15:type==='strong_tower'?35:farmPrice(p)}
function snapshot(){return JSON.stringify({version:1,state:S,rng:rngState|0,treasury:provinces.map(p=>[p.capital,p.money])})}
function restore(raw){
 let x=typeof raw==='string'?JSON.parse(raw):raw;validate(x);cancelObserverTimer();S=x.state;rngState=x.rng|0;setBoard();provinces=[];rebuild();for(const [id,m]of x.treasury){let p=byTile.get(id);if(p&&p.capital===id)p.money=m}selected=null;unit=null;tool=null;over=!!S.finished;observerState();updateUI();draw();
}
function validate(x){if(!x||x.version!==1||!x.state||!Array.isArray(x.state.tiles)||!Array.isArray(x.treasury))throw Error('Неверный формат сохранения');const s=x.state;if(s.tiles.length>20000||s.tiles.length<2||!Number.isInteger(s.count)||s.count<2||s.count>10||!Number.isInteger(s.turn)||s.turn<0||s.turn>=s.count||!['generic','slay'].includes(s.rules)||!Number.isInteger(s.humans)||s.humans<0||s.humans>s.count||!Number.isInteger(s.difficulty)||s.difficulty<0||s.difficulty>5||!Number.isInteger(s.round)||s.round<1)throw Error('Некорректные параметры');const ids=new Set();for(const t of s.tiles){if(!Number.isInteger(t.q)||!Number.isInteger(t.r)||Math.abs(t.q)>200||Math.abs(t.r)>200||t.id!==key(t.q,t.r)||ids.has(t.id)||!Number.isInteger(t.owner)||t.owner< -1||t.owner>=s.count||!Number.isInteger(t.unit)||t.unit<0||t.unit>4||![null,'house','tower','strong_tower','farm','pine','palm','grave'].includes(t.obj))throw Error('Некорректная карта');ids.add(t.id)}for(const a of x.treasury)if(!Array.isArray(a)||a.length!==2||!ids.has(a[0])||!Number.isSafeInteger(a[1])||Math.abs(a[1])>1e9)throw Error('Некорректная казна')}
function checkpoint(){history.push(snapshot());if(history.length>50)history.shift()}
function autosave(){if(online){saveDraft();return}try{localStorage.setItem('slopiyoy.solo.v1',snapshot())}catch(e){toast('Автосохранение недоступно; используйте экспорт')}}
function commit(){unit=null;tool=null;updateUI();draw();autosave()}
function build(p,t,type,record=true){
 if(!buyAllowed(p,t,type)||p.money<price(p,type))return false;if(record){checkpoint();if(online)online.draft.push(['b',p.capital,t.id,type])}p.money-=price(p,type);
 const own=t.owner===p.owner,oldUnit=t.unit,oldReady=t.ready,hadObject=!!t.obj,tree=['pine','palm'].includes(t.obj);
 const soundEvent={owner:p.owner,type,previousOwner:t.owner,previousObject:t.obj,defender:oldUnit};
 if(type.startsWith('unit')){const strength=+type.slice(4);if(!own)changeOwnership(t,p.owner);t.unit=own?oldUnit+strength:strength;t.ready=own&&(oldUnit?oldReady:!hadObject);t.obj=null;if(own&&tree&&S.rules==='generic')p.money+=3}
 else{t.obj=type;t.ready=false}
 rebuild();soundSystem?.action('build',soundEvent);return true;
}
function move(from,to,record=true,moveLimit=4){
 if(!from.ready||!moveZone(from,moveLimit).has(to.id))return false;if(record){checkpoint();if(online)online.draft.push(['m',from.id,to.id])}
 const soundEvent={owner:from.owner,previousOwner:to.owner,previousObject:to.obj,defender:to.unit};
 const p=byTile.get(from.id),own=to.owner===from.owner,tree=['pine','palm'].includes(to.obj),merged=own&&to.unit>0,mergedReady=from.ready&&to.ready,strength=merged?from.unit+to.unit:from.unit;
 if(!own)changeOwnership(to,from.owner);to.unit=strength;to.obj=null;to.ready=merged?mergedReady:false;from.unit=0;from.ready=false;
 if(own&&tree&&p&&S.rules==='generic')p.money+=3;rebuild();soundSystem?.action('move',soundEvent);return true;
}
function canSpawnPalmOnHex(t,random=rnd){return !t.obj&&!t.unit&&neighbors(t).length<6&&neighbors(t).some(n=>n.obj==='palm'&&!n.blockToTreeFromExpanding)&&(S.rules==='slay'||random()<.3)}
function canSpawnPineOnHex(t,random=rnd){const ns=neighbors(t);return !t.obj&&!t.unit&&ns.filter(n=>n.obj==='pine'||n.obj==='palm').length>=2&&ns.some(n=>n.obj==='pine'&&!n.blockToTreeFromExpanding)&&random()<(S.rules==='slay'?.8:.2)}
function spread(random=rnd){
 const palms=S.tiles.filter(t=>canSpawnPalmOnHex(t,random)),pines=S.tiles.filter(t=>canSpawnPineOnHex(t,random));
 for(let i=palms.length-1;i>=0;i--)palms[i].obj='palm';
 for(let i=pines.length-1;i>=0;i--)pines[i].obj='pine';
 for(const t of S.tiles)if((t.obj==='palm'||t.obj==='pine')&&t.blockToTreeFromExpanding)t.blockToTreeFromExpanding=false;
}
function balanceInitialTreasuries(){for(const p of provinces)if(p.owner!==0)p.money-=net(p)}
function beginTurn(owner){S.turn=owner;rebuild();transformGraves(owner);for(const p of provinces.filter(p=>p.owner===owner)){let balance=p.money+net(p);if(balance<0){p.money=0;for(const t of p.cells)if(t.unit)killUnitByStarvation(t)}else p.money=balance}for(const t of S.tiles)if(t.owner===owner){if(!byTile.has(t.id)&&t.unit)killUnitByStarvation(t);t.ready=!!t.unit}selected=null;unit=null;tool=null}
function alive(){return [...new Set(provinces.map(p=>p.owner))]}
function outcome(){let a=alive();if(a.length<=1){over=true;S.finished=true;showResult(a[0]);return true}if(S.humans===1&&!a.includes(0)){over=true;S.finished=true;showResult(-1);return true}return false}
function targetScore(t,owner,level){let p=byTile.get(t.id);let score=t.owner===owner?(t.obj==='pine'||t.obj==='palm'?3:0):10+(t.owner>=0?5:0)+(t.obj==='house'?18:0)+(t.obj==='farm'?9:0)+neighbors(t).filter(n=>n.owner===owner).length*1.5;if(level===0)return rnd()*20+(t.obj==='pine'?12:0);if(level>=2&&t.owner!==owner)score+=neighbors(t).filter(n=>n.owner>=0&&n.owner!==owner).length*2;if(level>=3&&p&&t.obj==='house')score+=p.money/4;if(level>=4&&t.owner>=0){const sizes=provinces.filter(p=>p.owner===t.owner).reduce((s,p)=>s+p.cells.length,0);score+=sizes/(level===4?5:12)}return score+rnd()*3}
function aiTurn(owner){let level=S.difficulty;for(const t of [...S.tiles].filter(t=>t.owner===owner&&t.unit&&t.ready)){let opts=[...moveZone(t,4)].map(id=>board.get(id));if(!opts.length)continue;opts.sort((a,b)=>targetScore(b,owner,level)-targetScore(a,owner,level));let dest=opts[0];if(dest.owner===owner&&!dest.obj&&!dest.unit&&level>0){const borders=provinces.filter(p=>p.owner===owner).flatMap(p=>p.cells).filter(x=>neighbors(x).some(n=>n.owner!==owner));if(borders.length){const score=x=>Math.min(...borders.map(b=>distance(x,b)));opts.sort((a,b)=>score(a)-score(b));dest=opts[0]}}move(t,dest,false,4)}
 let operations=0;
 while(operations++<S.tiles.length*2){let acted=false;for(const p of [...provinces].filter(p=>p.owner===owner)){if(!provinces.includes(p))continue;
  let budget=p.money;let attacks=[];let frontier=new Map();for(const t of p.cells)for(const n of neighbors(t))if(n.owner!==owner)frontier.set(n.id,n);
  for(const t of frontier.values()){let st=1;while(st<=4&&!attack(st,t))st++;if(st<=4&&budget>=st*10&&(net(p)-[0,2,6,18,S.rules==='slay'?54:36][st]>=0||p.money>st*10+15||!p.cells.some(t=>t.unit)))attacks.push({t,st,score:targetScore(t,owner,level)-st*(level?3:0)})}
  if(level>0&&S.rules==='generic'&&net(p)>0&&budget>=farmPrice(p)+10&&rnd()<(level>=2?.65:.3)){let farms=p.cells.filter(t=>buyAllowed(p,t,'farm'));if(farms.length){build(p,pick(farms),'farm',false);acted=true;break}}
  if(attacks.length){attacks.sort((a,b)=>b.score-a.score);const a=attacks[0];if(build(p,a.t,'unit'+a.st,false)){acted=true;break}}
  if(level>=2&&budget>=25&&net(p)>2){let places=p.cells.filter(t=>buyAllowed(p,t,'tower')&&neighbors(t).some(n=>n.owner>=0&&n.owner!==owner)&&defense(t)<2);if(places.length&&rnd()<.5){build(p,pick(places),'tower',false);acted=true;break}}
  if(level>=1&&budget>=10&&net(p)>=4){let friendly=p.cells.filter(t=>t.unit&&t.unit<4&&t.ready);let b=friendly.find(t=>p.money>=10&&net(p)>[0,4,12,18][t.unit]);if(b&&build(p,b,'unit1',false)){let targets=[...moveZone(b,4)].map(id=>board.get(id)).filter(t=>t.owner!==owner);if(targets.length)move(b,targets.sort((a,c)=>targetScore(c,owner,level)-targetScore(a,owner,level))[0],false,4);acted=true;break}}
 }if(!acted)break}
}
const pause=()=>new Promise(r=>setTimeout(r,35));
async function endTurn(){if(online)return sendTurn();if(busy||!S||editing||over||isObserver())return;busy=true;$('busy').style.display='flex';history=[];selected=null;unit=null;tool=null;try{for(let steps=0;steps<S.count+1;steps++){if(outcome())break;let next=(S.turn+1)%S.count;if(next===0){S.round++;spread()}beginTurn(next);updateUI();draw();if(!alive().includes(next))continue;if(next<S.humans){autosave();if(S.humans>1){$('handoffTitle').textContent='Ход: '+playerName(next);$('handoff').showModal()}break}await pause();aiTurn(next);draw()}}finally{busy=false;$('busy').style.display='none';updateUI();draw();autosave()}}
// Slay coloring port from yiotro/Antiyoy, MapGenerator.java and DetectorProvince.java.
// Upstream source: f22acaa0d08cc908b9d236bfabc28f93d059ad3e (non-commercial).
// Adapter: active hexes use owner instead of fraction; neutral is -1 instead of 7.
// Land geometry is supplied by the browser generator, not by the Java renderer.
class SlayJavaRandom {
 constructor(seed){this.seed=(BigInt(seed)^0x5DEECE66Dn)&((1n<<48n)-1n)}
 next(bits){this.seed=(this.seed*0x5DEECE66Dn+11n)&((1n<<48n)-1n);return Number(this.seed>>BigInt(48-bits))}
 nextInt(bound){if((bound&-bound)===bound)return Math.floor(bound*this.next(31)/2147483648);let bits,val;do{bits=this.next(31);val=bits%bound}while(bits-val+bound-1>=2147483648);return val}
 nextDouble(){return(this.next(26)*134217728+this.next(27))/9007199254740992}
}
class SlayMapColoring {
 constructor(tiles,count,random){this.tiles=tiles;this.count=count;this.random=random;this.index=new Map(tiles.map(t=>[t.id,t]));this.smallProvinceSize=5}
 adjacent(t){return [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]].map(([q,r])=>this.index.get((t.q+q)+','+(t.r+r))).filter(Boolean)}
 detectProvince(start){
  // DetectorProvince.detectProvince: breadth-first traversal in original direction order.
  const province=[],queue=[start],seen=new Set([start]);
  if(start.owner===-1)return[start];
  for(let i=0;i<queue.length;i++){const t=queue[i];province.push(t);for(const n of this.adjacent(t))if(n.owner===t.owner&&!seen.has(n)){queue.push(n);seen.add(n)}}
  return province;
 }
 friendly(t){return this.adjacent(t).filter(n=>n.owner!==-1&&n.owner===t.owner).length}
 noProvincesNearby(t){if(this.friendly(t)>0)return false;for(const n of this.adjacent(t))if(this.friendly(n)>0)return false;return true}
 clearGenFlags(){for(const t of this.tiles)t.genFlag=false}
 tagProvince(p){for(const t of p)t.genFlag=true}
 getRandomFraction(){return this.random.nextInt(this.count)}
 getRandomFractionExceptOne(excluded){for(;;){let f=this.getRandomFraction();if(f!==excluded)return f}}
 initialize(){for(const t of this.tiles)t.owner=this.getRandomFraction()}
 mapHasAtLeastOnePlayerProvince(){for(const t of this.tiles)if(t.owner===0&&this.friendly(t)>0)return true;return false}
 checkToFixNoPlayerProblem(){if(this.mapHasAtLeastOnePlayerProvince())return;for(const t of this.tiles){if(t.owner!==0)continue;for(const n of this.adjacent(t)){n.owner=0;break}break}}
 spawnProvince(spawn,potential){
  spawn.genPotential=potential;const queue=[spawn];
  while(queue.length){const t=queue.shift();if(this.random.nextInt(potential)>t.genPotential)continue;t.owner=spawn.owner;if(t.genPotential===0)continue;for(const n of this.adjacent(t))if(!queue.includes(n)&&n.owner!==spawn.owner){n.genPotential=t.genPotential-1;queue.push(n)}}
 }
 spawnManySmallProvinces(){for(const t of this.tiles)if(this.noProvincesNearby(t))this.spawnProvince(t,2)}
 atLeastOneProvinceIsTooBig(){for(const t of this.tiles)if(this.detectProvince(t).length>this.smallProvinceSize)return true;return false}
 findHexToExcludeFromProvince(p){let result=null,min=0;for(const t of p){const n=this.friendly(t);if(result===null||n<min){min=n;result=t}}return result}
 reduceProvinceSize(p){const fraction=p[0].owner;while(p.length>this.smallProvinceSize){const t=this.findHexToExcludeFromProvince(p);p.splice(p.indexOf(t),1);t.owner=this.getRandomFractionExceptOne(fraction)}}
 cutProvincesToSmallSizes(){let limit=100;while(this.atLeastOneProvinceIsTooBig()&&limit>0){for(const t of this.tiles){const p=this.detectProvince(t);if(p.length>this.smallProvinceSize)this.reduceProvinceSize(p)}limit--}}
 countProvinces(){const numbers=Array(this.count).fill(0);this.clearGenFlags();for(const t of this.tiles)if(!t.genFlag){const p=this.detectProvince(t);if(p.length>1){numbers[p[0].owner]++;this.tagProvince(p)}}return numbers}
 maxDifferenceInNumbers(a){let max=0;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const d=Math.abs(a[i]-a[j]);if(d>max)max=d}return max}
 indexOfMax(a){let index=0,value=a[0];for(let i=1;i<a.length;i++)if(a[i]>value){index=i;value=a[i]}return index}
 provinceHasNeighbourWithFraction(p,fraction){for(const t of p)for(const n of this.adjacent(t))if(n.owner===fraction&&this.friendly(n)>0)return true;return false}
 tryToGiveAwayProvince(p){for(let f=0;f<this.count;f++){if(f===p[0].owner)continue;if(!this.provinceHasNeighbourWithFraction(p,f)){for(const t of p)t.owner=f;return true}}return false}
 giveProvinceToSomeone(giver){this.clearGenFlags();for(const t of this.tiles)if(t.owner===giver&&!t.genFlag){const p=this.detectProvince(t);if(p.length>1){this.tagProvince(p);if(this.tryToGiveAwayProvince(p))return true}}return false}
 achieveFairNumberOfProvincesForEveryPlayer(){let numbers=this.countProvinces(),limit=50;while(this.maxDifferenceInNumbers(numbers)>1&&limit>0){const max=this.indexOfMax(numbers),gave=this.giveProvinceToSomeone(max);if(!gave)break;numbers=this.countProvinces();limit--}}
 increaseProvince(p,power){for(const t of p)for(const n of this.adjacent(t))if(n.owner!==t.owner&&this.random.nextDouble()<power)n.owner=t.owner}
 hexHasEnemiesNear(t){return this.adjacent(t).some(n=>n.owner!==t.owner)}
 decreaseProvince(p,power){for(const t of p)if(this.hexHasEnemiesNear(t)&&this.random.nextDouble()<power)t.owner=this.getRandomFraction()}
 giveDisadvantageToPlayer(index,power){this.clearGenFlags();for(const t of this.tiles)if(!t.genFlag&&t.owner===index){const p=this.detectProvince(t);this.tagProvince(p);this.decreaseProvince(p,power)}}
 giveAdvantageToPlayer(index,power){this.clearGenFlags();for(const t of this.tiles)if(!t.genFlag&&t.owner===index){let p=this.detectProvince(t);this.increaseProvince(p,power);p=this.detectProvince(t);this.tagProvince(p)}}
 applyBalanceMeasures(){this.giveAdvantageToPlayer(this.count-1,.053);this.giveAdvantageToPlayer(this.count-2,.033);if(this.count>=5){this.giveAdvantageToPlayer(2,.0165)}else{this.giveAdvantageToPlayer(1,.0065);this.giveAdvantageToPlayer(this.count-1,.01)}this.giveDisadvantageToPlayer(0,.048)}
 balanceMap(){this.checkToFixNoPlayerProblem();if(this.count<4)return;this.spawnManySmallProvinces();this.cutProvincesToSmallSizes();this.achieveFairNumberOfProvincesForEveryPlayer();this.applyBalanceMeasures()}
 cleanup(){for(const t of this.tiles){delete t.genFlag;delete t.genPotential}}
}
// yiotro/Antiyoy MapGenerator.java land generation port (non-commercial).
// Geometry adapter follows FieldManager, Hex.updatePos, LevelSizeManager and PointYio.
// A fixed original-style 540x960 viewport keeps seeds independent of browser resizing.
class OriginalLandGenerator {
 constructor(size,count,seed,slay=true){
  this.w=540;this.h=960;this.size=size;this.count=count;this.slay=slay;
  const scale={small:[1,1],medium:[2,1],big:[2,2],huge:[3,3]}[size];
  this.boundWidth=this.w*scale[0];this.boundHeight=this.h*scale[1];
  this.fWidth=85;this.fHeight=55;this.random=new SlayJavaRandom(seed);
  const f=Math.fround;this.hexSize=f(f(.05)*this.w);this.hexStep1=f(Math.sqrt(3)*this.hexSize);
  this.hexStep2=f(Math.sqrt((1.5*this.hexSize)**2+(.5*this.hexStep1)**2));
  this.cos60=f(Math.cos(Math.PI/3));this.sin60=f(Math.sin(Math.PI/3));
  this.fieldPos={x:0,y:f(f(-1.1)*this.h)};this.hexViewSize=f(f(1.04)*this.hexSize);
  this.activeHexes=[];this.islandCenters=[];this.links=[];
  this.nullHex={i:-1,j:-1,active:false,owner:0,genFlag:false,pos:{x:0,y:0}};
  this.field=Array.from({length:this.fWidth},(_,i)=>Array.from({length:this.fHeight},(_,j)=>({i,j,active:false,owner:0,previousOwner:0,genFlag:false,genPotential:0,pos:{x:f(f(f(this.hexStep2*j)*this.sin60)),y:f(f(this.fieldPos.y+f(this.hexStep1*i))+f(f(this.hexStep2*j)*this.cos60))}})));
 }
 adjacent(t,d){const a=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]][d];return this.field[t.i+a[0]]?.[t.j+a[1]]||this.nullHex}
 clearGenFlags(){for(const column of this.field)for(const t of column)t.genFlag=false}
 getRandomFraction(){return this.random.nextInt(this.count)}
 activateHex(t,fraction){if(t.active)return false;t.active=true;t.previousOwner=t.owner;t.owner=this.slay?fraction:-1;this.activeHexes.unshift(t);return true}
 deactivateHex(t){t.active=false;const i=this.activeHexes.indexOf(t);if(i!==-1)this.activeHexes.splice(i,1)}
 deactivateHexes(){for(const column of this.field)for(const t of column)if(t.active)this.deactivateHex(t)}
 numberOfActiveHexesNearby(t){let count=0;for(let d=0;d<6;d++)if(this.adjacent(t,d).active)count++;return count}
 getHexByPos(x,y){
  const f=Math.fround,j=Math.trunc((x-this.fieldPos.x)/f(this.hexStep2*this.sin60)),i=Math.trunc((y-this.fieldPos.y-f(f(this.hexStep2*j)*this.cos60))/this.hexStep1);
  if(i<0||i>=this.fWidth||j<0||j>=this.fHeight)return null;
  const origin=this.field[i][j];let result=origin;x-=this.hexViewSize;y-=this.hexViewSize;
  let min=Math.sqrt((origin.pos.x-x)**2+(origin.pos.y-y)**2);
  for(let d=0;d<6;d++){const n=this.adjacent(origin,d);if(!n.active)continue;const distance=Math.sqrt((n.pos.x-x)**2+(n.pos.y-y)**2);if(distance<min){min=distance;result=n}}
  return result;
 }
 isHexInsideBounds(t){if(t===null)return false;const p=t.pos;return p.x>.1*this.w&&p.x<this.boundWidth-.1*this.w&&p.y>.15*this.h&&p.y<this.boundHeight-.1*this.h}
 getRandomAngle(){return this.random.nextDouble()*2*Math.PI}
 getRandomHexInsideBounds(){
  for(;;){let t;if(this.size==='small'||this.size==='medium')t=this.field[this.random.nextInt(this.fWidth)][this.random.nextInt(this.fHeight)];else{const radius=this.random.nextDouble()*this.random.nextDouble()*.5*this.boundHeight,a=this.getRandomAngle();t=this.getHexByPos(Math.fround(this.boundWidth/2+radius*Math.cos(a)),Math.fround(this.boundHeight/2+radius*Math.sin(a)))}if(this.isHexInsideBounds(t))return t}
 }
 spawnIsland(start,size){
  this.clearGenFlags();start.genPotential=size;const queue=[start];
  while(queue.length){const t=queue.shift();t.genFlag=true;if(this.random.nextInt(size)>t.genPotential)continue;const activated=this.activateHex(t,this.getRandomFraction());if(t.genPotential===0||!activated)continue;for(let d=0;d<6;d++){const n=this.adjacent(t,d);if(!n.genFlag&&n!==this.nullHex&&!queue.includes(n)){n.genPotential=t.genPotential-1;queue.push(n)}}}
 }
 areIslandsAlreadyUnited(a,b){return this.links.some(link=>(link[0]===a||link[1]===a)&&(link[0]===b||link[1]===b))}
 pointDistance(a,b){return Math.sqrt((a.x-b.x)**2+(a.y-b.y)**2)}
 pointAngle(a,b){if(a.x===b.x){if(b.y>a.y)return .5*Math.PI;if(b.y<a.y)return 1.5*Math.PI;return 0}return b.x>=a.x?Math.atan((b.y-a.y)/(b.x-a.x)):Math.PI+Math.atan((b.y-a.y)/(b.x-a.x))}
 getClosestIslandIndex(searcher){const p=this.islandCenters[searcher];let closest=-1,min=this.fWidth*this.fHeight;for(let i=1;i<this.islandCenters.length;i++){if(i===searcher||this.areIslandsAlreadyUnited(p,this.islandCenters[i]))continue;const d=this.pointDistance(p,this.islandCenters[i]);if(d<min){min=d;closest=i}}return closest}
 createRoadBetweenIslands(one,two){if(two===-1)return;const a=this.islandCenters[one],b=this.islandCenters[two];this.links.push([a,b]);const distance=this.pointDistance(a,b),delta=Math.fround(this.hexSize/2),angle=this.pointAngle(a,b),n=Math.trunc(distance/delta);for(let i=0;i<n;i++){const x=a.x+delta*i*Math.cos(angle),y=a.y+delta*i*Math.sin(angle);this.spawnIsland(this.getHexByPos(x,y),2)}}
 uniteIslandsWithRoads(){for(let i=0;i<this.islandCenters.length;i++)this.createRoadBetweenIslands(i,this.getClosestIslandIndex(i))}
 getCenterHex(){return this.getHexByPos(this.boundWidth/2,this.boundHeight/2)}
 centerLand(){const center=this.getCenterHex();let left=center.i,right=center.i,up=center.j,down=center.j;for(const t of this.activeHexes){if(t.i<left)left=t.i;if(t.i>right)right=t.i;if(t.j<down)down=t.j;if(t.j>up)up=t.j}this.relocateMap(center.i-Math.trunc((left+right)/2),center.j-Math.trunc((down+up)/2))}
 relocateMap(deltaX,deltaY){
  this.clearGenFlags();for(const column of this.field)for(const t of column){t.genFlag=t.active;t.previousOwner=t.owner}
  this.activeHexes.length=0;this.deactivateHexes();
  for(let i=0;i<this.fWidth;i++)for(let j=0;j<this.fHeight;j++){const dx=i+deltaX,dy=j+deltaY,t=this.field[i][j];
   // Preserve the upstream condition (deltaY, not destY) for matching traversal.
   if(dx>=0&&dy>=0&&dx<this.fWidth&&deltaY<this.fHeight){if(t.genFlag)this.activateHex(this.field[dx][dy],t.previousOwner)}else this.deactivateHex(t);
  }
 }
 maybeDeactivateIfPossible(t){if(!t.active)return;if(this.random.nextDouble()>.8)return;if(this.numberOfActiveHexesNearby(t)===4)this.deactivateHex(t)}
 cutOffHexesOutsideOfBounds(){for(const column of this.field)for(const t of column)if(t.active&&!this.isHexInsideBounds(t)){this.deactivateHex(t);for(let d=0;d<6;d++)this.maybeDeactivateIfPossible(this.adjacent(t,d))}}
 findActiveHex(){for(const column of this.field)for(const t of column)if(t.active)return t;return null}
 isLinked(){this.clearGenFlags();const start=this.findActiveHex();if(start===null)return false;const queue=[start];while(queue.length){const t=queue.shift();t.genFlag=true;for(let d=0;d<6;d++){const n=this.adjacent(t,d);if(n.active&&!n.genFlag&&!queue.includes(n))queue.push(n)}}for(const column of this.field)for(const t of column)if(t.active&&!t.genFlag)return false;return true}
 numberOfAvailableHexes(){let count=0;for(const column of this.field)for(const t of column)if(this.isHexInsideBounds(t))count++;return count}
 isGood(){return this.isLinked()&&this.activeHexes.length>.25*this.numberOfAvailableHexes()}
 numberOfIslandsByLevelSize(){return {small:2,medium:4,big:20,huge:35}[this.size]}
 createLand(){while(!this.isGood()){this.deactivateHexes();const n=this.numberOfIslandsByLevelSize();for(let i=0;i<n;i++){const t=this.getRandomHexInsideBounds();this.islandCenters.push(t.pos);this.spawnIsland(t,7)}this.uniteIslandsWithRoads();this.centerLand();this.cutOffHexesOutsideOfBounds()}}
 removeSingleHoles(){for(const column of this.field)for(const t of column)if(!t.active&&this.isHexInsideBounds(t)&&this.numberOfActiveHexesNearby(t)===6)this.activateHex(t,this.getRandomFraction())}
 exportTiles(){return this.activeHexes.map(t=>{const q=t.i-42,r=t.j-27;return {q,r,id:q+','+r,owner:t.owner,obj:null,unit:0,ready:false}})}
}
function makeWorld(opt){
 cancelObserverTimer();
 rngState=hash(opt.seed);S={...opt,round:1,turn:0,tiles:[],finished:false,palette:makePalette()};observerState();board=new Map();provinces=[];history=[];over=false;selected=null;unit=null;tool=null;
 const land=new OriginalLandGenerator(opt.size,opt.count,hash(opt.seed),opt.rules==='slay');
 land.createLand();
 if(opt.rules==='slay')land.removeSingleHoles();
 S.tiles=land.exportTiles();S.bounds=[land.boundWidth,land.boundHeight];
 S.landVersion='upstream-land-v1';S.referenceViewport=[land.w,land.h];setBoard();
 let slayColoring=null;
 if(opt.rules==='slay'){
  // Keep the same Random stream and active-hex order from land creation.
  slayColoring=new SlayMapColoring(S.tiles,opt.count,land.random);
 }else{
 let starts=[];let qty=Math.max(1,Math.floor(S.tiles.length/(opt.count*32)));
 for(let round=0;round<qty;round++)for(let owner=0;owner<opt.count;owner++){
  let candidates=S.tiles.filter(t=>t.owner<0&&neighbors(t).filter(n=>n.owner<0).length>=3);if(!candidates.length)continue;
  let seed=starts.length?candidates.sort((a,b)=>Math.min(...starts.map(s=>distance(b,s)))-Math.min(...starts.map(s=>distance(a,s))))[0]:pick(candidates);starts.push(seed);seed.owner=owner;
  let ns=neighbors(seed).filter(n=>n.owner<0);for(const n of ns.slice(0,3))n.owner=owner;
 }
 }
 for(const t of S.tiles)if((slayColoring?slayColoring.random.nextDouble():rnd())<opt.trees)t.obj=neighbors(t).length<6?'palm':'pine';
 if(slayColoring){slayColoring.balanceMap();slayColoring.cleanup();S.coloringVersion='upstream-slay-v1'}
 rebuild(true,land.random);for(const p of provinces)p.money=10;balanceInitialTreasuries();editing=false;fitMap();updateUI();draw();autosave();
}
function visible(){if(!S?.fog||editing||S.turn>=S.humans)return null;let v=new Set();for(const t of S.tiles)if(t.owner===S.turn){v.add(t.id);for(const n of neighbors(t))v.add(n.id)}return v}
function hexPath(x,y,r){ctx.beginPath();for(let i=0;i<6;i++){let a=(i*60-(S?.landVersion==='upstream-land-v1'?0:30))*Math.PI/180;let px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(!i)ctx.moveTo(px,py);else ctx.lineTo(px,py)}ctx.closePath()}
const unitMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
function unitBounce(t,time){
 if(!S||!t.unit||!t.ready||t.owner!==S.turn||S.turn>=S.humans||busy||editing||over||unitMotion?.matches)return 0;
 const phase=((time/1150+t.q*.17+t.r*.11)%1+1)%1;
 return Math.min(5,cam.z*.14)*Math.max(0,Math.sin(phase*Math.PI*2))**2;
}
function startUnitAnimation(){
 if(typeof requestAnimationFrame!=='function')return;let last=-Infinity;
 function frame(time){
  if(!document.hidden&&!unitMotion?.matches&&S&&!busy&&!editing&&!over&&!document.querySelector('dialog[open]')&&time-last>=1000/24&&(isObserver()?!!selected:S.turn<S.humans&&(selected?.owner===S.turn||S.tiles.some(t=>t.owner===S.turn&&t.unit&&t.ready)))){draw(time,false);last=time}
  requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);unitMotion?.addEventListener?.('change',()=>draw());
}
function actionPreview(){
 const active=!!(!busy&&!editing&&!over&&(unit?.ready||tool&&selected));const zone=new Set();
 if(active&&unit){for(const id of moveZone(unit))zone.add(id)}
 else if(active&&tool&&selected&&selected.money>=price(selected,tool)){for(const t of S.tiles)if(buyAllowed(selected,t,tool))zone.add(t.id)}
 return{active,zone,blocked:t=>active&&t!==unit&&!zone.has(t.id)};
}
function provinceBoundary(p){
 const original=S?.landVersion==='upstream-land-v1',order=original?[4,3,2,1,0,5]:[0,5,4,3,2,1],offset=original?0:30,ids=new Set(p.cells.map(t=>t.id)),edges=[];
 for(const t of p.cells){const center=position(t);for(let edge=0;edge<6;edge++){
  const[q,r]=DIRS[order[edge]];if(ids.has(key(t.q+q,t.r+r)))continue;
  const a=(edge*60-offset)*Math.PI/180,b=((edge+1)*60-offset)*Math.PI/180;
  edges.push([center.x+Math.cos(a),center.y+Math.sin(a),center.x+Math.cos(b),center.y+Math.sin(b)]);
 }}return edges;
}
function drawProvinceBoundary(time){
 if(!selected||editing||busy||(!isObserver()&&selected.owner!==S.turn))return;
 const pulse=unitMotion?.matches ? .75 : .72+.20*Math.sin(time*.0032);
 ctx.save();ctx.beginPath();for(const[x1,y1,x2,y2]of provinceBoundary(selected)){ctx.moveTo(cam.x+x1*cam.z,cam.y+y1*cam.z);ctx.lineTo(cam.x+x2*cam.z,cam.y+y2*cam.z)}
 ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=2.1;ctx.strokeStyle='rgba(255,255,255,'+pulse+')';ctx.shadowColor='rgba(255,255,255,0.65)';ctx.shadowBlur=5;ctx.stroke();ctx.restore();ctx.shadowBlur=0;
}
function drawGrass(t,x,y,radius){
 if(radius<9)return;let state=(Math.imul(t.q+131,73856093)^Math.imul(t.r+97,19349663))>>>0;
 const next=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 const leaf=Math.min(2.5,radius*.065);ctx.beginPath();
 for(let i=0;i<3;i++){const a=next()*Math.PI*2,d=(.18+next()*.40)*radius,gx=x+Math.cos(a)*d,gy=y+Math.sin(a)*d;ctx.moveTo(gx-leaf*.65,gy);ctx.lineTo(gx,gy-leaf);ctx.lineTo(gx+leaf*.65,gy)}
 ctx.strokeStyle='rgba(25,49,35,0.10)';ctx.lineWidth=.7;ctx.stroke();
}
function draw(time=typeof performance!=='undefined'?performance.now():0,refreshWater=true){ctx.setTransform(devicePixelRatio||1,0,0,devicePixelRatio||1,0,0);ctx.clearRect(0,0,W,H);if(refreshWater)waterEffect?.render();if(!S)return;
 let vis=visible(),preview=actionPreview(),zone=preview.zone;
 for(const t of S.tiles){let p=position(t),x=cam.x+p.x*cam.z,y=cam.y+p.y*cam.z;if(x< -cam.z*2||y< -cam.z*2||x>W+cam.z*2||y>H+cam.z*2)continue;
  let known=!vis||vis.has(t.id);hexPath(x,y+2,cam.z);ctx.fillStyle='#597d763d';ctx.fill();hexPath(x,y,cam.z);ctx.fillStyle=known?(t.owner<0?'#bfc1ad':playerColor(t.owner)):'#78958b';ctx.fill();if(known){drawGrass(t,x,y,cam.z);hexPath(x,y,cam.z)}ctx.strokeStyle='#18232bb0';ctx.lineWidth=1.6;ctx.stroke();
  if(selected&&byTile.get(t.id)===selected&&known){ctx.fillStyle='#ffffff17';ctx.fill()}
  if(zone.has(t.id)&&known){ctx.fillStyle='#ffffff10';ctx.fill();ctx.strokeStyle='#f3f6fc';ctx.lineWidth=1.8;ctx.stroke()}
  if(!known)continue;
  const obj=t.unit?'man'+(t.unit-1):t.obj==='farm'?'farm'+(Math.abs(t.q+t.r)%3+1):t.obj;
  if(obj&&sprites[obj]?.complete&&sprites[obj].naturalWidth){let size=cam.z*(t.unit?1.6:1.48),lift=unitBounce(t,time);ctx.globalAlpha=1;ctx.drawImage(sprites[obj],x-size/2,y-size*.6-lift,size,size)}
  if(t.unit&&t.ready&&t.owner===S.turn){ctx.beginPath();ctx.arc(x+cam.z*.48,y+cam.z*.45,Math.max(2,cam.z*.1),0,Math.PI*2);ctx.fillStyle='#f7edb1';ctx.fill();ctx.strokeStyle='#597c4a';ctx.lineWidth=1;ctx.stroke()}
  if(preview.blocked(t)){hexPath(x,y,cam.z);ctx.fillStyle='rgba(15,20,29,0.58)';ctx.fill()}
  if(unit===t){hexPath(x,y,cam.z*.95);ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.stroke()}
 }
 drawProvinceBoundary(time);
 if(editing&&hover){let p=position(hover);hexPath(cam.x+p.x*cam.z,cam.y+p.y*cam.z,cam.z);ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke()}
}
function fitMap(){if(!S)return;const top=isObserver()?230:100;let ps=S.tiles.map(position);let xs=ps.map(p=>p.x),ys=ps.map(p=>p.y);let minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);cam.z=Math.max(5,Math.min(42,(W-110)/(maxX-minX+3),(H-top-140)/(maxY-minY+3)));cam.x=W/2-(minX+maxX)/2*cam.z;cam.y=(top+H-110)/2-(minY+maxY)/2*cam.z;draw()}
function resize(){W=innerWidth;H=innerHeight;let d=devicePixelRatio||1;canvas.width=W*d;canvas.height=H*d;waterEffect?.resize();draw()}
function updateUI(){if(!S){$('bottom').style.display='none';return}$('bottom').style.display=editing||isObserver()||online&&(!canAct()&&!online.sending)?'none':'flex';$('editorbar').style.display=editing?'block':'none';const statusOwner=isObserver()&&selected?selected.owner:S.turn;$('turnLabel').innerHTML='<span class="dot" style="background:'+playerColor(statusOwner)+'"></span>'+playerName(statusOwner)+(isObserver()&&selected?' · провинция':' · ход '+S.round);
 if(selected){const profit=net(selected);$('economy').innerHTML='<img class="coin" src="'+ASSETS.coin+'" alt="Монеты"><span class="treasury">'+selected.money+'</span><span class="income '+(profit>=0?'positive':'negative')+'">'+(profit>=0?'+':'')+profit+'</span>'}else{$('economy').textContent=isObserver()?'Наблюдение за ИИ':'Выберите провинцию'}
 for(let i=0;i<$('paintOwner').children.length;i++)$('paintOwner').children[i].textContent=playerName(i);
 for(const b of $('shop').children){let type=b.dataset.type;let p=selected;let label=type==='farm'&&p?farmPrice(p):ITEMS.find(a=>a[0]===type)[2];b.lastChild.textContent=label;b.classList.toggle('active',tool===type);b.disabled=busy||over||isObserver()||!p||p.owner!==S.turn||p.money<price(p,type)||(['farm','strong_tower'].includes(type)&&S.rules==='slay')}
 $('end').disabled=busy||over||editing||isObserver();$('undo').disabled=busy||!history.length||editing||isObserver();$('resume').disabled=false;
 if(online)showMatchStatus(); updateObserverUI();scheduleObserver();
}
function clickTile(c){if(online&&!canAct())return;if(!S||busy||over&&!editing)return;if(editing){paint(c);return}if(isObserver()){const t=tile(c.q,c.r);selected=t?byTile.get(t.id)||null:null;unit=null;tool=null;updateUI();draw();return}let t=tile(c.q,c.r);if(!t){unit=null;tool=null;updateUI();draw();return}if(tool&&selected){if(build(selected,t,tool)){commit();return}toast('Недостаточно денег или здесь нельзя строить');return}if(unit&&t!==unit&&move(unit,t)){commit();return}if(t.owner===S.turn){selected=byTile.get(t.id)||null;tool=null;unit=t.unit&&t.ready?t:null;if(!selected)toast('Для провинции нужны хотя бы две связанные клетки');else if(t.unit&&!t.ready)toast('Этот боец уже действовал')}else{selected=null;unit=null;tool=null;toast('Защита клетки: '+defense(t))}updateUI();draw()}
function paint(c){if(Math.abs(c.q)>65||Math.abs(c.r)>65)return;let t=tile(c.q,c.r),brush=$('brush').value,owner=+$('paintOwner').value;if(brush==='water'){if(t){S.tiles=S.tiles.filter(x=>x!==t);board.delete(t.id)}}else{if(!t){t={q:c.q,r:c.r,id:key(c.q,c.r),owner:-1,obj:null,unit:0,ready:false};S.tiles.push(t);board.set(t.id,t)}if(brush==='owner'||brush==='house'){t.owner=owner;t.obj=brush==='house'?'house':null;t.unit=0}else if(brush==='pine'||brush==='palm')t.obj=brush;else if(brush==='clear'){t.obj=null;t.unit=0}}
 waterEffect?.invalidateShore();draw()}
function showResult(winner){$('resultTitle').textContent=winner===-1?'Ваши провинции потеряны':winner===undefined?'Ничья':playerName(winner)+' победили!';$('playerslist').replaceChildren();for(let i=0;i<S.count;i++){let d=document.createElement('div');d.className='stats-line';d.textContent=playerName(i)+' — '+S.tiles.filter(t=>t.owner===i).length+' клеток';$('playerslist').append(d)}if(!$('result').open)$('result').showModal()}
function readOptions(){return{size:$('size').value,count:+$('count').value,humans:+$('humans').value,difficulty:+$('difficulty').value,rules:$('rules').value,trees:+$('trees').value,fog:$('fog').checked,seed:$('seed').value||Date.now().toString(36)}}
for(let i=2;i<=10;i++)$('count').add(new Option(i,i));$('count').value=4;
function humanOptions(){let old=$('humans').value===''?1:Number($('humans').value);$('humans').replaceChildren();for(let i=0;i<=+$('count').value;i++)$('humans').add(new Option(i===0?'0 — ИИ против ИИ':i===1?'1 — против ИИ':i,i));$('humans').value=Math.min(old,+$('count').value)}humanOptions();$('count').onchange=humanOptions;
for(let i=0;i<10;i++)$('paintOwner').add(new Option(playerName(i),i));
for(const[type,im,cost]of ITEMS){let b=document.createElement('button');b.dataset.type=type;b.title=type.startsWith('unit')?'Боец '+type.slice(4):type==='farm'?'Ферма':type==='tower'?'Башня':'Усиленная башня';let img=document.createElement('img');img.src=ASSETS[im];img.alt=b.title;let span=document.createElement('span');span.textContent=cost;b.append(img,span);b.onclick=()=>{if(!selected)return;tool=tool===type?null:type;unit=null;updateUI();draw()};$('shop').append(b)}
$('newGame').onclick=()=>{if(S&&!confirm('Начать новую партию? Текущую можно предварительно экспортировать.'))return;makeWorld(readOptions());$('menu').close();toast(isObserver()?'Режим наблюдения: скорость и пауза сверху':'Выберите свою провинцию и купите бойца')};
$('menuBtn').onclick=()=>{if(busy)return;$('menu').showModal()};$('resume').onclick=()=>{if(S){$('menu').close();return}try{let saved=localStorage.getItem('slopiyoy.solo.v1');if(!saved){toast('Нет сохранённой партии');return}restore(saved);fitMap();$('menu').close()}catch(e){toast('Не удалось загрузить сохранение: '+e.message)}};
$('end').onclick=endTurn;$('undo').onclick=()=>{if(history.length&&!busy&&(!online||canAct())){if(online)online.draft.pop();restore(history.pop());autosave();toast('Действие отменено')}};
$('fit').onclick=fitMap;function zoom(f,x=W/2,y=H/2){let z=cam.z;cam.z=Math.max(5,Math.min(100,z*f));cam.x=x-(x-cam.x)*cam.z/z;cam.y=y-(y-cam.y)*cam.z/z;draw()}
$('zoomIn').onclick=()=>zoom(1.25);$('zoomOut').onclick=()=>zoom(.8);
$('helpBtn').onclick=()=>$('help').showModal();$('closeHelp').onclick=()=>$('help').close();$('handoffGo').onclick=()=>$('handoff').close();$('resultClose').onclick=()=>$('result').close();$('resultNew').onclick=()=>{$('result').close();if(online)return online.exit();$('menu').showModal()};
$('editor').onclick=()=>{cancelObserverTimer();if(!S)makeWorld(readOptions());editing=true;over=false;selected=null;unit=null;tool=null;$('menu').close();updateUI();draw();toast('Выберите кисть и рисуйте на карте')};
$('playEdited').onclick=()=>{if(S.tiles.length<4){toast('Добавьте больше земли');return}let invalid=S.tiles.some(t=>t.owner>=S.count);if(invalid){toast('Увеличьте число игроков или уберите лишние цвета');return}provinces=[];rebuild(true);if(alive().length<2){toast('Нужны провинции хотя бы двух игроков');return}editing=false;over=false;S.finished=false;S.turn=alive().find(i=>i<S.humans)??alive()[0];S.round=1;if(isObserver())S.observer={paused:false,speedIndex:2,phase:'ready'};history=[];updateUI();draw();autosave()};
$('saveFile').onclick=()=>{if(!S)return toast('Сначала начните игру');const blob=new Blob([snapshot()],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='slopiyoy-'+S.seed+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
$('loadFile').onclick=()=>$('file').click();$('file').onchange=async e=>{let f=e.target.files[0];if(!f)return;if(f.size>8e6)return toast('Слишком большой файл');try{let raw=await f.text();validate(JSON.parse(raw));restore(raw);editing=false;history=[];fitMap();$('menu').close();updateUI();autosave();toast('Партия загружена')}catch(err){toast('Ошибка импорта: '+err.message)}e.target.value=''};
let pointers=new Map(),down=null,drag=false,pinch=null;
canvas.onpointerdown=e=>{pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);if(pointers.size===1){down={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY};drag=false;if(editing)paint(coord(e.clientX,e.clientY))}else{drag=true;const[a,b]=[...pointers.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y)}};
canvas.onpointermove=e=>{hover=coord(e.clientX,e.clientY);if(!pointers.has(e.pointerId)){if(editing)draw();return}let old=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){let[a,b]=[...pointers.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)zoom(d/pinch,(a.x+b.x)/2,(a.y+b.y)/2);pinch=d;drag=true;return}if(!down)return;if(Math.hypot(e.clientX-down.x,e.clientY-down.y)>5)drag=true;if(editing){paint(hover)}else if(drag){cam.x+=e.clientX-old.x;cam.y+=e.clientY-old.y;draw()}};
canvas.onpointerup=e=>{pointers.delete(e.pointerId);if(!pointers.size){if(down&&!drag&&!editing)clickTile(coord(e.clientX,e.clientY));down=null;pinch=null}};canvas.onpointercancel=()=>{pointers.clear();down=null;pinch=null};canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001),e.clientX,e.clientY)};canvas.addEventListener('wheel',()=>{},{passive:false});
window.onresize=resize;window.onkeydown=e=>{if(['INPUT','SELECT'].includes(document.activeElement.tagName))return;if(e.key==='Escape'){tool=null;unit=null;updateUI();draw()}if(e.key.toLowerCase()==='z'&&!document.querySelector('dialog[open]'))$('undo').click();if(e.code==='Space'&&!document.querySelector('dialog[open]')){e.preventDefault();if(isObserver())toggleObserverPause();else $('end').click()}};
// A separate WebGL surface animates only the water; the map stays event-rendered.
// A world-space shore-distance texture keeps the effect attached to the coast.
function createWaterEffect(){
 const surface=$('water');let gl=null,program=null,locations=null,last=-Infinity,ratio=1,shoreTexture=null,shoreDirty=true;
 let shoreBounds=[0,0,1,1],shoreWaves=[];const motion=window.matchMedia?.('(prefers-reduced-motion: reduce)');
 try{
  gl=surface.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});if(!gl)throw Error('WebGL unavailable');
  const compile=(type,source)=>{const shader=gl.createShader(type);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error('Water shader compile failed');return shader};
  const vertex=compile(gl.VERTEX_SHADER,'attribute vec2 a_position;void main(){gl_Position=vec4(a_position,0.0,1.0);}');
  const fragment=compile(gl.FRAGMENT_SHADER,`
   precision mediump float;
   uniform vec2 u_resolution;uniform vec3 u_camera;uniform float u_ratio;uniform float u_time;
   uniform sampler2D u_shore;uniform vec4 u_shoreBounds;uniform vec4 u_waves[10];
   void main(){
    vec2 screen=gl_FragCoord.xy/u_ratio;
    vec2 p=(screen-vec2(u_camera.x,u_resolution.y/u_ratio-u_camera.y))/max(u_camera.z,1.0);
    vec2 uv=(p-u_shoreBounds.xy)/u_shoreBounds.zw;
    float inside=step(0.0,uv.x)*step(0.0,uv.y)*step(uv.x,1.0)*step(uv.y,1.0);
    float shore=mix(4.0,texture2D(u_shore,clamp(uv,0.0,1.0)).r*4.0,inside);
    float t=u_time*0.14;
    float broad=sin(p.x*0.28+p.y*0.15+t)*sin(p.y*0.24-t*0.7);
    float ripple=sin(p.x*0.92+p.y*0.37+sin(p.y*0.21-t)*0.65+t*0.8);
    vec3 color=vec3(0.267,0.443,0.510)+vec3(0.009,0.013,0.015)*broad;
    color+=vec3(smoothstep(0.80,1.0,ripple)*0.006);
    // Broad, low-contrast shallows; no animated bright rim around the land.
    color+=vec3(0.030,0.047,0.048)*exp(-shore*1.25);
    // Independent, softly bounded shore patches; no global perimeter-wide phase.
    float crest=0.0;float foam=0.0;
    for(int i=0;i<10;i++){
     vec4 wave=u_waves[i];float phase=clamp(wave.z,0.0,1.0);
     float patch=(1.0-smoothstep(wave.w*0.38,wave.w,distance(p,wave.xy)))*step(0.0,wave.z);
     float arrival=smoothstep(0.04,0.18,phase)*(1.0-smoothstep(0.88,1.0,phase));
     float crestDistance=1.9*(1.0-smoothstep(0.08,0.79,phase));
     crest=max(crest,exp(-pow((shore-crestDistance)/0.14,2.0))*arrival*patch);
     float localFoam=exp(-shore*5.0)*smoothstep(0.62,0.80,phase)*(1.0-smoothstep(0.88,1.0,phase));
     foam=max(foam,localFoam*patch);
    }
    float broken=0.62+0.20*sin(p.x*5.4+p.y*4.1+sin(p.y*3.3));
    color+=vec3(0.013,0.018,0.020)*crest+vec3(0.069,0.073,0.071)*foam*broken;
    gl_FragColor=vec4(color,1.0);
   }
  `);
  program=gl.createProgram();gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Water shader link failed');
  gl.useProgram(program);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const attribute=gl.getAttribLocation(program,'a_position');gl.enableVertexAttribArray(attribute);gl.vertexAttribPointer(attribute,2,gl.FLOAT,false,0,0);
  locations=Object.fromEntries(['resolution','camera','ratio','time','shore','shoreBounds'].map(n=>[n,gl.getUniformLocation(program,'u_'+n)]));
  locations.waves=gl.getUniformLocation(program,'u_waves[0]');
  gl.deleteShader(vertex);gl.deleteShader(fragment);shoreTexture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shoreTexture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,1,1,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,new Uint8Array([255]));
 }catch(error){gl=null;surface.style.background='#447182'}
 function render(time=typeof performance!=='undefined'?performance.now():0){
  if(!gl||gl.isContextLost?.())return;
  if(shoreDirty){const field=makeShoreDistanceField();shoreBounds=field.bounds;shoreWaves=makeShoreWavePatches();gl.bindTexture(gl.TEXTURE_2D,shoreTexture);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,field.width,field.height,0,gl.LUMINANCE,gl.UNSIGNED_BYTE,field.data);shoreDirty=false}
  gl.useProgram(program);gl.uniform2f(locations.resolution,surface.width,surface.height);gl.uniform3f(locations.camera,cam.x,cam.y,cam.z);gl.uniform1f(locations.ratio,ratio);gl.uniform1f(locations.time,motion?.matches?0:time/1000);
  gl.uniform4fv(locations.waves,sampleShoreWaves(shoreWaves,motion?.matches?0:time/1000));gl.uniform1i(locations.shore,0);gl.uniform4f(locations.shoreBounds,...shoreBounds);gl.drawArrays(gl.TRIANGLES,0,3);
 }
 function resize(){ratio=Math.min(devicePixelRatio||1,1.25);surface.width=Math.round(W*ratio);surface.height=Math.round(H*ratio);if(gl)gl.viewport(0,0,surface.width,surface.height);render()}
 function frame(time){if(!document.hidden&&!motion?.matches&&time-last>=1000/24){render(time);last=time}requestAnimationFrame(frame)}
 if(gl&&typeof requestAnimationFrame==='function')requestAnimationFrame(frame);motion?.addEventListener?.('change',()=>render());
 surface.addEventListener('webglcontextlost',e=>{e.preventDefault();surface.style.background='#447182'});
 return{render,resize,invalidateShore(){shoreDirty=true}};
}
function makeShoreWavePatches(){
 if(!S)return[];const groups=new Map();
 for(const t of S.tiles){if(neighbors(t).length===6)continue;const p=position(t),x=p.x,y=-p.y,id=Math.floor(x/8)+','+Math.floor(y/8);let g=groups.get(id);if(!g){g={x:0,y:0,n:0,id};groups.set(id,g)}g.x+=x;g.y+=y;g.n++}
 return [...groups.values()].map(g=>{const n=hash(String(S.seed||'')+':shore:'+g.id),period=26+(n%1900)/100;return{x:g.x/g.n,y:g.y/g.n,radius:5.2+(n%140)/100,period,offset:((n>>>8)%10000)/10000*period}});
}
function sampleShoreWaves(patches,seconds){
 const out=new Float32Array(40);for(let i=0;i<10;i++){out[i*4+2]=-1;out[i*4+3]=1}
 const active=[];for(const p of patches){const cycle=((seconds+p.offset)/p.period)%1,phase=(cycle-.82)/.18;if(phase>=0)active.push({...p,phase,weight:Math.sin(phase*Math.PI)})}
 active.sort((a,b)=>b.weight-a.weight);for(let i=0;i<Math.min(10,active.length);i++){const p=active[i];out.set([p.x,p.y,p.phase,p.radius],i*4)}return out;
}
function makeShoreDistanceField(){
 if(!S?.tiles.length)return{bounds:[0,0,1,1],width:1,height:1,data:new Uint8Array([255])};
 const points=S.tiles.map(t=>{const p=position(t);return{x:p.x,y:-p.y}});
 const minX=Math.min(...points.map(p=>p.x))-6,minY=Math.min(...points.map(p=>p.y))-6;
 const spanX=Math.max(...points.map(p=>p.x))+6-minX,spanY=Math.max(...points.map(p=>p.y))+6-minY;
 const width=Math.max(32,Math.round(512*spanX/Math.max(spanX,spanY))),height=Math.max(32,Math.round(512*spanY/Math.max(spanX,spanY)));
 const dx=spanX/width,dy=spanY/height,diag=Math.sqrt(dx*dx+dy*dy),distance=new Float32Array(width*height);distance.fill(1e6);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const wx=minX+(x+.5)*dx,wy=minY+(y+.5)*dy;let r,q;
  if(S.landVersion==='upstream-land-v1'){r=wx/1.5;q=wy/Math.sqrt(3)-r/2}else{r=-wy/1.5;q=wx/Math.sqrt(3)-r/2}
  let a=Math.round(q),b=Math.round(r),c=Math.round(-q-r),da=Math.abs(a-q),db=Math.abs(b-r),dc=Math.abs(c+q+r);if(da>db&&da>dc)a=-b-c;else if(db>dc)b=-a-c;
  if(board.has(key(a,b)))distance[y*width+x]=0;
 }
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){const i=y*width+x;let d=distance[i];if(x)d=Math.min(d,distance[i-1]+dx);if(y)d=Math.min(d,distance[i-width]+dy);if(x&&y)d=Math.min(d,distance[i-width-1]+diag);if(y&&x+1<width)d=Math.min(d,distance[i-width+1]+diag);distance[i]=d}
 for(let y=height-1;y>=0;y--)for(let x=width-1;x>=0;x--){const i=y*width+x;let d=distance[i];if(x+1<width)d=Math.min(d,distance[i+1]+dx);if(y+1<height)d=Math.min(d,distance[i+width]+dy);if(x+1<width&&y+1<height)d=Math.min(d,distance[i+width+1]+diag);if(x&&y+1<height)d=Math.min(d,distance[i+width-1]+diag);distance[i]=d}
 const data=Uint8Array.from(distance,d=>Math.round(Math.min(1,d/4)*255));
 return{bounds:[minX,minY,spanX,spanY],width,height,data};
}
const MUSIC_EPOCH_MS=Date.UTC(2026,0,1);
function utcPlaylistPosition(tracks,utcMs=Date.now()){
 const total=tracks.reduce((n,t)=>n+t.durationMs,0);if(!total)return null;
 let offset=((utcMs-MUSIC_EPOCH_MS)%total+total)%total;
 for(let i=0;i<tracks.length;i++){if(offset<tracks[i].durationMs)return{index:i,offsetMs:offset,remainingMs:tracks[i].durationMs-offset,totalMs:total};offset-=tracks[i].durationMs}
 return null;
}
function soundPlan(kind,event){
 if(online?.applying||!S||busy||editing||event.owner!==S.turn||event.owner>=S.humans)return[];
 if(kind==='build'&&!event.type.startsWith('unit'))return[{group:'build',afterRoger:false}];
 const hostile=event.previousOwner!==event.owner&&(event.defender>0||['house','tower','strong_tower','farm'].includes(event.previousObject));
 const group=kind==='build'?'spawn':hostile?'attack':'move';
 const plan=[{group,afterRoger:true}];
 if(hostile&&event.defender>0)plan.push({group:event.defender===4?'tankHit':'hitFlesh',delay:.09,gain:.65,afterRoger:false});
 return plan;
}
function createSoundSystem(){
 const silent={action(){},unlock(){},sync(){}};if(typeof Audio==='undefined')return silent;
 const bank=AUDIO_BANK;
 const clamp=x=>Math.min(1,Math.max(0,Number(x)||0));
 const settings={musicVolume:.25,sfxVolume:.55,musicMuted:false,sfxMuted:false};
 try{const saved=JSON.parse(localStorage.getItem('slopiyoy.audio.v1')||'null');if(saved){for(const k of ['musicVolume','sfxVolume'])if(Number.isFinite(saved[k]))settings[k]=clamp(saved[k]);for(const k of ['musicMuted','sfxMuted'])if(typeof saved[k]==='boolean')settings[k]=saved[k]}}catch(error){}
 const music=new Audio(),loop=new Audio();music.preload='none';loop.preload='none';music.playsInline=loop.playsInline=true;loop.loop=true;
 let enabled=false,current=-1,musicURL=null,loopURL=null,boundaryTimer=null,context=null,musicGain=null,sfxGain=null,graphReady=false;
 const buffers=new Map(),voices=new Set(),fallbackVoices=new Set(),shortURLs=new Map();
 function url(record){return record.src}
 function save(){try{localStorage.setItem('slopiyoy.audio.v1',JSON.stringify(settings))}catch(error){}}
 function syncUI(){
  for(const type of ['music','sfx']){
   $(type+'Volume').value=Math.round(settings[type+'Volume']*100);$(type+'Percent').textContent=Math.round(settings[type+'Volume']*100)+'%';
   const button=$(type+'Mute'),muted=settings[type+'Muted'];button.textContent=muted?'Вкл.':'Выкл.';button.setAttribute('aria-pressed',String(muted));button.title=(muted?'Включить ':'Выключить ')+(type==='music'?'музыку':'SFX');
  }
  $('musicNow').textContent=current>=0?bank.music[current].title:'Музыка';
  const blocked=!enabled||music.paused||loop.paused;$('audioUnlock').hidden=!blocked;
  $('audioNotice').textContent=blocked?'Нажмите «Включить звук» или коснитесь игры.':'';
 }
 function applyVolumes(){
  const mv=settings.musicMuted?0:settings.musicVolume,sv=settings.sfxMuted?0:settings.sfxVolume;
  if(graphReady){music.volume=loop.volume=1;music.muted=loop.muted=false;musicGain.gain.value=mv;sfxGain.gain.value=sv}
  else{music.volume=mv;loop.volume=sv*.35;music.muted=settings.musicMuted;loop.muted=settings.sfxMuted}
  for(const a of fallbackVoices)a.volume=sv*(a._mixGain??1);
  syncUI();
 }
 function ensureGraph(){
  if(graphReady)return;const Constructor=window.AudioContext||window.webkitAudioContext;if(!Constructor)return;
  try{context=context||new Constructor();musicGain=context.createGain();sfxGain=context.createGain();musicGain.connect(context.destination);sfxGain.connect(context.destination);
   const musicSource=context.createMediaElementSource(music),loopSource=context.createMediaElementSource(loop),loopMix=context.createGain();loopMix.gain.value=.35;musicSource.connect(musicGain);loopSource.connect(loopMix);loopMix.connect(sfxGain);graphReady=true;
  }catch(error){context=null;graphReady=false}
 }
 function safePlay(a){try{const p=a.play();if(p?.catch)p.catch(()=>syncUI())}catch(error){syncUI()}}
 function selectTrack(index){
  if(current===index)return;current=index;musicURL=url(bank.music[index]);music.src=musicURL;music.load();syncUI();
 }
 function sync(force=false){
  const target=utcPlaylistPosition(bank.music);if(!target)return;selectTrack(target.index);
  if(enabled){
   if(music.readyState>=1&&Number.isFinite(music.duration)&&music.duration>0){const at=Math.min(Math.max(0,music.duration-.02),target.offsetMs/1000);if(force||Math.abs(music.currentTime-at)>.25){try{music.currentTime=at}catch(error){}}}
   if(music.paused)safePlay(music);
  }
  if(boundaryTimer!==null)clearTimeout(boundaryTimer);boundaryTimer=setTimeout(()=>sync(true),Math.max(60,target.remainingMs+12));
 }
 function decoded(record){
  if(!buffers.has(record.name))buffers.set(record.name,fetch(record.src,{credentials:'omit',redirect:'error'}).then(response=>{if(!response.ok)throw Error('audio');return response.arrayBuffer()}).then(data=>context.decodeAudioData(data)).catch(error=>{buffers.delete(record.name);throw error}))
  return buffers.get(record.name);
 }
 function pickRecord(group){const list=bank.sfx[group]||[];return list.length?list[Math.floor(Math.random()*list.length)]:null}
 function playClip(group,{delay=0,gain=1,afterRoger=false}={}){
  if(!enabled||settings.sfxMuted||settings.sfxVolume===0)return;const record=pickRecord(group);if(!record)return;
  const confirm=()=>{if(afterRoger)playClip('roger',{gain:.9})};
  if(context&&graphReady){
   decoded(record).then(buffer=>{if(settings.sfxMuted||settings.sfxVolume===0)return;const source=context.createBufferSource(),mix=context.createGain();source.buffer=buffer;mix.gain.value=gain;source.connect(mix);mix.connect(sfxGain);voices.add(source);
    source.onended=()=>{voices.delete(source);source.disconnect();mix.disconnect();confirm()};
    const start=()=>{if(settings.sfxMuted){voices.delete(source);return}source.start(context.currentTime+delay)};
    if(context.state==='suspended')context.resume().then(start).catch(()=>{});else start();
   }).catch(()=>{});return;
  }
  let shortURL=shortURLs.get(record.name);if(!shortURL){shortURL=url(record);shortURLs.set(record.name,shortURL)}
  const a=new Audio(shortURL);a._mixGain=gain;a.volume=settings.sfxVolume*gain;fallbackVoices.add(a);
  a.addEventListener('ended',()=>{fallbackVoices.delete(a);confirm()},{once:true});a.addEventListener('error',()=>fallbackVoices.delete(a),{once:true});
  const start=()=>{if(!settings.sfxMuted)safePlay(a);else fallbackVoices.delete(a)};if(delay)setTimeout(start,delay*1000);else start();
 }
 function action(kind,event){for(const effect of soundPlan(kind,event))playClip(effect.group,effect)}
 function unlock(){
  enabled=true;ensureGraph();applyVolumes();if(context?.state==='suspended')context.resume().catch(()=>{});
  sync(true);safePlay(music);safePlay(loop);syncUI();
 }
 if(bank.loop){loopURL=url(bank.loop);loop.src=loopURL;loop.load()}
 music.addEventListener('loadedmetadata',()=>{if(enabled)sync(true)});music.addEventListener('ended',()=>setTimeout(()=>sync(true),100));music.addEventListener('playing',syncUI);loop.addEventListener('playing',syncUI);
 music.addEventListener('error',()=>{$('audioNotice').textContent='Не удалось воспроизвести музыкальный трек.'});
 for(const type of ['music','sfx']){
  $(type+'Volume').addEventListener('input',()=>{settings[type+'Volume']=clamp($(type+'Volume').value/100);applyVolumes();save()});
  $(type+'Mute').addEventListener('click',()=>{settings[type+'Muted']=!settings[type+'Muted'];applyVolumes();save()});
 }
 $('audioBtn').onclick=()=>{$('audioDialog').showModal();syncUI()};$('closeAudio').onclick=()=>$('audioDialog').close();$('audioUnlock').onclick=unlock;
 const gesture=()=>{if(!enabled||music.paused||loop.paused||context?.state==='suspended')unlock()};
 document.addEventListener('pointerdown',gesture,{passive:true});document.addEventListener('keydown',gesture);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&enabled){sync(true);if(loop.paused)safePlay(loop)}});
 setInterval(()=>{if(enabled)sync(false)},4000);sync(false);applyVolumes();
 return{action,unlock,sync,getSettings:()=>({...settings})};
}
waterEffect=createWaterEffect();resize();updateUI();if(location.search!=='?match')$('menu').showModal();startUnitAnimation();soundSystem=createSoundSystem();initObserverControls();
// Source attribution: yiotro/Antiyoy, commit f22acaa0d08cc908b9d236bfabc28f93d059ad3e.
// Original artwork embedded unmodified. Non-commercial use only, per upstream README.
// This JavaScript is an adaptation, not a byte-equivalent port of the original Java engine.
// BEGIN SLOPIYOY TERRITORY HISTORY AND UTC RAIN
function territorySample(round){
 const counts=Array(S.count+1).fill(0);for(const t of S.tiles)counts[t.owner<0?S.count:t.owner]++;
 return {round,counts,total:S.tiles.length};
}
function validTerritoryHistory(){
 const rows=S?.territoryHistory;
 return Array.isArray(rows)&&rows.length>0&&rows.length<=100001&&rows.every((p,i)=>p&&Number.isSafeInteger(p.round)&&p.round>=0&&p.round<=S.round&&(i===0||p.round>rows[i-1].round)&&Number.isSafeInteger(p.total)&&p.total>0&&Array.isArray(p.counts)&&p.counts.length===S.count+1&&p.counts.every(n=>Number.isSafeInteger(n)&&n>=0)&&p.counts.reduce((a,b)=>a+b,0)===p.total);
}
function ensureTerritoryHistory(){
 if(!S)return;
 if(!validTerritoryHistory()){S.territoryHistory=[territorySample(S.round)];S.territoryHistoryPartial=true}
}
function recordTerritory(round){
 if(!S||editing)return;ensureTerritoryHistory();
 const rows=S.territoryHistory,sample=territorySample(round),last=rows[rows.length-1];
 if(round===last.round)rows[rows.length-1]=sample;else if(round>last.round)rows.push(sample);
}
const territoryMakeWorld=makeWorld;
makeWorld=function(...args){const result=territoryMakeWorld(...args);S.territoryHistory=[territorySample(0)];S.territoryHistoryPartial=false;autosave();return result};
const territoryBeginTurn=beginTurn;
beginTurn=function(...args){if(S&&!editing){ensureTerritoryHistory();if(S.round-1>S.territoryHistory.at(-1).round)recordTerritory(S.round-1)}return territoryBeginTurn(...args)};
const territoryRestore=restore;
restore=function(...args){const result=territoryRestore(...args);ensureTerritoryHistory();return result};
const territoryPlayEdited=$('playEdited').onclick;
$('playEdited').onclick=function(...args){const result=territoryPlayEdited.apply(this,args);if(S&&!editing){S.territoryHistory=[territorySample(0)];S.territoryHistoryPartial=false;autosave()}return result};
function territoryGraphData(){
 ensureTerritoryHistory();return S.territoryHistory.map(p=>({round:p.round,shares:p.counts.map(n=>n/p.total)}));
}
function territoryEscape(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function renderTerritoryGraph(){
 const rows=territoryGraphData(),host=$('playerslist');host.replaceChildren();
 const intro=document.createElement('p');intro.className='small';intro.textContent='Доли территории по кругам · 100% всей суши, включая нейтральные клетки.';host.append(intro);
 if(S.territoryHistoryPartial){const note=document.createElement('p');note.className='small';note.textContent='В старом сохранении нет прошлой истории: график начинается с момента загрузки.';host.append(note)}
 const width=680,height=290,left=46,right=16,top=15,bottom=40,pw=width-left-right,ph=height-top-bottom;
 const first=rows[0].round,last=rows.at(-1).round,span=Math.max(1,last-first),x=r=>left+(r-first)/span*pw,y=v=>top+(1-v)*ph;
 const names=Array.from({length:S.count},(_,i)=>playerName(i)).concat('Нейтральные'),colors=Array.from({length:S.count},(_,i)=>playerColor(i)).concat('#bfc1ad');
 const plotted=rows.length===1?[rows[0],{...rows[0],round:first+1}]:rows;
 let svg=`<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Изменение долей территории по кругам"><title>Доли цветов на карте</title><desc>По горизонтали круги, по вертикали от 0 до 100 процентов всей суши. Цвета соответствуют игрокам.</desc>`;
 for(let owner=0;owner<=S.count;owner++){
  const low=p=>p.shares.slice(0,owner).reduce((a,b)=>a+b,0),high=p=>low(p)+p.shares[owner];
  const path=plotted.map((p,i)=>(i?'L':'M')+x(p.round).toFixed(2)+','+y(high(p)).toFixed(2)).join(' ')+plotted.slice().reverse().map(p=>'L'+x(p.round).toFixed(2)+','+y(low(p)).toFixed(2)).join(' ')+'Z';
  svg+=`<path d="${path}" fill="${colors[owner]}"><title>${territoryEscape(names[owner])}</title></path>`;
 }
 for(const percent of [0,25,50,75,100]){const py=y(percent/100);svg+=`<path d="M${left},${py}H${width-right}" stroke="#ffffff70" stroke-width="1"/><text x="${left-7}" y="${py+4}" text-anchor="end">${percent}%</text>`}
 const tickCount=Math.min(6,last-first+1),ticks=[...new Set(Array.from({length:tickCount},(_,i)=>Math.round(first+(last-first)*i/Math.max(1,tickCount-1))))];
 for(const r of ticks)svg+=`<text x="${x(r)}" y="${height-20}" text-anchor="middle">${r}</text>`;
 svg+=`<text x="${left+pw/2}" y="${height-2}" text-anchor="middle">Круги</text></svg>`;
 const chart=document.createElement('div');chart.className='territoryChart';chart.innerHTML=svg;host.append(chart);
 const legend=document.createElement('div');legend.className='territoryLegend';for(let i=0;i<names.length;i++){const item=document.createElement('span'),dot=document.createElement('i');dot.style.backgroundColor=colors[i];item.append(dot,document.createTextNode?document.createTextNode(names[i]):Object.assign(document.createElement('span'),{textContent:names[i]}));legend.append(item)}host.append(legend);
 const detail=document.createElement('p');detail.className='small territoryDetail';detail.setAttribute('aria-live','polite');
 const show=p=>{detail.textContent=(p.round===0?'Начало':`Круг ${p.round}`)+' · '+p.shares.map((v,i)=>v?names[i]+' '+(v*100).toFixed(1)+'%':null).filter(Boolean).join(' · ')};show(rows.at(-1));host.append(detail);
 chart.addEventListener('pointermove',e=>{const box=chart.getBoundingClientRect(),r=first+Math.max(0,Math.min(1,((e.clientX-box.left)/box.width*width-left)/pw))*span;let best=rows[0];for(const p of rows)if(Math.abs(p.round-r)<Math.abs(best.round-r))best=p;show(best)});
 chart.addEventListener('pointerleave',()=>show(rows.at(-1)));
}
const territoryShowResult=showResult;
showResult=function(...args){recordTerritory(S.round);territoryShowResult(...args);renderTerritoryGraph()};
const UTC_RAIN_PERIOD_MS=20*60*1000,UTC_RAIN_DURATION_MS=5*60*1000;
function utcRainState(utcMs=Date.now()){
 const phase=((utcMs-MUSIC_EPOCH_MS)%UTC_RAIN_PERIOD_MS+UTC_RAIN_PERIOD_MS)%UTC_RAIN_PERIOD_MS;
 return {raining:phase<UTC_RAIN_DURATION_MS,phase,intensity:phase<UTC_RAIN_DURATION_MS?Math.min(1,phase/10000,(UTC_RAIN_DURATION_MS-phase)/10000):0};
}
function createUtcRain(){
 const surface=$('utcRain'),g=surface?.getContext('2d');if(!g)return;
 const reduced=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
 let last=0,cw=0,ch=0;
 function render(utcMs=Date.now()){
  const state=utcRainState(utcMs),active=!!S&&!editing&&state.raining&&!reduced?.matches;
  surface.hidden=!active;if(!active)return
  const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,1.25);if(cw!==w||ch!==h){cw=w;ch=h;surface.width=Math.round(w*d);surface.height=Math.round(h*d)}
  g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.fillStyle=`rgba(21,38,55,${.065*state.intensity})`;g.fillRect(0,0,w,h);
  const count=Math.min(260,Math.max(70,Math.round(w*h/6500))),seconds=utcMs/1000;
  g.strokeStyle=`rgba(206,225,237,${.34*state.intensity})`;g.lineWidth=1;g.lineCap='round';g.beginPath();
  for(let i=0;i<count;i++){
   const a=((Math.imul(i+1,16807)>>>0)%65521)/65521,b=((Math.imul(i+1,48271)>>>0)%65519)/65519,speed=360+220*a;
   const yy=((b*(h+100)+seconds*speed)%(h+100)+h+100)%(h+100)-50,xx=((a*(w+160)-seconds*75)%(w+160)+w+160)%(w+160)-80,len=12+13*b;
   g.moveTo(xx,yy);g.lineTo(xx-3.5,yy+len);
  }g.stroke();
 }
 function frame(time){if(!document.hidden&&time-last>=1000/24){render();last=time}requestAnimationFrame(frame)}
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(frame);
 document.addEventListener?.('visibilitychange',()=>{if(!document.hidden)render()});reduced?.addEventListener?.('change',()=>render());
 return {render};
}
const utcRainEffect=createUtcRain();
// END SLOPIYOY TERRITORY HISTORY AND UTC RAIN
