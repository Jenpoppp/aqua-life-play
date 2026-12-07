/* Aqua Life: separately versioned art and contact anchors.
 * Classic script, loaded after the game. Existing saves and other residents are retained.
 */
(() => {
  'use strict';
  const query = new URLSearchParams(location.search);
  // V2.88 integration (owner 6 Dec 2026): Character 01 is the approved HD Master; this Cozy resident (a different design) is kept for
  // comparison and its seat / hand anchors for the directional action work: ?cozy=1 turns it on.
  const enabled = query.get('cozy') === '1' || query.has('cozytest');
  if(!enabled)return;
  const ART = {
    cell: 192, columns: 4, bodyPixels: 132, roomHeight: 42,
    sheets: {walk:'art/cozy-v1/walk.png', seated:'art/cozy-v1/seated.png', tools:'art/cozy-v1/tools.png', life:'art/cozy-v1/life.png', equipment:'art/cozy-v1/equipment.png'},
    // Coordinates are fractions of the unmirrored furniture artwork, not its footprint.
    seats: {
      armchair: {hip:[.49,.59],front:[[.59,.65],[.96,.51],[.96,.84],[.66,.94]]},
      armchair_sage: {hip:[.48,.59],front:[[.57,.66],[.95,.52],[.96,.85],[.65,.95]]},
      sofa: {hip:[.49,.61],front:[[.76,.66],[.98,.57],[.98,.89],[.79,.99]]},
      sofa_cream: {hip:[.49,.61],front:[[.76,.66],[.98,.57],[.98,.89],[.79,.99]]},
      dining_chair: {hip:[.49,.59]}, office_chair: {hip:[.50,.58]},
      stool: {hip:[.5,.29]}, bench: {hip:[.50,.49]},
      jp_zabuton: {hip:[.50,.36]}, daybed: {hip:[.39,.59]}
    },
    interactions: {
      aquarium:{hand:[.27,.18],tip:[145,88]}, planted_tank:{hand:[.27,.18],tip:[145,88]}, show_tank:{hand:[.27,.18],tip:[145,88]},
      stove:{hand:[.30,.29],tip:[151,118]}, counter:{hand:[.30,.27],tip:[151,118]}, sink:{hand:[.30,.29],tip:[151,118]},
      monstera:{hand:[.43,.54],tip:[153,128]}, plant_big:{hand:[.43,.55],tip:[153,128]}, bookshelf_plant:{hand:[.50,.44]}
    },
    // Each action contains a real anticipation, work and recovery drawing.
    clips: {
      sit:{sheet:'seated',enter:[0,1,2],loop:[3],exit:[2,1,0],fps:6},
      drink:{sheet:'seated',enter:[4,5],loop:[6,6,7,4],exit:[7,4],fps:3},
      read:{sheet:'seated',enter:[8],loop:[8,9,9,10,11,11],exit:[11,8],fps:2},
      eat:{sheet:'seated',enter:[12],loop:[12,13,14,14,15],exit:[15,12],fps:3},
      feed:{sheet:'tools',enter:[0,1],loop:[2,2,3,1],exit:[3,0],fps:4},
      cook:{sheet:'tools',enter:[4,5],loop:[5,6,6,5],exit:[7,4],fps:4},
      water:{sheet:'tools',enter:[8,9],loop:[10,10,10,11],exit:[11,8],fps:3},
      wipe:{sheet:'tools',enter:[12,13],loop:[14,13,14,13],exit:[15,12],fps:4},
      net:{sheet:'equipment',enter:[0,1],loop:[2,2,3,1],exit:[3,0],fps:3},
      fishing:{sheet:'equipment',enter:[4,5],loop:[6,7,7,7],exit:[5,4],fps:2},
      sweep:{sheet:'equipment',enter:[8],loop:[9,10,9,10],exit:[11,8],fps:4},
      plant:{sheet:'equipment',enter:[12,13],loop:[14,14],exit:[15,12],fps:3},
      wave:{sheet:'life',enter:[4,5],loop:[6,5],exit:[7,4],fps:4},
      pet:{sheet:'life',enter:[8,9],loop:[10,11,10,11],exit:[9,8],fps:3}
    }
  };
  const images = {};
  const ready = Promise.all(Object.entries(ART.sheets).map(([key,src])=>new Promise(resolve=>{
    const img = images[key] = new Image();
    img.onload=()=>resolve(true); img.onerror=()=>resolve(false); img.src=src;
  })));
  const state = {key:null,start:0,lastT:0,dir:'dl',lastX:null,lastY:null,diagnostic:null,override:null};
  const original = live253;
  const originalFront = front151;
  function active(){return enabled && typeof rid256==='function' && rid256()==='r01';}
  function seatSpec(item){
    if(!item)return null;
    return ART.seats[item[0]] || (/sofa|bench/.test(item[0])?ART.seats.sofa:/chair/.test(item[0])?ART.seats.armchair:/stool|cushion|zabuton/.test(item[0])?ART.seats.stool:null);
  }
  function point(item, xy){
    const b=r2box(item), s=r2screen();
    return {x:s.x+(b.x+b.w*(b.fl?1-xy[0]:xy[0]))*s.z,y:s.y+(b.y+b.h*xy[1])*s.z};
  }
  // Reach from the side of the tank, where a shoulder-height hand can reach its rim.
  // The foot stays on the floor; never move the drawing upward to fake contact.
  front151=function(index){
    const item=R2LAY[index], contact=item && ART.interactions[item[0]];
    if(active() && contact?.tip){
      const b=r2box(item), mirror=!!item[3], scale=ART.roomHeight/ART.bodyPixels;
      const hx=b.x+b.w*(mirror?1-contact.hand[0]:contact.hand[0]);
      const hy=b.y+b.h*contact.hand[1];
      const footX=hx-(mirror?-1:1)*(contact.tip[0]-96)*scale, footY=hy+(174-contact.tip[1])*scale;
      const dx=(footX-R2.ox)/8,dy=(footY-R2.oy)/4;
      const u=(dx+dy)/2,v=(dy-dx)/2,g=grid129();
      if(free129(g,Math.floor(u*2),Math.floor(v*2)))return[u,v];
    }
    return originalFront.apply(this,arguments);
  };
  function clipFrame(name, elapsed, remaining){
    const clip=ART.clips[name];
    const enterSec=clip.enter.length/clip.fps, exitSec=clip.exit.length/clip.fps;
    if(remaining>=0 && remaining<exitSec) return {sheet:clip.sheet,frame:clip.exit[Math.min(clip.exit.length-1,Math.floor((exitSec-remaining)*clip.fps))],phase:'end'};
    if(elapsed<enterSec)return{sheet:clip.sheet,frame:clip.enter[Math.min(clip.enter.length-1,Math.floor(elapsed*clip.fps))],phase:'start'};
    return{sheet:clip.sheet,frame:clip.loop[Math.floor((elapsed-enterSec)*clip.fps)%clip.loop.length],phase:'work'};
  }
  function hip(frame){
    if(frame===0)return[100,121]; if(frame===1)return[105,132];
    return [106,137];
  }
  const tintFrames=new Map();
  function draw(ctx,sheet,frame,position,anchor,scale,flip,tint){
    const img=images[sheet]; if(!img || !img.complete || !img.naturalWidth)return false;
    const c=ART.cell;
    ctx.save(); ctx.imageSmoothingEnabled=false;
    const dpr=typeof HDS74==='number'?HDS74:1;
    ctx.translate(Math.round(position.x*dpr)/dpr,Math.round(position.y*dpr)/dpr);
    ctx.scale(flip?-scale:scale,scale);
    if(tint){
      const key=sheet+'|'+frame+'|'+tint;
      let canvas=tintFrames.get(key);
      if(!canvas){
        canvas=document.createElement('canvas');canvas.width=canvas.height=c;const g=canvas.getContext('2d');
        g.drawImage(img,(frame%4)*c,Math.floor(frame/4)*c,c,c,0,0,c,c);
        g.globalCompositeOperation='source-atop';g.fillStyle=tint;g.fillRect(0,0,c,c);
        tintFrames.set(key,canvas);if(tintFrames.size>80)tintFrames.delete(tintFrames.keys().next().value);
      }
      ctx.drawImage(canvas,-anchor[0],-anchor[1]);
    }else ctx.drawImage(img,(frame%4)*c,Math.floor(frame/4)*c,c,c,-anchor[0],-anchor[1],c,c);
    ctx.restore();
    return true;
  }
  function seatFront(ctx,item,spec){
    if(!spec.front)return;
    const b=r2box(item),s=r2screen(),im=R2SPR[spk79(item)];
    if(!im || !im.complete)return;
    ctx.save();ctx.beginPath();
    spec.front.forEach(([u,v],i)=>{const p=point(item,[u,v]);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)});
    ctx.closePath();ctx.clip();ctx.imageSmoothingEnabled=false;
    ctx.translate(s.x+(b.x+(b.fl?b.w:0))*s.z,s.y+b.y*s.z);
    if(b.fl)ctx.scale(-1,1);
    ctx.drawImage(im,0,0,b.w*s.z,b.h*s.z);ctx.restore();
  }
  live253=function(ctx,left,top,width,height,F,k,flip,tint){
    if(!active() || !F?.im?.c253 || !images.walk.naturalWidth || !images.seated.naturalWidth || !images.life.naturalWidth)return original.apply(this,arguments);
    const preview=typeof PREV136!=='undefined' && PREV136.on;
    const inHome=scene==='home' && !preview;
    const moving=preview || (scene==='town'?PC129.tw.mv:PC129.mv);
    let position={x:left+width/2,y:top+146*height/150};
    const dirState=LV256[preview?'prev':scene] || {v:'d',h:'l'};
    if(state.lastX!==null && moving){
      if(Math.abs(position.x-state.lastX)>.15)dirState.h=position.x>state.lastX?'r':'l';
      if(Math.abs(position.y-state.lastY)>.15)dirState.v=position.y>state.lastY?'d':'u';
    }
    state.lastX=position.x;state.lastY=position.y;
    state.dir=dir256(k,flip,dirState);
    const action=typeof LIFE151!=='undefined'?LIFE151.act:null;
    const selected=pick256(k,flip,dirState,!!moving,PC129.ph||0);
    let name=selected.name;
    if(action?.a?.id==='wipeTank' || action?.id==='wipeTank')name='wipe';
    const seated=inHome && SIT149.on;
    const item=seated?R2LAY[SIT149.i]:null;
    const spec=seatSpec(item);
    if(seated && spec && !['eat','drink','read'].includes(name))name='sit';
    if(!seated && ['sit','eat','drink','read'].includes(name))name='idle_'+state.dir;
    if(state.override)name=state.override;
    const key=[scene,name,seated?SIT149.key:'',action?.key||'',action?.t||0].join('|');
    if(key!==state.key){state.key=key;state.start=T0;}
    const elapsed=Math.max(0,T0-state.start);
    const remaining=action?.until>T0?action.until-T0:-1;
    let frame, sheet, phase='idle', mirror=false, anchor=[96,174];
    const row=Math.max(0,['dl','dr','ul','ur'].indexOf(state.dir));
    if(ART.clips[name]){
      ({frame,sheet,phase}=clipFrame(name,elapsed,remaining));
      if(sheet==='seated' && spec){anchor=hip(frame);position=point(item,spec.hip);mirror=!!item[3];}
      else if(sheet==='tools' || name==='net'){
        let target=action?.key?R2LAY[at151(action.key)]:null;
        if(!target && ['feed','care'].includes(action?.kind))target=R2LAY[tank150()];
        if(!target && action?.kind==='meal' && action?.step==='cook')target=R2LAY[find151('stove')];
        if(target){const b=r2box(target),s=r2screen();mirror=s.x+(b.x+b.w/2)*s.z<position.x;}
        if(name==='net')mirror=!mirror;
      }
    } else if(moving){
      sheet='walk';const p=preview?T0*7:(scene==='town'?PC129.tw.ph:PC129.ph)||0;
      frame=row*4+Math.floor(p)%4; phase='walk';
    } else {sheet='life';frame=row;}
    // Same screen scale as surrounding room artwork, no integer rounding of body size.
    const scale=inHome?ART.roomHeight*r2screen().z/ART.bodyPixels:(height*.92)/ART.bodyPixels;
    if(!draw(ctx,sheet,frame,position,anchor,scale,mirror,tint))return original.apply(this,arguments);
    if(seated && spec)seatFront(ctx,item,spec);
    state.diagnostic={name,sheet,frame,phase,position,anchor,mirror,seat:item?.[0]||null,scale};
    DR256.n++;DR256.last={k,anim:name,i:frame,scale,fx:position.x,fy:position.y};
    return true;
  };
  // The legacy portrait/wardrobe API receives a compatibility atlas of the same new art.
  // It is built once after image decode, not per rendered frame.
  let compat=null;
  const originalImage=img256;
  function mapping(index){
    if(index<40){const row=Math.floor(index/10),f=index%10;return f<4?['life',row]:['walk',row*4+(f-4)%4];}
    if(index<44)return['seated',index-40];
    if(index<48)return['life',12+index-44];
    if(index>=50 && index<54)return['seated',12+index-50];
    if(index>=54 && index<58)return['seated',4+index-54];
    if(index>=60 && index<64)return['tools',4+index-60];
    if(index>=64 && index<68)return['seated',8+index-64];
    if(index>=70 && index<74)return['tools',index-70];
    if(index>=74 && index<78)return['equipment',4+index-74];
    if(index>=80 && index<84)return['equipment',index-80];
    if(index>=84 && index<88)return['tools',8+index-84];
    if(index>=90 && index<94)return['equipment',12+index-90];
    if(index>=94 && index<98)return['life',8+index-94];
    if(index>=100 && index<104)return['life',4+index-100];
    if(index>=114 && index<118)return['equipment',8+index-114];
    return['life',0];
  }
  ready.then(results=>{
    if(!results.every(Boolean))return;
    compat=document.createElement('canvas');compat.width=960;compat.height=1008;
    const g=compat.getContext('2d');g.imageSmoothingEnabled=false;
    for(let i=0;i<140;i++){
      const [sheet,frame]=mapping(i),scale=50/ART.bodyPixels,c=ART.cell;
      g.drawImage(images[sheet],frame%4*c,Math.floor(frame/4)*c,c,c,i%10*96+48-96*scale,Math.floor(i/10)*72+70-174*scale,c*scale,c*scale);
    }
    Object.defineProperties(compat,{naturalWidth:{value:960},naturalHeight:{value:1008}});
    compat.complete=true;
    ST256.clear();
  });
  img256=function(rid){return enabled && (rid||rid256())==='r01' && compat?compat:originalImage.apply(this,arguments);};
  // Keep the face on the pillow consistent with the selected body; the bed renderer
  // retains its duvet occlusion and existing pillow transform.
  const originalHead=head154;
  let sleepingHead=null;
  head154=function(id,strip){
    if(!active() || id!=='c253' || !images.life.naturalWidth)return originalHead.apply(this,arguments);
    if(!sleepingHead){
      sleepingHead=document.createElement('canvas');sleepingHead.width=100;sleepingHead.height=60;
      sleepingHead.getContext('2d').drawImage(images.life,33,3*192+109,57,60,22,0,57,60);
      sleepingHead.top=0;
    }
    return sleepingHead;
  };
  // Expose data only for the authoring/test scene and source integration.
  window.AquaCozy={art:ART,state,ready,clipFrame,point,seatSpec};
})();
