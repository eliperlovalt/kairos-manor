/* blanketChest: a Jacobean-style panelled oak coffer: three fielded front panels in a lighter frame between stiles that run down to short feet, an end panel each side, iron loop handles, a moulded overhanging lid with strap hinges, a brass lock plate and hasp */
(function(P){const{def,kit,colors:C,fk:F}=P;const lite=F.lite,dark=F.dark;
def('blanketChest',F.info('blanketChest'),o=>{const k=kit(),W=C.oak,WL=C.oakL,IR='#2e2e33',BR='#b8913a',WD=dark(W,.3);
  /* carcass */
  k.box(-15,2,-7,16,12,9,W);
  /* four stile feet */
  for(const x0 of[-15,14])for(const z0 of[-7,8]){k.box(x0,0,z0,x0+2,1,z0+2,WL)}
  /* front frame: stiles, muntins, rails in the lighter oak, then the three fields sunk behind a bead */
  k.box(-15,2,10,16,12,10,WL);
  for(const[a0,a1]of[[-12,-6],[-3,4],[7,13]]){
    F.panel(k,'z',10,a0,a1,4,11,WD,lite(WL,.12));
    k.box(a0+1,5,10,a1-1,10,10,WD);
    k.del(a0+1,5,10,a1-1,10,10);k.box(a0+1,5,9,a1-1,10,9,WD)}
  /* end panels, one a side, sunk the same way */
  for(const x of[-15,16]){
    F.panel(k,'x',x,-4,7,4,11,WD,lite(WL,.12));
    k.del(x,5,-3,x,10,6);k.box(x+(x<0?1:-1),5,-3,x+(x<0?1:-1),10,6,WD)}
  /* iron loop handle at each end */
  for(const x of[-16,17]){k.box(x,8,0,x,10,4,IR);k.del(x,9,1,x,9,3)}
  /* lock plate with keyhole, and a hasp up to the lid */
  k.box(0,8,11,1,10,11,BR);k.put(0,9,11,'#1a120c');
  k.box(0,11,11,1,12,11,IR);
  /* the lid: a moulded slab overhanging a little, lighter edge, strap hinges at the back */
  k.box(-16,13,-8,17,13,11,WL,'lid');
  k.box(-16,14,-8,17,15,11,WL,'lid');
  k.box(-15,15,-7,16,15,10,W,'lid');
  for(const x0 of[-11,8])k.box(x0,15,-8,x0+3,15,-3,IR,'lid');
  const m=kit();m.box(-15,0,-7,16,12,10,W);m.box(-12,4,10,13,11,10,WD);m.box(-16,13,-8,17,15,11,WL,'lid');
  return{V:k.V,mid:F.clipTo(m.V,k.V),unit:F.U,size:[1.955,0.92,1.265]}});
})(PROPS);
