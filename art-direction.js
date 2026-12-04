/* Aqua Life Story: shared visual contract. Rendering only; never writes player state. */
(() => {
  'use strict';
  const query=new URLSearchParams(location.search);
  const specification={
    version:'2.86', name:'High-Detail Cozy Isometric Pixel Art',
    genre:'Premium 2.5D Life Simulation', renderer:'HTML5 Canvas 2D',
    projection:{ratio:'2:1',tileWidth:16,tileHeight:8,artScale:3},
    character:{proportion:'chibi',headToBody:2.75,logicalHeight:42,atlasCell:192},
    lighting:{keyDirection:'upper-left',castDirection:'lower-right',warmLocalLights:true},
    palette:{cream:'#f3e5c7',ivory:'#fff6dc',oak:'#a87848',walnut:'#79583b',
      sage:'#8fa27a',leaf:'#4f7254',teal:'#438c89',water:'#2b6971',coral:'#cb8264',shadow:'#394b58'},
    phases:{
      dawn:{reflection:'#ffd6ae',ambient:'#bb98ab',alpha:.055},
      day:{reflection:'#f9f3d4',ambient:'#e2e7d2',alpha:.045},
      golden:{reflection:'#ffc788',ambient:'#e6ae7a',alpha:.065},
      dusk:{reflection:'#d9c4e3',ambient:'#8b83a4',alpha:.045},
      night:{reflection:'#b7d3e6',ambient:'#465773',alpha:.035}
    },
    seasons:{spring:['#a5b889','#e4b5ad'],summer:['#7f9e69','#e8d8a5'],
      autumn:['#b77c51','#d6a265'],winter:['#d3e0df','#8da9ad']},
    layers:['ground','contact-shadow','furniture-back','water-and-fish','resident','furniture-front','ambient-effects','ui'],
    releaseStatus:'playable-art-direction-pass', enabled:query.get('cozy')!=='0'
  };
  function freeze(o){Object.values(o).forEach(v=>{if(v&&typeof v==='object')freeze(v)});return Object.freeze(o);}
  window.AquaArtDirection=freeze(specification);
  // The owner requested Christmas furniture year-round. Purchase prices are retained.
  if(typeof festOpen85==='function')festOpen85=()=>true;
  if(!specification.enabled)return;
  // Keep the existing water, caustics and fish renderer. This reflection uses the
  // same simulation clock and phase as room lighting, inside the existing pond clip.
  if(typeof sheen92==='function'){
    const previous=sheen92;
    sheen92=function(ctx,day){
      previous(ctx,day);
      const phase=typeof phase120==='function'?phase120():(day?'day':'night');
      const tone=specification.phases[phase]||specification.phases.day;
      const reduced=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
      const time=reduced?0:T0;
      ctx.save();ctx.fillStyle=tone.reflection;ctx.globalAlpha=tone.alpha;
      for(let i=0;i<5;i++){
        const xx=Math.round(PC.cx-PC.rx*.58+i*PC.rx*.22+Math.sin(time*.45+i)*3);
        const yy=Math.round(PC.cy-PC.ry*.42+i*3);
        ctx.fillRect(xx,yy,Math.max(4,Math.round(PC.rx*(.11-i*.012))),1);
      }
      ctx.restore();
    };
  }
})();
