/* chairHall: the carved hall chair, a tall Jacobean-revival chair in dark oak: pierced cresting, finialled uprights, a gilt-on-crimson heraldic back panel, a squab seat, ringed front legs, an H-stretcher; old box kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('chairHall',F.info('chairHall'),o=>{const k=kit(),W=o.c||C.oak,L=F.lite(W,.2),D=F.dark(W,.25),R='#5b2a1a',G=C.gilt;
  /* front legs, turned with rings; back legs square, rising into the uprights */
  for(const cx of[-4.5,5.5])F.turn(k,cx,5.5,[[0,1,1.5],[2,4,1.1],[5,5,1.5,L],[6,10,1.1],[11,12,1.5,L],[13,16,1.5]],W);
  for(const[x0,x1]of[[-6,-4],[5,7]])k.box(x0,0,-6,x1,51,-4,W);
  /* the H-stretcher, two cells thick */
  for(const[x0,x1]of[[-5,-4],[5,6]])k.box(x0,5,-4,x1,6,5,D);
  k.box(-4,5,0,5,6,1,D);
  /* seat frame and squab */
  k.box(-6,14,-6,7,16,7,W);
  F.cushion(k,-5,17,-3,6,19,6,R,G,'seat');
  /* the back: lower rail, panel, upper rail */
  k.box(-3,20,-6,4,22,-4,W);
  k.box(-3,23,-5,4,42,-4,W);
  F.panel(k,'z',-3,-3,4,23,42,R,G);
  for(let y=29;y<=36;y++){k.put(0,y,-3,G);k.put(1,y,-3,G)}for(let x=-2;x<=3;x++){k.put(x,33,-3,G);k.put(x,32,-3,G)}
  k.box(-3,43,-6,4,45,-4,L);
  /* pierced cresting and the top rail */
  for(const x of[-3,0,3])k.box(x,46,-6,x+1,49,-4,W);
  k.box(-6,50,-6,7,51,-4,L);
  k.box(0,52,-6,1,55,-4,L);k.box(-1,52,-6,2,52,-4,L);
  /* finials on the uprights */
  for(const cx of[-5,6])F.finial(k,cx,52,-5,W,L);
  return{V:k.V,unit:F.U,size:[0.8,3.3,0.8]}});
})(PROPS);
