const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let selected='r01';
const context={
  URLSearchParams, location:{search:'?cozy=1'},window:{},Image:class{},
  live253:()=>false,front151:()=>['original'],rid256:()=>selected,img256:()=>null,head154:()=>null,
  R2:{ox:0,oy:0},R2LAY:[['aquarium',0,0,0]],
  r2box:item=>({x:20,y:30,w:60,h:80,fl:!!item[3]}),r2screen:()=>({x:10,y:20,z:2}),
  grid129:()=>({}),free129:()=>true
};
vm.runInNewContext(fs.readFileSync('cozy-character.js','utf8'),context);
const api=context.window.AquaCozy;
assert.equal(api.clipFrame('drink',0,-1).frame,4,'actions start at anticipation');
assert.equal(api.clipFrame('drink',1,-1).phase,'work');
assert.equal(api.clipFrame('drink',3,.1).phase,'end','deadline schedules recovery');
assert.equal(api.clipFrame('sit',10,-1).frame,3,'sitting holds its settled pose');
for(const name of Object.keys(api.art.clips))for(let t=0;t<30;t+=.037){
  const f=api.clipFrame(name,t,-1);assert.ok(Number.isInteger(f.frame)&&f.frame>=0&&f.frame<16,name);
  assert.ok(api.art.sheets[f.sheet],name+' sheet exists');
}
const left=api.point(['armchair',0,0,0],[.3,.6]),right=api.point(['armchair',0,0,1],[.3,.6]);
assert.equal(left.y,right.y,'rotation preserves seat height');
assert.ok(Math.abs((left.x+right.x)/2-(10+(20+30)*2))<1e-9,'mirror uses sprite center');
assert.ok(context.front151(0).every(Number.isFinite),'tank approach yields world coordinates');
selected='r02';assert.equal(context.front151(0)[0],'original','other resident paths unchanged');
for(const file of Object.values(api.art.sheets))assert.ok(fs.existsSync(file),file);
const manifest={version:1,projection:'isometric 2:1',resident:'r01',...api.art};
if(process.argv.includes('--write-manifest'))fs.writeFileSync('art/cozy-v1/manifest.json',JSON.stringify(manifest,null,2)+'\n');
else assert.deepEqual(JSON.parse(fs.readFileSync('art/cozy-v1/manifest.json','utf8')),JSON.parse(JSON.stringify(manifest)),'manifest matches runtime contacts');
console.log('PASS: clip start/work/end, frame bounds, mirrored seat contact, valid tank approach, fallback and asset files');
