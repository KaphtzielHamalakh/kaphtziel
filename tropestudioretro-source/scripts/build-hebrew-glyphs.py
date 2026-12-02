"""Build colored-mark outlines without disturbing Hebrew shaping.

Requires fonttools==4.60.1 and uharfbuzz==0.52.0. Input: glyph-input.mjs JSON
on stdin. The generated JSON is checked in, so normal npm builds need no Python.
Noto Serif Hebrew and these derived outlines retain the bundled OFL license.
"""
import json, re, sys
from pathlib import Path
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

path=Path('public/fonts/NotoSerifHebrew.ttf')
font=TTFont(path)
glyphs=font.getGlyphSet()
order=font.getGlyphOrder()
face=hb.Face(path.read_bytes())
shaper=hb.Font(face)
shaper.scale=(1000,1000)
out={'asc':font['hhea'].ascent,'desc':font['hhea'].descent,'glyphs':{},'clusters':{}}
for text in json.load(sys.stdin):
    buf=hb.Buffer();buf.add_str(text);buf.guess_segment_properties()
    hb.shape(shaper,buf)
    x=0;placed=[]
    for info,pos in zip(buf.glyph_infos,buf.glyph_positions):
        gid=info.codepoint;name=order[gid]
        if str(gid) not in out['glyphs']:
            pen=SVGPathPen(glyphs);glyphs[name].draw(pen)
            bounds=BoundsPen(glyphs);glyphs[name].draw(bounds)
            cp=re.match(r'uni([0-9A-Fa-f]{4})',name)
            bounds=bounds.bounds or (0,0,0,0)
            out['glyphs'][str(gid)]={'d':pen.getCommands(),'cp':int(cp[1],16) if cp else 0,'cx':round((bounds[0]+bounds[2])/2,2),'cy':round((bounds[1]+bounds[3])/2,2)}
        placed.append([gid,x+pos.x_offset,pos.y_offset])
        x+=pos.x_advance
    out['clusters'][text]=[x,placed]
Path('src/hebrew-glyphs.json').write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')))
print(f"Shaped {len(out['clusters'])} clusters, {len(out['glyphs'])} glyphs",file=sys.stderr)
