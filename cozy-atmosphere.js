/* Cozy visual polish enabled on the normal play route. Leaves fish simulation, health, feeding and genetics intact. */
(() => {
  'use strict';
  const query=new URLSearchParams(location.search);
  if(query.get('cozy')==='0' && !query.has('cozytest'))return;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function bodyWave(column,width,height,phase,effort=.6){
    if(!(width>0) || !Number.isFinite(phase))return 0;
    const u=clamp(column/width,0,1), tail=clamp((u-.18)/.82,0,1);
    const envelope=tail*tail*(3-2*tail);
    // The first fifth of the body stays steady. Bending grows toward the peduncle.
    return height*.065*(.28+.72*clamp(effort,0,1))*envelope*Math.sin(phase-4.1*tail);
  }
  function turnStep(state,direction,dt){
    const target=direction>.12?1:direction<-.12?-1:state.side;
    if(state.progress===null && target!==state.side){state.from=state.side;state.side=target;state.progress=0;}
    if(state.progress!==null){
      state.progress=Math.min(1,state.progress+clamp(dt,0,.1)/.48);
      if(state.progress<1){
        const t=state.progress, ease=t*t*(3-2*t);
        return [t<.5?state.from:state.side,.20+.80*Math.abs(Math.cos(Math.PI*ease))];
      }
      state.progress=null;
    }
    return [state.side,.88+.12*Math.min(1,Math.abs(direction)/.6)];
  }
  const turns=new WeakMap();
  bw139=bodyWave;
  fishT139=function(fish,direction){
    let s=turns.get(fish);
    if(!s){s={side:direction<0?-1:1,from:1,progress:null,time:T0};turns.set(fish,s);}
    const result=turnStep(s,direction,Math.max(0,T0-s.time));s.time=T0;return result;
  };
  // The regular game already has navigation at the top. Keep one quiet contextual
  // furniture action below the room instead of another bright framed banner.
  const nav=homeNav, room=dRoom2;
  homeNav=function(){return scene==='home' && !R2.edit && homeUiOwns287()?[]:nav.apply(this,arguments);};/* V2.88: without the DOM Home UI the V2.86 HUD (wooden dock / classic bar) keeps the source's own home buttons */
  dRoom2=function(){
    const result=room.apply(this,arguments);
    if(true/* V2.88: the fallback is the V2.86 HUD, so these wide buttons are not drawn */||homeUiOwns287()||scene!=='home'||R2.edit||photo||NOUI||modal122()||TITLE86.on)return result;
    const actions=nav(); if(!actions.length)return result;
    const widths=actions.map(()=>156), total=widths.reduce((a,b)=>a+b,0)+(actions.length-1)*10;
    const left=640-total/2,y=638;
    x.save();
    actions.forEach(([label,fn],i)=>{
      const px=left+i*166;
      rr(px,y+3,156,46,10,'#3b291b33');rr(px,y,156,46,10,'#79583b');
      rr(px+2,y+2,152,42,8,'#f3e5c7');rr(px+4,y+3,148,2,1,'#fff6dc');
      TXB(fit(tr183?tr183(label):label,16,138),px+78,y+23,16,'#5c4430','center');
      btns.push({a:px,b:y,w:156,h:46,fn,ui:1,l:'cozy:home:'+i});
    });
    x.restore();return result;
  };
  // Authoring controls belong to the dedicated review route, not the game preview.
  if(typeof VT283!=='undefined' && !query.has('cozytest') && !(query.has('vtest')&&!query.has('homeqa')))VT283.hideBar=true;/* V2.88: ?vtest alone is the V2.83 test-scene route with its bar; ?homeqa keeps Codex's Home QA clean */
  window.AquaCozyMotion={bodyWave,turnStep};
})();
