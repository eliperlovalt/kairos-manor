/* windsor: the English bow-back Windsor armchair in elm and ash, carved fine: a thick saddled elm seat with a rounded front edge, splayed turned legs with an H-stretcher, a hoop bow filled with spindles round a pierced vase splat, arms on turned supports; old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('windsor',F.info('windsor'),o=>{const k=kit(),W='#8a5a32',D=F.dark(W,.28),L=F.lite(W,.12);
  /* splayed legs: 2x2, turned rings in the dark tone, foot out to the box edge */
  const legs=[[-5,5,-1,1],[5,5,1,1],[-5,-5,-1,-1],[5,-5,1,-1]];
  for(const[tx,tz,sx,sz]of legs){for(const[y0,y1,o,c]of[[0,2,3,W],[3,4,2,D],[5,9,2,W],[10,10,1,D],[11,13,1,W]]){const x=tx+sx*o,z=tz+sz*o;k.box(x,y0,z,x+1,y1,z+1,c)}}
  /* H-stretcher: side rails and a cross rail, one run each */
  k.box(-7,5,-3,-7,5,3,D);k.box(8,5,-3,8,5,3,D);k.box(-7,5,0,8,5,0,D);
  /* the saddled elm seat: two cells thick, front edge and corners rounded, a darker saddle dip */
  for(let x=-6;x<=7;x++)for(let z=-6;z<=7;z++){const cx=Math.min(x+6,7-x),cz=Math.min(z+6,7-z);if(cx+cz<1)continue;k.put(x,14,z,D,'seat');k.put(x,15,z,W,'seat')}
  for(let x=-5;x<=6;x++)k.put(x,15,7,W,'seat');
  /* the arm supports: short turned posts */
  for(const x of[-6,6]){k.box(x,16,3,x+1,23,4,W)}
  /* the arms: a flat rail curving round to the bow, front ends rolled */
  for(const[x0,x1]of[[-7,-5],[6,8]]){k.box(x0,24,-5,x1,25,3,W);k.box(x0+(x0<0?0:1),24,4,x1-(x0<0?1:0),25,4,W)}
  /* the bow: sides to the shoulder, then straight runs closing the hoop */
  for(const x of[-6,7]){const s=x<0?1:-1;k.box(x,16,-6,x,29,-5,W)}
  k.box(-5,30,-6,-5,32,-5,W);k.box(6,30,-6,6,32,-5,W);
  k.box(-4,33,-6,-4,35,-5,W);k.box(5,33,-6,5,35,-5,W);
  k.box(-3,36,-6,-3,38,-5,W);k.box(4,36,-6,4,38,-5,W);
  k.box(-2,38,-6,3,39,-5,W);
  /* spindles every other cell, rising to the hoop */
  for(const x of[-4,-2,3,5]){const t=Math.abs(x+.5)>3.5?32:Math.abs(x+.5)>2.5?35:37;k.box(x,16,-5,x,Math.min(t,x<-3||x>4?31:34),-5,D)}

  /* the pierced vase splat: foot, waist, a wheel with a hole, neck */
  k.box(-1,16,-5,2,17,-5,W);k.box(0,18,-5,1,20,-5,W);k.box(-2,21,-5,3,29,-5,W);k.box(-1,22,-5,2,28,-5,W);
  k.box(0,24,-5,1,26,-5,D);k.box(0,30,-5,1,37,-5,W);k.box(-1,30,-5,2,31,-5,W);
  /* seat shoulder rail tying the bow to the seat */
  k.box(-6,16,-6,7,16,-5,W);
  /* a plainer middle: legs, seat, a solid shaped back slab, arms */
  const m=kit();
  for(const[tx,tz,sx,sz]of legs){const fx=tx+sx*3,fz=tz+sz*3;m.box(tx,3,tz,tx+1,13,tz+1,W);m.box(fx,0,fz,fx+1,2,fz+1,W)}
  m.box(-6,14,-6,7,15,7,W,'seat');
  m.box(-6,16,-6,7,29,-5,W);m.box(-5,30,-6,6,35,-5,W);m.box(-3,36,-6,4,39,-5,W);
  m.box(-7,24,-5,-5,25,4,W);m.box(6,24,-5,8,25,4,W);
  m.box(-6,16,3,-5,23,4,W);m.box(6,16,3,7,23,4,W);
  m.box(-7,5,-3,8,5,0,D);

  return{V:k.V,mid:F.clipTo(m.V,k.V),unit:F.U,size:[1,2.2,1]}});
})(PROPS);
