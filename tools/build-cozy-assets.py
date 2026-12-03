"""Package generated art; retain originals and alpha. No painted/interpolated poses."""
from PIL import Image
from pathlib import Path
import json, sys, statistics, shutil

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'art/cozy-v1'
OUT.mkdir(parents=True, exist_ok=True)
name, source = sys.argv[1:3]
im = Image.open(source).convert('RGBA')
if Path(source).resolve() != (OUT / (name + '-source.png')).resolve():
    shutil.copyfile(source, OUT / (name + '-source.png'))
cells = []
for row in range(4):
    for col in range(4):
        tile = im.crop((round(col*im.width/4), round(row*im.height/4), round((col+1)*im.width/4), round((row+1)*im.height/4)))
        bbox = tile.getchannel('A').point(lambda a: 255 if a > 32 else 0).getbbox()
        if not bbox: raise ValueError(f'Empty frame {row},{col}')
        cells.append((tile, bbox))
# All sheets use the same source-pixel scale, not per-frame stretching.
scale = 132 / 280 * 1254 / im.height
atlas = Image.new('RGBA', (192*4, 192*4))
metadata = []
for i, (tile, bbox) in enumerate(cells):
    sprite = tile.crop(bbox)
    sprite = sprite.resize((round(sprite.width*scale), round(sprite.height*scale)), Image.Resampling.NEAREST)
    # Register feet, not the bounding box: an extended hand must not slide the body.
    foot_xs = [x for y in range(max(bbox[1],bbox[3]-14),bbox[3]) for x in range(bbox[0],bbox[2]) if tile.getpixel((x,y))[3] > 128]
    foot_x = (min(foot_xs)+max(foot_xs))/2 if foot_xs else (bbox[0]+bbox[2])/2
    if name == 'life' and i >= 12: foot_x=(bbox[0]+bbox[2])/2
    if name == 'equipment': foot_x=tile.width*([.52]*8+[.56,.53,.52,.56,.55,.65,.64,.58])[i]
    px, py = round(96-(foot_x-bbox[0])*scale), 174-sprite.height
    if px < 0 or py < 0: raise ValueError('Frame exceeds cell')
    atlas.alpha_composite(sprite, ((i%4)*192+px, (i//4)*192+py))
    metadata.append({'frame': i, 'sourceBounds': bbox, 'bounds': [px,py,sprite.width,sprite.height], 'foot':[96,174]})
atlas.save(OUT / (name + '.png'))
(OUT / (name + '-frames.json')).write_text(json.dumps(metadata, indent=2))
print(name, im.size, '->', atlas.size, '16 frames, alpha retained')
