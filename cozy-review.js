/* Authoring controls only. The existing vtest mode disables saving before load. */
(() => {
  if(!new URLSearchParams(location.search).has('cozytest') || !VT283.on)return;
  const panel=document.createElement('section');
  panel.style.cssText='position:fixed;left:8px;right:8px;top:8px;z-index:100;background:#fff4dc;color:#4e3728;padding:10px;border:2px solid #926341;border-radius:12px;font:13px sans-serif';
  panel.innerHTML='<strong>Cozy · ทดสอบภาพจริง (ไม่บันทึกเกม)</strong><div id="cozy-actions" style="display:flex;gap:5px;flex-wrap:wrap;margin-top:7px"></div><output id="cozy-status" style="display:block;margin-top:6px"></output>';
  document.body.append(panel);
  let choice='sit',message='',initialized=false;
  function button(label,fn){const b=document.createElement('button');b.textContent=label;b.onclick=fn;b.style.cssText='background:#f0ddbc;color:#4e3728;border:1px solid #926341;border-radius:6px;padding:5px 9px;cursor:pointer';panel.querySelector('#cozy-actions').append(b);}
  function sit(){
    const i=R2LAY.findIndex(e=>e[0]==='armchair_sage');
    if(i<0){message='ยังไม่พร้อม';return;}
    end151();AquaCozy.state.override=null;
    const ok=sitOn151(i);if(ok)LIFE151.act={kind:'rest',step:'go',t:T0,len:600};
    message=ok?'เดินไปที่เก้าอี้':'หาเส้นทางไม่ได้';
  }
  button('นั่ง',()=>{choice='sit';sit()});
  for(const [label,value] of [['ดื่ม','drink'],['อ่าน','read'],['กิน','eat']])button(label,()=>{choice=value;if(!SIT149.on)sit();else AquaCozy.state.override=value;});
  button('ยืน / เดิน',()=>{choice=null;AquaCozy.state.override=null;end151();walk151(14,9);message='เดินออกจากเก้าอี้'});
  button('หมุนเก้าอี้',()=>{const i=R2LAY.findIndex(e=>e[0]==='armchair_sage');if(i<0)return;R2LAY[i][3]=R2LAY[i][3]?0:1;R2DIRTY=true;message='หมุนจุดสะโพกและภาพพร้อมกัน';});
  button('ให้อาหาร',()=>{choice='feed';AquaCozy.state.override=null;end151();W150.on=false;W150.go=false;const target=tank150();const [u,v]=front151(target);walk151(u,v);LIFE151.act={kind:'cozy_review',step:'go',t:T0,len:600,key:key151(R2LAY[target])};message='เดินไปตู้ปลา';});
  for(const [label,id,pose] of [['ทำอาหาร','stove','cook'],['รดน้ำ','monstera','water']])button(label,()=>{
    const target=R2LAY.findIndex(e=>e[0]===id);if(target<0)return;
    choice=pose;AquaCozy.state.override=null;end151();W150.on=false;W150.go=false;const [u,v]=front151(target);
    walk151(u,v);LIFE151.act={kind:'cozy_review',step:'go',t:T0,len:600,key:key151(R2LAY[target])};message=label;
  });
  const timer=setInterval(()=>{
    if(!VT283.ready)return;
    if(!initialized){
      initialized=true;end151();R2LAY.splice(0,R2LAY.length,['armchair_sage',11,7,0],['side_table',14,6,0],['aquarium',7,2,0],['bookshelf_plant',2,1,0],['bed_quilt',18,2,0],['stove',23,8,0],['monstera',4,8,0]);
      PC129.u=13;PC129.v=10;PC129.path=[];PC129.mv=false;LIFE151.restAt=T0+600;R2DIRTY=true;VT283.hideBar=true;vtCam283('x2');
    }
    if(choice && (SIT149.on || ['feed','cook','water'].includes(choice) && !PC129.mv))AquaCozy.state.override=choice;
    const d=AquaCozy.state.diagnostic;
    panel.querySelector('#cozy-status').textContent=message+' · '+(d?`${d.name} / ${d.phase} / frame ${d.frame} · ${d.seat||'พื้น'} · ${d.mirror?'หันขวา':'หันซ้าย'}`:'กำลังโหลดภาพ');
  },150);
  addEventListener('pagehide',()=>clearInterval(timer),{once:true});
})();
