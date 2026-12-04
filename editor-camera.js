/* Canvas-only editor camera. Camera controls never change the room or save. */
(() => {
  'use strict';
  const levels=[.75,1,1.25,1.5,2], view={x:20,y:190,w:896,h:390};
  const camera={index:1,dx:0,dy:0,mirror:false,pan:false,gesture:null};
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  const editing=()=>scene==='aq'&&aqEdit&&front58();
  const blocked=()=>TITLE86.on||SET84||UPUI||PBUY||ACCUI79;
  function transform(){const z=levels[camera.index],sx=camera.mirror?-z:z;return{z,sx,tx:468+camera.dx-480*sx,ty:385+camera.dy-400*z};}
  function inverse(px,py){const q=transform();return[(px-q.tx)/q.sx,(py-q.ty)/q.z];}
  function draw(fn,args){
    const proto=Object.getPrototypeOf(x),own=Object.hasOwn(x,'setTransform'),set=x.setTransform,q=transform();
    x.save();x.beginPath();x.rect(view.x,view.y,view.w,view.h);x.clip();
    x.setTransform=function(...a){set.apply(x,a);proto.translate.call(x,q.tx,q.ty);proto.scale.call(x,q.sx,q.z);};
    x.setTransform(1,0,0,1,0,0);
    try{return fn.apply(null,args)}finally{if(own)x.setTransform=set;else delete x.setTransform;x.restore();}
  }
  const paint=frPaint;frPaint=function(){if(!editing())return paint.apply(this,arguments);x.save();x.fillStyle='#ece3d0';x.fillRect(0,70,920,550);x.restore();return draw(paint,arguments);};
  const overlay=frEditOverlay;frEditOverlay=function(){return editing()?draw(overlay,arguments):overlay.apply(this,arguments);};
  // Keep complete decorations within the front glass, including imported edge coordinates.
  function geometry(k,a,b,scale=FR.S){const im=FRS[k]||ISO.im[k];if(!im?.width)return null;const K=FR.S,G=FR_G,left=(G.X0+3)*K,right=(G.X1-3)*K,top=(G.YSB+1)*K,bottom=(G.YB-2)*K;let w=im.width*scale,h=im.height*scale;const f=Math.min(1,(right-left)/w,(bottom-top)/h);w*=f;h*=f;const[p,q]=frP(a,b,0);return{x:clamp(p,left+w/2,right-w/2)-w/2,y:clamp(q+K,top+h,bottom)-h,w,h,left,right,top,bottom,f,anchorX:Math.round(p/K)*K,anchorY:Math.round(q/K)*K+K};}
  const sprite=frSprite;frSprite=function(k,a,b,flip){if(scene!=='aq'||FR.pond)return sprite.apply(this,arguments);const q=geometry(k,a,b,typeof SZ224!=='undefined'&&SZ224.cur||FR.S);if(!q)return sprite.apply(this,arguments);x.save();x.beginPath();x.rect(q.left,q.top,q.right-q.left,q.bottom-q.top);x.clip();x.translate(q.x+q.w/2-q.anchorX*q.f,q.y+q.h-q.anchorY*q.f);x.scale(q.f,q.f);sprite.apply(this,arguments);x.restore();};
  const box=frBox;frBox=function(sel){if(!sel||sel.t==='f'||scene!=='aq'||FR.pond)return box.apply(this,arguments);const[a,b]=frAB(sel),q=geometry(frKey(sel),a,b,sel.t==='d'&&typeof kk224==='function'?kk224(sel.o):FR.S);return q?[q.x,q.y,q.x+q.w,q.y+q.h]:box.apply(this,arguments);};
  const hit=frHit;frHit=function(px,py){if(!editing()||FR.pond)return hit.apply(this,arguments);for(const row of frItems()){const b=frBox(row);if(px<b[0]||px>b[2]||py<b[1]||py>b[3])continue;const alpha=frsAlpha(frKey(row));if(!alpha)return row;let xx=Math.floor((px-b[0])/(b[2]-b[0])*alpha.w),yy=Math.floor((py-b[1])/(b[3]-b[1])*alpha.h);if(row.t==='d'&&row.o.flip)xx=alpha.w-1-xx;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const a=xx+dx,b=yy+dy;if(a>=0&&a<alpha.w&&b>=0&&b<alpha.h&&alpha.m[b*alpha.w+a])return row;}}return null;};
  let wasEditing=false;
  const aq=dAq;dAq=function(){
    if(editing()&&!wasEditing)Object.assign(camera,{index:1,dx:0,dy:0,mirror:false,pan:false,gesture:null});
    if(editing()){x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle='#e8dfcc';x.fillRect(-VOX74,0,VW74,H);x.restore();}
    wasEditing=editing();const result=aq.apply(this,arguments);if(!editing()||blocked())return result;
    // Old renderer layers repeat identical tab hit regions. Keep the last visible action.
    const seen=new Set();btns=btns.slice().reverse().filter(b=>{const k=[b.l,b.a,b.b,b.w,b.h].join('|');if(b.l&&seen.has(k))return false;if(b.l)seen.add(k);return true;}).reverse();
    rr(20,136,896,46,12,'#fff6e4');
    TXB('จัดตู้ปลา · มุมมองและของแต่ง',32,105,20,'#5c4430');
    const button=(label,a,w,fn,on=false)=>{rr(a,142,w,34,8,on?'#55755d':'#e6d9bc');TXs(fit(label,14,w-12),a+w/2,159,14,on?'#fff6dc':'#5c4430','center');btns.push({a,b:142,w,h:34,fn,ui:1,l:'camera:'+label});};
    button('−',30,42,()=>camera.index=clamp(camera.index-1,0,4));button(Math.round(levels[camera.index]*100)+'%',80,72,()=>Object.assign(camera,{index:1,dx:0,dy:0}));button('+',160,42,()=>camera.index=clamp(camera.index+1,0,4));
    button('พอดีจอ',214,110,()=>Object.assign(camera,{index:1,dx:0,dy:0}));button(camera.pan?'เลื่อนภาพ: เปิด':'เลื่อนภาพ',336,160,()=>camera.pan=!camera.pan,camera.pan);button(camera.mirror?'ด้านขวา ↔':'ด้านซ้าย ↔',508,170,()=>camera.mirror=!camera.mirror);TXs('ล้อเมาส์เพื่อซูม',700,159,13,'#6d775e');return result;
  };
  const inView=(p,q)=>p>=view.x&&p<=view.x+view.w&&q>=view.y&&q<=view.y+view.h;
  c.addEventListener('pointerdown',e=>{if(!editing()||blocked())return;const[p,q]=canvasPos(e);if(!inView(p,q))return;e.stopImmediatePropagation();camera.gesture={p,q,dx:camera.dx,dy:camera.dy,pan:camera.pan};if(!camera.pan)aqDown(...inverse(p,q));c.setPointerCapture(e.pointerId);},true);
  c.addEventListener('pointermove',e=>{const d=camera.gesture;if(!d)return;e.stopImmediatePropagation();const[p,q]=canvasPos(e);if(d.pan){camera.dx=clamp(d.dx+p-d.p,-450,450);camera.dy=clamp(d.dy+q-d.q,-240,240);}else dragMove(...inverse(p,q));},true);
  for(const kind of ['pointerup','pointercancel'])c.addEventListener(kind,e=>{if(!camera.gesture)return;e.stopImmediatePropagation();if(!camera.gesture.pan)dragEnd();camera.gesture=null;try{c.releasePointerCapture(e.pointerId)}catch(_){}},true);
  c.addEventListener('wheel',e=>{if(!editing()||blocked()||!inView(...canvasPos(e)))return;e.preventDefault();camera.index=clamp(camera.index+(e.deltaY<0?1:-1),0,4);},{passive:false});
  window.AquaEditorCamera={camera,levels,view,inverse,transform,geometry};
})();
