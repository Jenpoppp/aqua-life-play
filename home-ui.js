/* Home UI: one owner, stable actions, CSS-pixel hit targets. Canvas still owns the world and native detail screens. */
(() => {
  'use strict';
  const storageKey='ALS_UI287', tokens=Object.freeze({cream:'#F5E8CE',teal:'#244B45',sage:'#78946C',wood:'#795A40',gold:'#D6AD61',target:44,icon:24});
  let preference={quest:'collapsed'};try{Object.assign(preference,JSON.parse(localStorage.getItem(storageKey)||'{}'));}catch(_){}
  const state={panel:null,selectedNav:'home',history:[],focusReturn:null,native:false,quest:preference.quest},registry=new Map(),conditional=new Map();
  const root=document.createElement('div');root.id='aqua-home-ui';root.hidden=true;root.setAttribute('aria-label','เมนูบ้าน Aqua Life Story');document.body.append(root);
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;};
  // One 12-pixel grid for all HUD glyphs, enlarged exactly 2×; no fonts/emoji as navigation icons.
  const glyphs={
    home:['.....11.....','....1221....','...122221...','..12222221..','.1111111111.','..13333331..','..13113131..','..13113131..','..13333331..','..13113131..','..13113131..','..11111111..'],
    fish:['............','....1111....','...122221...','..12222221.1','.12222222211','.12221222221','.12222222211','..12222221.1','...122221...','....1111....','............','............'],
    leaf:['............','..111...111.','.12221.12221','.12222122221','..122212221.','...1221221..','....12121...','.....11.....','.....11.....','.....11.....','....1111....','............'],
    chair:['..11111111..','..12222221..','..12222221..','..12222221..','111222222111','122222222221','122222222221','111111111111','.1333333331.','.1111111111.','.11......11.','.11......11.'],
    book:['.11111.11111','.12221122221','.12221122221','.12221122221','.12221122221','.12221122221','.12221122221','.12221122221','.11111111111','......1.....','............','............'],
    coin:['....1111....','..11222211..','.1222222221.','.1222112221.','122212221221','122212221221','122212221221','122212221221','.1222112221.','.1222222221.','..11222211..','....1111....'],
    sun:['.....11.....','.1...11...1.','..1......1..','....1111....','...122221...','111222222111','111222222111','...122221...','....1111....','..1......1..','.1...11...1.','.....11.....'],
    gear:['....1111....','..11122111..','.1222222221.','112211112211','1221....1221','1221.11.1221','1221.11.1221','1221....1221','112211112211','.1222222221.','..11122111..','....1111....'],
    quest:['..11111111..','.1222222221.','.1211111221.','.1222222221.','.1211111221.','.1222222221.','.1211111221.','.1222222221.','.1222222221.','..11111111..','...1....1...','............'],
    person:['....1111....','...122221...','...122221...','....1111....','.....11.....','..11111111..','.1222222221.','.1222222221.','.1222222221.','..11111111..','...11..11...','...11..11...'],
    close:['............','..11....11..','...11..11...','....1111....','.....11.....','....1111....','...11..11...','..11....11..','............','............','............','............']
  };
  function icon(name,inverse=false){const c=document.createElement('canvas');c.width=c.height=24;c.setAttribute('aria-hidden','true');const ctx=c.getContext('2d'),colors=['transparent',inverse?tokens.cream:tokens.teal,name==='coin'?tokens.gold:tokens.sage,tokens.wood];(glyphs[name]||glyphs.book).forEach((row,y)=>[...row].forEach((v,x)=>{if(v!=='.'){ctx.fillStyle=colors[+v];ctx.fillRect(x*2,y*2,2,2)}}));return c;}
  function button(label,id,cls='ahu-row',ico){const b=el('button',cls);b.type='button';b.dataset.action=id;b.setAttribute('aria-label',label);if(ico)b.append(icon(ico,cls.includes('ahu-chip')));b.append(el('span',cls==='ahu-row'?'ahu-row-label':'',label));return b;}
  const top=el('div','ahu-top'),world=button('เวลาและระดับ','world','ahu-chip ahu-world','sun'),worldText=world.lastChild,moneyGroup=el('div','ahu-money-group'),money=button('0','resources','ahu-chip ahu-money','coin'),settings=button('ตั้งค่า','settings','ahu-chip ahu-settings','gear');settings.lastChild.remove();
  moneyGroup.append(money,settings);top.append(world,moneyGroup);root.append(top);
  const quest=button('ภารกิจที่ติดตาม','quest','ahu-quest','quest');quest.lastChild.className='ahu-quest-text';root.append(quest);
  const scrim=el('div','ahu-scrim');scrim.hidden=true;scrim.setAttribute('aria-hidden','true');root.append(scrim);
  const sheet=el('section','ahu-sheet');sheet.hidden=true;sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-labelledby','ahu-title');
  const head=el('header'),back=button('ย้อนกลับ','back','ahu-close'),title=el('h2',null,''),close=button('ปิดเมนู','close','ahu-close','close');back.textContent='‹';title.id='ahu-title';close.lastChild.remove();head.append(back,title,close);const body=el('div','ahu-sheet-body');sheet.append(head,body);root.append(sheet);
  const dock=el('nav','ahu-dock');dock.setAttribute('aria-label','เมนูหลัก');const nav=[['home','บ้าน','home'],['aquarium','ตู้และอ่าง','fish'],['activities','กิจกรรม','leaf'],['decorate','ตกแต่ง','chair'],['journal','สมุด','book']];
  for(const[id,label,key]of nav){const b=button(label,id,'ahu-nav',key);b.firstChild.replaceWith(icon(key,id==='home'));b.dataset.icon=key;b.lastChild.className='ahu-nav-label';b.setAttribute('aria-pressed',String(id==='home'));dock.append(b);}root.append(dock);
  const toastEl=el('div','ahu-toast');toastEl.hidden=true;toastEl.setAttribute('role','status');toastEl.setAttribute('aria-live','polite');root.append(toastEl);let manualToastUntil=0,lastText='',lastVisible=false;
  function note(text){toastEl.textContent=text;toastEl.hidden=false;manualToastUntil=Date.now()+2200;}
  function register(id,label,run){registry.set(id,{id,label,run});return id;}
  function add(label,id,run,ico,enabled=true){register(id,label,run);const b=button(label,id,'ahu-row',ico);b.disabled=!enabled;body.append(b);return b;}
  const text=t=>body.append(el('p','ahu-note',t));
  const stat=(label,value)=>{const r=el('div','ahu-stat');r.append(el('span',null,label),el('strong',null,String(value)));body.append(r);};
  function closePanel(restore=true){state.panel=null;state.history=[];sheet.hidden=scrim.hidden=true;document.body.classList.remove('ahu-ui-open');state.selectedNav='home';for(const b of dock.children){const active=b.dataset.action==='home';b.setAttribute('aria-pressed',String(active));b.firstChild.replaceWith(icon(b.dataset.icon,active));}if(restore&&state.focusReturn?.isConnected)state.focusReturn.focus({preventScroll:true});}
  function native(run){closePanel(false);run();state.native=true;root.hidden=true;}
  function navigate(sceneName){native(()=>{if(typeof PCTX!=='undefined'&&PCTX)leavePond();go(sceneName);});}
  function menuActions(){return MENU76_ITEMS().map(([label,run],i)=>({id:'menu:'+i,label,run})).concat((window.AquaHomeMenuExtra?window.AquaHomeMenuExtra():[]).map(([label,run],i)=>({id:'menux:'+i,label,run})));}/* V2.88: + the entries other layers draw into the canvas menu (lib288) */
  function appendMenu(filter){for(const a of menuActions().filter(filter))add(a.label,a.id,()=>native(a.run));}
  function appendConditional(filter){for(const a of conditional.values()){if(!filter(a))continue;add(a.label,'conditional:'+a.id,()=>native(a.run),null,a.enabled!==false);}}
  function openPanel(id,push=true){if(push&&state.panel)state.history.push(state.panel);else if(!state.panel)state.focusReturn=document.activeElement;state.panel=id;sheet.hidden=scrim.hidden=false;document.body.classList.add('ahu-ui-open');body.replaceChildren();back.hidden=!state.history.length;state.selectedNav=nav.some(n=>n[0]===id)?id:state.selectedNav;for(const b of dock.children){const active=b.dataset.action===state.selectedNav;b.setAttribute('aria-pressed',String(active));b.firstChild.replaceWith(icon(b.dataset.icon,active));}
    const headings={home:'บ้านของฉัน',aquarium:'ตู้และอ่างของฉัน',activities:'กิจกรรม',decorate:'ตกแต่งบ้าน',journal:'สมุดของฉัน',profile:'โปรไฟล์ตัวละคร',resources:'ทรัพยากร',settings:'ตั้งค่า',world:'โลกวันนี้',quest:'ภารกิจที่ติดตาม',camera:'มุมกล้อง',floors:'พื้นที่บ้าน'};title.textContent=headings[id]||'เมนูบ้าน';
    if(id==='home'){
      add('โปรไฟล์และเสื้อผ้า','home:profile',()=>openPanel('profile'),'person');add('พื้นที่บ้านและชั้นต่าง ๆ','home:floors',()=>openPanel('floors'),'home');add('มุมกล้องและถ่ายภาพ','home:camera',()=>openPanel('camera'));
      appendConditional(a=>/^visit/.test(a.id));appendMenu(a=>!/ขยาย|ผนัง|พื้น|Mood|สวน|ตามเวลาจริง|เต็มจอ/.test(a.label));
    }else if(id==='aquarium'){
      const vessels=[...allConts78(),...yardConts104()],seen=new Set();for(const v of vessels){const key=v.k+':'+v.n;if(seen.has(key))continue;seen.add(key);add(v.l||label78(v.k,v.n)||v.k,'vessel:'+key,()=>native(()=>enterInst78(v.k,v.n)),'fish');}
      if(!vessels.length)text('ยังไม่มีภาชนะที่วางไว้');add('พื้นที่เลี้ยงปลาและการปลดล็อก','aquarium:habitat',()=>navigate('habitat'),'leaf');add('ร้านปลาและอาหาร','aquarium:shop',()=>navigate('shop'));add('ร้านไม้น้ำ','aquarium:plants',()=>navigate('pshop'));
    }else if(id==='activities'){
      add('ไปเมือง · ร้านค้าและคาเฟ่','activities:town',()=>navigate('town'),'home');add('สัตว์เลี้ยงและของใช้','activities:pets',()=>navigate('petshop'));appendConditional(a=>!/^wardrobe|^visit/.test(a.id));
      add('ตู้จัดแสดงปลาหายาก','activities:rare',()=>native(()=>SHOW128.on=true),'fish');
    }else if(id==='decorate'){
      add('จัดวางเฟอร์นิเจอร์','decorate:enter',()=>native(()=>{R2.edit=true;R2.sel=null;}),'chair');add('คลังของและขายคืน','decorate:inventory',()=>navigate('inv'));appendMenu(a=>/ขยาย|ผนัง|พื้น|Mood|สวน/.test(a.label));
    }else if(id==='journal'){
      add('ภารกิจ · รายวัน · รายสัปดาห์','journal:quests',()=>navigate('quest'),'quest');add('ออเดอร์ชาวเมือง','journal:orders',()=>navigate('orders'));add('สมุดบ้านและความทรงจำ','journal:book',()=>navigate('journal'),'book');add('สิ่งที่ค้นพบในบ้าน','journal:discoveries',()=>native(()=>BOOK156.on=true));add('สมุดปลา','journal:fish',()=>navigate('fishlib'),'fish');add('คู่มือการเลี้ยงและเพาะปลา','journal:guide',()=>native(()=>UG251.on=true));add('แสดงตัวติดตามภารกิจ','journal:showQuest',()=>{state.quest='collapsed';savePreference();openPanel('quest');});
    }else if(id==='profile'){
      if(typeof open276==='function')add('คุยกับเธอและดูแล','profile:care',()=>native(open276),'person');/* V2.88: her V2.76 panel (talk, gift, feed, praise, play, comfort, diary, name) */const portrait=portrait197();if(portrait){const img=el('img','ahu-portrait');img.src=portrait.toDataURL();img.alt='ตัวละครปัจจุบัน';body.append(img);}const needs=nd153();text(doing153());for(const key of NEEDS167)stat(N167.card.labels[key]||key,Math.round(needs[key]||0)+' / 100');stat('อาหารในตู้เย็น',needs.food+' มื้อ');stat('Cozy Level',cozyLv());stat('Cozy Score',cozyScore().total);
      const wish=wish167();if(wish)text(N167.wishes[wish].text);const sick=ill168();if(sick){text('ไม่สบาย: '+SK168.kinds[sick.kind].name);if(!sick.med)add('ให้ยา · '+SK168.cure.medPrice+' G','profile:medicine',()=>{giveMed168();openPanel('profile',false);});}
      const bond=q169();stat(LV169.text.lv,bond.lv);text(LV169.bond.unlock[bond.lv]||'ผูกพันกันเต็มที่แล้ว');if(giftReady169())text(LV169.text.giftReady);const personality=type170();text('นิสัย: '+personality.name+' · ชอบ '+likesText171(personality));if(wishKey171())add('อยากได้ '+nameOf170(wishKey171())+' · ดูในร้าน','profile:wish',()=>native(openWish171));const seasonal=season173();if(seasonal)text(seasonal.C.text[seasonal.ok?'good':'bad']);if(xmasOn174()){text(XM174.text.card);if(tree174())text(XM174.text.tree);}
      add('เสื้อผ้าและรูปลักษณ์','profile:wardrobe',()=>native(open254),'person');add('รายละเอียด Cozy และสมุดบ้าน','profile:cozy',()=>native(()=>{J84.tab='cozy';go('journal');}));
    }else if(id==='resources'){
      stat('เงิน',S.player.gold.toLocaleString()+' G');stat('RP',S.home_progress?.renovation_points||0);text('ทรัพยากรและเงื่อนไขการใช้แสดงเพิ่มเติมในเมนูที่เกี่ยวข้อง');add('คลังของ','resources:inventory',()=>navigate('inv'));add('ข้อมูล RP','resources:rp',()=>native(()=>INFO84='rp'));add('ข้อมูลเงิน','resources:gold',()=>native(()=>INFO84='gold'));add('ข้อมูล Cozy','resources:cozy',()=>native(()=>INFO84='cozy'));/* V2.88: the V2.79 Cozy note (level, points to the next, where they come from) */
    }else if(id==='settings'){
      add('เสียง ภาพ ภาษา และชื่อบ้าน','settings:game',()=>native(()=>{SET84=true;INFO84=null;}),'gear');add('เซฟและข้อมูลบ้าน','settings:save',()=>navigate('journal'),'book');add('แจ้งปัญหา / ข้อเสนอแนะ','settings:feedback',()=>native(open198));text('Aqua Life Story '+GAME_VER);
    }else if(id==='world'){
      text(clockSay120());stat('ระดับผู้เล่น',S.player.level);stat('ประสบการณ์',Math.floor(S.player.exp)+' / '+XP_NEED(S.player.level));add('รายละเอียดระดับและสิ่งที่ปลดล็อก','world:level',()=>native(()=>LVSHOW=1));
    }else if(id==='camera'){
      add('ซูมเข้า','camera:in',()=>zoomStep74(1));add('ซูมออก','camera:out',()=>zoomStep74(-1));add('ดูใกล้ / ดูบ้านทั้งหมด','camera:mode',()=>setMode285(CAM285.mode==='close'?'fit':'close'));add('พอดีจอ','camera:fit',()=>{setMode285('fit');R2.z=fitZoom74();clampCam74();});add(S.opt?.wallsUp142?'แสดงผนังเตี้ย':'แสดงผนังสูง','camera:walls',()=>{S.opt.wallsUp142=!S.opt.wallsUp142;save();openPanel('camera',false);});add('ถ่ายภาพบ้าน','camera:photo',()=>native(photoEnter));
    }else if(id==='floors'){
      const home=home70();for(const f of FLOOR_ORDER)if(home.own[f])add(HOME70.floors[f].n,'floor:'+f,()=>native(()=>goFloor(f)),'home');appendMenu(a=>/สวน|ขยาย/.test(a.label));
    }else if(id==='quest'){
      const card=cardState278();if(card){text(card.l1);if(card.l2)text(card.l2);if(card.go&&card.fn)add(card.go,'quest:continue',()=>native(card.fn),'quest');}else text('ยังไม่มีภารกิจที่กำลังติดตาม');add('ดูภารกิจทั้งหมด','quest:all',()=>navigate('quest'));add(state.quest==='expanded'?'ย่อตัวติดตาม':'ขยายตัวติดตาม','quest:fold',()=>{state.quest=state.quest==='expanded'?'collapsed':'expanded';savePreference();closePanel();});add('ซ่อนตัวติดตาม','quest:hide',()=>{state.quest='hidden';savePreference();closePanel();});
    }
    close.focus({preventScroll:true});
  }
  function savePreference(){try{localStorage.setItem(storageKey,JSON.stringify({quest:state.quest}));}catch(_){}}
  function nativeModal(){return !!(SET84||INFO84||LVSHOW||LVQ.length||R2.cat||R2.homeUI||STYLEUI||MOODUI||MENU76||UW254.on||BOOK156.on||VS196.on||SHOW128.on||WKP200.on||UG251.on||FS198.step||CT195.on||BK196.on||P276.on||btns.some(b=>b.ui&&b.w*b.h>80000&&b.h>120));}
  function render(){const visible=homeUiOwns287()&&!nativeModal();root.hidden=!visible;const portrait=visible&&innerHeight>innerWidth;document.body.classList.toggle('ahu-home-portrait',portrait);if(portrait)document.body.style.setProperty('--ahu-world-width',(innerHeight*VW74/H)+'px');if(!visible){if(lastVisible&&state.panel)closePanel(false);lastVisible=false;return;}lastVisible=true;state.native=false;const now=new Date(),clock=now.toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit'}),season=SEASON74.name[season74()],signature=clock+'|'+season+'|'+S.player.level+'|'+S.player.gold+'|'+state.quest;
    if(signature!==lastText){lastText=signature;worldText.replaceChildren(document.createTextNode(clock),el('small',null,season+' · Lv '+S.player.level));money.lastChild.textContent=S.player.gold.toLocaleString();money.setAttribute('aria-label','เงิน '+S.player.gold+' และทรัพยากร');quest.hidden=state.quest==='hidden';quest.lastChild.hidden=state.quest!=='expanded';}
    const card=cardState278();quest.lastChild.textContent=card?.l1||'ภารกิจ';quest.setAttribute('aria-label','ภารกิจ: '+(card?.l1||'เปิดสมุด'));quest.setAttribute('aria-expanded',String(state.panel==='quest'));
    if(Date.now()>=manualToastUntil){toastEl.hidden=!(toastT>0);if(toastT>0&&toastEl.textContent!==toast)toastEl.textContent=toast;}
  }
  root.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;const id=b.dataset.action;if(id==='close'){closePanel();return;}if(id==='back'){const prev=state.history.pop();if(prev)openPanel(prev,false);else closePanel();return;}if(nav.some(n=>n[0]===id)||['world','resources','settings','quest'].includes(id)){state.history=[];if(state.panel===id)closePanel();else openPanel(id,false);return;}const action=registry.get(id);if(action)try{action.run();}catch(error){console.error('Home UI action failed',id,error);note('เปิดเมนูไม่สำเร็จ กรุณาลองอีกครั้ง');}});
  let scrimDown=false;scrim.addEventListener('pointerdown',()=>{scrimDown=true});scrim.addEventListener('click',()=>{const own=scrimDown;scrimDown=false;if(own)closePanel();});/* V2.88: only a tap that starts on the scrim closes the sheet; on a phone the click of the tap that opened it (on her) lands on the new scrim */
  root.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'&&state.panel){e.preventDefault();closePanel();}if(e.key==='Tab'&&state.panel){const items=[...sheet.querySelectorAll('button:not(:disabled)')].filter(b=>!b.hidden),first=items[0],last=items.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});
  // Stop keyboard shortcuts while interacting with the HUD; pointer input outside it remains native.
  root.addEventListener('pointerdown',e=>e.stopPropagation());root.addEventListener('pointerup',e=>e.stopPropagation());
  window.AquaHomeUI={version:'2.87',state,tokens,registry,conditional,open:openPanel,close:closePanel,showCharacter(){if(state.panel!=='profile')openPanel('profile');},render,beginFrame(){if(homeUiOwns287()){conditional.clear();if(MENU76){MENU76=false;openPanel('home');}}},collect(action){if(action.id)conditional.set(action.id,action);},owns:homeUiOwns287};
})();
