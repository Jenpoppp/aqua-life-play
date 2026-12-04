const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
function load(search){
  const context={URLSearchParams,location:{search},window:{},bw139:()=>7,fishT139:()=>8,homeNav:()=>[['decorate',()=>{}]],dRoom2:()=>{},scene:'home',R2:{edit:false}};
  vm.runInNewContext(fs.readFileSync('cozy-atmosphere.js','utf8'),context);return context;
}
const plain=load('?cozy=0');assert.equal(plain.bw139(),7);assert.equal(plain.window.AquaCozyMotion,undefined);
const ctx=load(''),{bodyWave,turnStep}=ctx.window.AquaCozyMotion;
for(let p=0;p<Math.PI*2;p+=.1){
  assert.equal(Math.abs(bodyWave(10,100,30,p)),0,'head stays fixed');
  assert.ok(Math.abs(bodyWave(100,100,30,p))<=30*.065,'tail remains bounded');
  assert.ok(Math.abs(bodyWave(60,100,30,p)-bodyWave(60,100,30,p+.001))<.01,'no phase jumps');
}
assert.equal(bodyWave(1,0,30,0),0);
const state={side:1,from:1,progress:null};
const frames=Array.from({length:40},()=>turnStep(state,-1,1/60));
assert.equal(frames[0][0],1);assert.equal(frames.at(-1)[0],-1);
assert.equal(state.progress,null);assert.ok(frames.every(([,width])=>width>=.2&&width<=1));
assert.equal(frames.slice(1).filter((f,i)=>f[0]!==frames[i][0]).length,1,'one sign change per turn');
assert.ok(frames.some(([,width])=>width<.3),'turn visibly narrows');
assert.equal(turnStep(state,.01,1/60)[0],-1,'near-zero velocity does not flip');
assert.equal(ctx.homeNav().length,0,'old home banner suppressed');
ctx.R2.edit=true;assert.equal(ctx.homeNav().length,1,'editor navigation retained');
console.log('PASS: default-on and explicit fallback isolation, fixed head, bounded continuous tail, smooth turn and navigation isolation');
