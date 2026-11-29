/* ---------------- the fine parts kit (WO-M4, 29 Nov): parts lifted from the grand piano, the State Bed and the Saloon chandelier, for every piece of the carving line ----------------
   Every piece in depot/fine/<kind>.js is carved on the fine grid (P.PU2, .0575 a cell, the figures' grain) and assembled from these parts, so the house looks made by one hand.
   Read as P.fk inside a piece: (function(P){const{def,kit,colors:C,fk:F}=P; def('<kind>', ...)})(PROPS);
   Coordinates are fine cells: y up from the floor, front faces +z. A centre given as cx=.5 sits on a cell's middle. Parts never touch src/index.html; fine_sync.py embeds them. */
(function(P){
const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]},xh=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const F={U:P.PU2,
  /* colour: a tone lighter or darker, for a bead, a shadowed fold or a sunk panel */
  lite:(h,f)=>xh(hx(h).map(v=>v+(255-v)*f)),dark:(h,f)=>xh(hx(h).map(v=>v*(1-f))),
  /* the old piece's info, to keep its label, room, act and size: def(kind,F.info(kind),...) */
  info:n=>Object.assign({},P.info[n]||{}),
  /* a flat disc of radius r at height y */
  disc:(k,cx,y,cz,r,c,p)=>{for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++)for(let z=Math.floor(cz-r);z<=Math.ceil(cz+r);z++)if(Math.hypot(x-cx,z-cz)<=r+.01)k.put(x,y,z,c,p)},
  /* a ring (a hoop seen from above) of radius r and width w */
  ring:(k,cx,y,cz,r,c,w,p)=>{w=w||1.3;for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++)for(let z=Math.floor(cz-r);z<=Math.ceil(cz+r);z++){const d=Math.hypot(x-cx,z-cz);if(d<=r+.01&&d>r-w)k.put(x,y,z,c,p)}},
  /* a wide hoop drawn in q-cell steps (2 near, 4 to 8 for a middle tier): the same circle with a half or less of the stair-steps; a 6-block hoop costs about 1,200 triangles at q=2 */
  hoop:(k,cx,y,cz,r,c,q,th)=>{q=q||2;th=th||2;for(let X=Math.floor((cx-r-q)/q);X<=Math.ceil((cx+r+q)/q);X++)for(let Z=Math.floor((cz-r-q)/q);Z<=Math.ceil((cz+r+q)/q);Z++){const d=Math.hypot(X*q+q/2-cx,Z*q+q/2-cz);if(Math.abs(d-r)<=q*.62)for(let x=X*q;x<X*q+q;x++)for(let z=Z*q;z<Z*q+q;z++)for(let t=0;t<th;t++)k.put(x,y+t,z,c)}},
  /* a ball (a knob, an orb, a glass drop); fn(x,y,z) may colour it */
  ball:(k,cx,cy,cz,r,c)=>{for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++)for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)for(let z=Math.floor(cz-r);z<=Math.ceil(cz+r);z++)if(Math.hypot(x-cx,y-cy,z-cz)<=r+.01)k.put(x,y,z,typeof c==='function'?c(x,y,z):c)},
  /* a turned post on the lathe: prof is rows [y0,y1,radius,colour?]; the piano's legs, the bed's posts, a baluster, a candlestick */
  turn:(k,cx,cz,prof,c,p)=>{for(const[y0,y1,r,cc]of prof)for(let y=y0;y<=y1;y++)F.disc(k,cx,y,cz,r,cc||c,p)},
  /* a fluted shaft: a turned column with vertical flutes cut in a second tone (the State Bed's posts) */
  flute:(k,cx,cz,y0,y1,r,c,c2)=>{for(let y=y0;y<=y1;y++)for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++)for(let z=Math.floor(cz-r);z<=Math.ceil(cz+r);z++){const d=Math.hypot(x-cx,z-cz);if(d>r+.01)continue;const a=Math.atan2(z-cz,x-cx);k.put(x,y,z,d>r-.9&&Math.floor((a+Math.PI)/(Math.PI/4))%2?c2:c)}},
  /* the lean cabriole (WO-M5): the same S in four straight boxes (a knee swelling out toward (dx,dz), a shank, an ankle drawn in, a pad foot), about 55 triangles
     a leg against about 100 for F.cabriole: use it on pieces capped at 600 to 900 */
  cabrioleLean:(k,x,z,h,dx,dz,c,w)=>{w=w||2;const a=Math.round(h*.68),b=Math.round(h*.3);k.box(x,a,z,x+w-1,h-1,z+w-1,c);k.box(x+dx,b+1,z+dz,x+dx+w-1,a-1,z+dz+w-1,c);k.box(x,2,z,x+w-1,b,z+w-1,c);k.box(x-(dx<0?1:0),0,z-(dz<0?1:0),x+w-(dx<0?1:0),1,z+w-(dz<0?1:0),c)},
  /* a cabriole leg (Queen Anne, Georgian): w cells square, h tall, the knee swelling out toward (dx,dz) and the ankle drawn in, on a pad foot */
  cabriole:(k,x,z,h,dx,dz,c,w)=>{w=w||2;for(let y=0;y<h;y++){const t=y/(h-1),o=Math.round(Math.sin(t*Math.PI*1.1-.2)*1.6),ww=y<2?w+1:t>.75?w+1:w;for(let a=0;a<ww;a++)for(let b=0;b<ww;b++)k.put(x+a+dx*o-(y<2?(dx>0?0:dx<0?1:0):0),y,z+b+dz*o-(y<2?(dz>0?0:dz<0?1:0):0),c)}},
  /* a sabre leg (Regency): a slender leg sweeping out at the foot toward (dx,dz) */
  sabre:(k,x,z,h,dx,dz,c,w)=>{w=w||2;for(let y=0;y<h;y++){const o=Math.round(Math.pow(1-y/h,2)*3);for(let a=0;a<w;a++)for(let b=0;b<w;b++)k.put(x+a+dx*o,y,z+b+dz*o,c)}},
  /* a brass castor under a leg (two stepped discs, about 46 triangles); F.castorLean is one 2x2x2 block, 10 */
  castorLean:(k,x,z,c)=>k.box(x,0,z,x+1,1,z+1,c||'#b8913a'),
  castor:(k,cx,cz,c)=>{F.disc(k,cx,0,cz,1.2,c||'#b8913a');F.disc(k,cx,1,cz,1.6,c||'#b8913a')},
  /* a scrolled arm (sofa, armchair): along z from z0 to z1 at x, rising from y0 to the top y1, the front rolled outward toward sx (-1 or 1) */
  scrollArm:(k,x,z0,z1,y0,y1,sx,c,c2)=>{for(let z=z0;z<=z1;z++)for(let y=y0;y<=y1;y++)k.put(x,y,z,c);for(let z=z0;z<=z1;z++){k.put(x+sx,y1,z,c);k.put(x+sx,y1-1,z,c2||c)}for(let y=y0;y<=y1;y++)k.put(x+sx,y,z1,c2||c);k.put(x+2*sx,y1-1,z1,c2||c)},
  /* a moulding round a rectangle by profile: rows [dy, outset, colour] from y up (a cornice, a plinth, a table's edge) */
  moulding:(k,x0,x1,z0,z1,y,prof)=>{for(const[dy,o,c]of prof){for(let x=x0-o;x<=x1+o;x++){k.put(x,y+dy,z0-o,c);k.put(x,y+dy,z1+o,c)}for(let z=z0-o;z<=z1+o;z++){k.put(x0-o,y+dy,z,c);k.put(x1+o,y+dy,z,c)}}},
  /* a raised panel on a face: axis 'z' is a face at fixed z spanning x a0..a1, 'x' a face at fixed x spanning z; a frame in c2 round a field in c */
  panel:(k,axis,fixed,a0,a1,y0,y1,c,c2)=>{for(let a=a0;a<=a1;a++)for(let y=y0;y<=y1;y++){const edge=a===a0||a===a1||y===y0||y===y1;const cc=edge?c2:c;if(axis==='z')k.put(a,y,fixed,cc);else k.put(fixed,y,a,cc)}},
  /* a drawer front with a brass handle in the middle (axis and fixed as panel) */
  drawer:(k,axis,fixed,a0,a1,y0,y1,c,c2,h)=>{F.panel(k,axis,fixed,a0,a1,y0,y1,c,c2);const m=Math.round((a0+a1)/2),ym=Math.round((y0+y1)/2),o=axis==='z'?(fixed>0?1:-1):(fixed>0?1:-1);for(const d of[-1,0,1]){if(axis==='z')k.put(m+d,ym,fixed+o,h||'#b8913a');else k.put(fixed+o,ym,m+d,h||'#b8913a')}},
  /* an urn finial on a post top at y (the State Bed's) */
  finial:(k,cx,y,cz,c,c2)=>F.turn(k,cx,cz,[[y,y,1.5,c],[y+1,y+2,1.1,c2],[y+3,y+4,1.5,c],[y+5,y+5,.6,c2]]),
  /* a fringe of tassels along x (or z if alongZ) at height y: every other cell hangs a cell lower */
  fringe:(k,a0,a1,fixed,y,c,alongZ)=>{for(let a=a0;a<=a1;a++){if(alongZ){k.put(fixed,y,a,c);if(a%2===0)k.put(fixed,y-1,a,c)}else{k.put(a,y,fixed,c);if(a%2===0)k.put(a,y-1,fixed,c)}}},
  /* drapery in folds on a plane (axis 'z' at fixed z across x, 'x' at fixed x across z), from y0 to y1: one colour a fold, period cells wide (6 to 8 keeps it light; 4 is closer, dearer) */
  folds:(k,axis,fixed,a0,a1,y0,y1,c,period,deep)=>{period=period||8;const d=deep||F.dark(c,.15);for(let a=a0;a<=a1;a++)for(let y=y0;y<=y1;y++){const cc=((a+400)%period)<period/2?c:d;if(axis==='z')k.put(a,y,fixed,cc);else k.put(fixed,y,a,cc)}},
  /* buttoned upholstery on a horizontal field: a button every step cells in a darker tone (on a seat: p 'seat') */
  buttoned:(k,x0,x1,z0,z1,y,c,step,p)=>{step=step||4;const b=F.dark(c,.35);for(let x=x0;x<=x1;x++)for(let z=z0;z<=z1;z++)k.put(x,y,z,(x-x0)%step===step>>1&&(z-z0)%step===step>>1&&x>x0&&x<x1&&z>z0&&z<z1?b:c,p)},
  /* buttoned upholstery on a vertical face (a chair back): axis and fixed as panel */
  buttonedV:(k,axis,fixed,a0,a1,y0,y1,c,step)=>{step=step||4;const b=F.dark(c,.35);for(let a=a0;a<=a1;a++)for(let y=y0;y<=y1;y++){const cc=(a-a0)%step===step>>1&&(y-y0)%step===step>>1&&a>a0&&a<a1&&y>y0&&y<y1?b:c;if(axis==='z')k.put(a,y,fixed,cc);else k.put(fixed,y,a,cc)}},
  /* a cushion: a box with its top edges piped in a second tone */
  cushion:(k,x0,y0,z0,x1,y1,z1,c,pipe,p)=>{k.box(x0,y0,z0,x1,y1,z1,c,p);if(pipe){for(let x=x0;x<=x1;x++){k.put(x,y1,z0,pipe,p);k.put(x,y1,z1,pipe,p)}for(let z=z0;z<=z1;z++){k.put(x0,y1,z,pipe,p);k.put(x1,y1,z,pipe,p)}}},
  /* a candle-lamp: a drip pan, a candle and its flame (the 'flame' part lights at dusk with the house's chandeliers), and a glass drop under the pan */
  lamp:(k,x,y,z,o)=>{o=o||{};const pan=o.pan||'#9c7a1c',cn=o.candle||'#f3ead2';if(o.pan!==false)F.disc(k,x+.5,y,z+.5,o.r||2.2,pan);k.box(x,y+1,z,x,y+(o.h||5),z,cn);k.box(x,y+(o.h||5)+1,z,x,y+(o.h||5)+2,z,P.colors.flame,'flame');if(o.drop)k.box(x,y-4,z,x,y-1,z,o.drop)},
  /* a chain or a rod hanging from y1 down to y0, a knop every step cells */
  rod:(k,cx,cz,y0,y1,c,c2,r,step)=>{r=r||2;step=step||0;for(let y=y0;y<=y1;y++){const kn=step&&(y-y0)%step<2;F.disc(k,cx,y,cz,kn?r+1:r,kn&&c2?c2:c)}},
  chain:(k,x,z,y0,y1,c)=>{for(let y=y0;y<=y1;y++){if((y-y0)%3===2)continue;k.put(x,y,z,c);if((y-y0)%6<3)k.put(x+1,y,z,c);else k.put(x,y,z+1,c)}},
  /* keep a middle carving inside the near carving's box (the rule pinst_test holds every recarved kind to): call on r.mid before returning */
  clipTo:(M,V)=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;for(const v of V.values()){x0=Math.min(x0,v[0]);x1=Math.max(x1,v[0]);y0=Math.min(y0,v[1]);y1=Math.max(y1,v[1]);z0=Math.min(z0,v[2]);z1=Math.max(z1,v[2])}for(const[key,v]of M)if(v[0]<x0||v[0]>x1||v[1]<y0||v[1]>y1||v[2]<z0||v[2]>z1)M.delete(key);return M}
};
P.fk=F;
})(PROPS);
