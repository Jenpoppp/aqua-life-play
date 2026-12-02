const fs=require('fs'),vm=require('vm'),assert=require('assert');
const code=fs.readFileSync('furniture-clearance.js','utf8');
function state(){return {ON144:false,R2LAY:[['chair',1,2],['tank',5,6]],VIS144:{last:null},r2rectOk:()=>true,skip144:()=>false,vis144:()=>null}}
for(const editing of [false,true]) for(const enabled of [false,true]){
 const s=state();s.ON144=enabled;s.R2={edit:editing};s.vis144=i=>{assert.equal(s.R2LAY[i][1],4);return [1,.3]};vm.createContext(s);vm.runInContext(code,s);assert.equal(s.r2rectOk(0,4,5,1,1),false);assert.deepEqual(s.R2LAY[0],['chair',1,2]);assert.equal(s.ON144,enabled);
}
let s=state();s.r2rectOk=()=>false;s.vis144=()=>{throw Error('must not run')};vm.createContext(s);vm.runInContext(code,s);assert.equal(s.r2rectOk(0,4,5,1,1),false);
s=state();s.vis144=()=>{throw Error('asset failure')};vm.createContext(s);vm.runInContext(code,s);assert.throws(()=>s.r2rectOk(0,4,5,1,1));assert.deepEqual(s.R2LAY[0],['chair',1,2]);
s=state();s.skip144=()=>true;s.vis144=()=>{throw Error('flat and supported items exempt')};vm.createContext(s);vm.runInContext(code,s);assert.equal(s.r2rectOk(0,4,5,1,1),true);
s=state();vm.createContext(s);vm.runInContext(code,s);assert.equal(s.r2rectOk(0,4,5,1,1),true);assert.deepEqual(s.R2LAY[0],['chair',1,2]);
console.log('8 placement validation checks passed');
