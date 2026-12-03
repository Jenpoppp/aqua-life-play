// Export existing room art losslessly, without repainting or changing the live room.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),source=fs.readFileSync(path.join(root,'index.html'),'utf8');
const keys=['floor','wallL','wallC','wallR','sofa','sofa_cream','armchair','armchair_sage','dining_chair','office_chair','stool','table','dining_round','coffee_table','bed','bed_quilt','daybed','nightstand','wardrobe','bookcase','bookshelf_plant','kitchen_corner','counter','stove','sink','fridge','toilet','bathtub','washer','monstera','plant_big','aquarium','floor_lamp','lamp_brass'];
const manifest=[];
for(const key of keys){
  const matches=[...source.matchAll(new RegExp('\\b'+key+':"data:image/(webp|png);base64,([A-Za-z0-9+/=]+)"','g'))];
  for(let n=0;n<matches.length;n++){
    const m=matches[n],bytes=Buffer.from(m[2],'base64'),hash=crypto.createHash('sha256').update(bytes).digest('hex').slice(0,12);
    const layer=key==='floor'?'floor':key.startsWith('wall')?'walls':'furniture';
    const relative=`art/cozy-v1/room/${layer}/${key}-${hash}.${m[1]}`,dest=path.join(root,relative);
    fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,bytes);
    manifest.push({id:key,layer,path:relative,sourceOccurrence:n,sourceOffset:m.index,bytes:bytes.length});
  }
}
fs.writeFileSync(path.join(root,'art/cozy-v1/room-assets.json'),JSON.stringify({note:'Lossless exports of existing embedded variants. Source occurrence is not a claim of active runtime selection; R2SPR determines that. Character art is new; room art is retained.',assets:manifest},null,2)+'\n');
console.log(`Exported ${manifest.length} room art variants across floor, walls and furniture.`);
