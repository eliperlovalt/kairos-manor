# The carving line: a carver's guide (WO-M4)

You carve **one piece** of furniture for Kairos Manor, a voxel country house in England, 1912. The house draws every movable piece twice: a **near** carving on the fine grid, and a **middle** copy the house makes by halving it (a block of 2x2x2 fine cells becomes one middle cell if two or more are filled, in the colour most of them carry). Your piece replaces an old, cruder carving of the same name. It must be clearly finer, read as the thing it is from its outline alone, and keep the old piece's footprint and heights.

## What you write
One file: `depot/fine/<kind>.js`. Nothing else in the repository. Never edit `src/index.html`, never run git, never open a browser.

**Run no browser and no screenshot tool; the no-browser check is your only test.**

Change no file but your own piece, not even for a moment (not the check, not the kit, not _caps.json); if the check needs something, say so in your report.

```js
/* <kind>: one line on what it is and what changed */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('<kind>',F.info('<kind>'),o=>{const k=kit(),W=C.oak;
  // ... k.put(x,y,z,colour,part) / k.box(x0,y0,z0,x1,y1,z1,colour,part) and the F.* parts ...
  return{V:k.V,unit:F.U,size:<the old size>}});
})(PROPS);
```
- Cells: x and z across, y up from the floor (y=0 is the floor cell), the piece's **front faces +z**. One cell is .0575 of a block (a person is about 30 cells tall; a chair seat about 20 cells up).
- `k.put(x,y,z,'#rrggbb',part)`, `k.box(x0,y0,z0,x1,y1,z1,colour,part)`, `k.del(x0,y0,z0,x1,y1,z1)`. Parts: `'b'` body (default), `'seat'` where a figure sits (keep the old seat height), `'flame'` a light that glows at night, `'face'` a picture or clock face.
- Colours: `C.oak C.oakL C.mah C.mahL C.wal C.ebony C.gilt C.giltD C.gold C.brass C.iron C.marble C.damask C.linen C.white C.black C.flame` and any `'#rrggbb'`. Use `F.lite(c,.15)` and `F.dark(c,.2)` for a bead, a shadow or a sunk panel. If the old piece took a colour option (`o.c`, `o.wood`), keep it: `const W=o.c||C.mah`.
- Return `unit:F.U` always. Keep the old `size`, `anchor` ('wall', 'top') and `glow` if it had them.

## The parts kit (`depot/fine/_kit.js`, as `F`)
`F.disc` `F.ring` `F.hoop` `F.ball` (a disc, a ring, a wide hoop in steps, a ball); `F.turn(k,cx,cz,[[y0,y1,r,colour?],...],c)` a turned leg, post, baluster or candlestick; `F.flute` a fluted shaft; `F.cabriole` and `F.sabre` legs (`F.cabrioleLean`, about 55 triangles a leg against 98, for pieces capped at 600 to 900); `F.castor` (`F.castorLean`, 10 against 46); `F.scrollArm`; `F.moulding(k,x0,x1,z0,z1,y,[[dy,outset,colour],...])` a cornice, plinth or table edge; `F.panel` a raised panel; `F.drawer` with a brass handle; `F.finial`; `F.fringe`; `F.folds` drapery; `F.buttoned` and `F.buttonedV` upholstery; `F.cushion`; `F.lamp` a candle-lamp; `F.rod`, `F.chain`; `F.clipTo(mid,V)`. Read the file for the arguments. Use the parts; the house should look made by one hand.

## The bar
The grand piano, the State Bed and the Saloon chandelier set it: a stranger names the piece from its outline; real joinery (turned legs with rings and a foot, mouldings, panels, cushions with piping, folds); the period right; and every detail **paid for**: one colour per fold, long bands rather than single dotted cells, nothing carved where it cannot be seen. Single-cell speckle and checkerboard colouring are the costliest thing you can draw and read as noise: do not.

## The check (run it until it passes)
`node tools/tests/piece_check.js <kind>` prints the near and middle triangles and fails on: over the cap; the middle over half the near (or 2,000 for a centrepiece); the fine and middle boxes not agreeing to one fine cell; the footprint (x, z), the top or the seat height differing from the old piece by more than .12 of a block; a syntax error. `node tools/tests/piece_old.js <kind>` prints the old piece: its box, the fine cell ranges to fill, its seat top, its colours.
- Fill the cell ranges `piece_old.js` gives, so the box matches: the extreme cells on each side must be used by something (a leg, a rail, a cornice).
- If the middle tier halves badly (thin rails vanish, the middle is over half the near), give your own lighter middle carving: build a second, plainer voxel map and return `mid:F.clipTo(M,k.V)` beside `V`.
- Hand in only a piece that passes. In your report give: the file, its near and middle triangles, and three lines on what a stranger sees in it.
