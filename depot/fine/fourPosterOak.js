/* fourPosterOak: the carved oak tester bed (Elizabethan/Jacobean "Great Bed"), carved on the fine grid: great cup-and-cover posts on square plinths at the foot, square head posts, a panelled headboard with an arcaded row and a carved frieze, a closed panelled tester with cornice, green valance with gold fringe, curtains tied at the head posts, the bed made up (cream coverlet in long stitched bands, turned-down sheet, two pillows) */
(function(P){const{def,kit,colors:C,fk:F}=P;const lite=F.lite,dark=F.dark,turn=F.turn;
const carve=(o,L)=>{const k=kit(),W=C.oak,WL=C.oakL,WD=dark(C.oak,.28),S=o.c||C.green,SD=dark(S,.22),AU=C.gold,CV='#efe6cf',CVD=dark(CV,.14),WH='#f4f1ea';
  const rect=(x0,x1,z0,z1,y,c,p)=>k.box(x0,y,z0,x1,y,z1,c,p);
  /* foot posts: square plinth, vase, great cup-and-cover bulb (gadrooned), cover, shaft with rings */
  for(const[cx,cz]of[[-19,-33],[20,-33]]){
    k.box(cx-3,0,cz-3,cx+3,5,cz+3,W);k.box(cx-3,5,cz-3,cx+3,5,cz+3,WL);
    turn(k,cx,cz,[[6,6,2.8,WL],[7,9,2.1],[10,10,2.5,WL],[11,16,1.7],[17,17,2.4,WL],[18,19,2.1],[20,21,2.6,WL]],W);
    if(L)turn(k,cx,cz,[[22,29,3]],W);else F.flute(k,cx,cz,22,29,3,W,WL);
    turn(k,cx,cz,[[30,30,2.7,WL],[31,32,2.3],[33,33,2.9,WL],[34,35,2.1],[36,36,2.4,WL],[37,43,1.8],[44,45,2.4,WL],[46,56,1.8],[57,57,2.3,WL]],W)}
  /* head posts: square, banded */
  for(const cx of[-19,20]){const a=cx-2,b=cx+2;k.box(a,0,30,b,57,34,W);k.box(a,0,30,b,3,34,WD);k.box(a,5,30,b,6,34,WL);k.box(a,22,30,b,23,34,WL);k.box(a,40,30,b,41,34,WL);k.box(a,55,30,b,56,34,WL)}
  /* rails: foot rail with three raised panels, side rails, base boards */
  k.box(-15,4,-33,16,12,-32,W);k.box(-15,4,-33,16,5,-32,WL);k.box(-15,12,-33,16,12,-32,WL);for(const x0 of[-14,-4,6])F.panel(k,'z',-34,x0,x0+8,6,11,WD,WL);
  for(const x of[-17,18])k.box(x,4,-29,x+1,12,29,W);
  /* the headboard: sunk panels in a grid, an arcade, a carved frieze, rising to the tester */
  k.box(-16,4,32,17,57,34,W);k.box(-16,4,31,17,5,31,WL);
  for(let i=0;i<4;i++){const x0=-14+8*i;for(const y0 of L?[19,33]:[19,26,33])F.panel(k,'z',31,x0,x0+5,y0,y0+5,WD,WL)}
  for(let x=-16;x<=17;x++)k.put(x,38,31,WL);for(let x=-16;x<=17;x++)k.put(x,50,31,WL);   /* rails between the grid, arcade and frieze */
  if(!L)for(let i=0;i<4;i++){const x0=-14+8*i,cxm=x0+2.5;for(let x=x0;x<=x0+5;x++)for(let y=39;y<=49;y++){const top=45;const inA=y<=top||Math.hypot(x-cxm,y-top)<=3.1;if(!inA)continue;const edge=x===x0||x===x0+5||(y>top&&Math.hypot(x-cxm,y-top)>2.1);k.put(x,y,31,edge?WL:WD)}}   /* the arcade */
  for(let x=-16;x<=17;x++){for(let y=51;y<=56;y++)k.put(x,y,31,y===51||y===56?WL:WD);}
  if(!L)for(let x=-14;x<=16;x+=5){k.put(x,53,31,WL);k.put(x,54,31,WL);k.put(x-1,53,31,WL);k.put(x+1,54,31,WL);k.put(x+1,53,31,WL);k.put(x-1,54,31,WL)}   /* the carved roundels of the frieze */
  /* the tester: panelled and closed, carved frieze, cornice */
  rect(-21,22,-35,34,58,WL);
  for(let y=59;y<=62;y++)k.box(-20,y,-34,21,y,33,W);
  for(const[a,b,c]of[[-20,21,0]]){for(let x=-20;x<=21;x++)for(const z of[-34,33])for(const y of[60,61])k.put(x,y,z,(x+40)%4<2?WD:W);for(let z=-34;z<=33;z++)for(const x of[-20,21])for(const y of[60,61])k.put(x,y,z,L?W:(z+40)%4<2?WD:W)}
  rect(-21,22,-35,34,63,WL);rect(-21,22,-35,34,64,W);rect(-22,23,-36,35,65,WL);rect(-22,23,-36,35,66,W);
  for(let x=-18;x<=19;x++){k.put(x,67,-32,WL);k.put(x,67,31,WL)}for(let z=-32;z<=31;z++){k.put(-18,67,z,WL);k.put(19,67,z,WL)}
  /* the hangings: a short valance with gold fringe, curtains tied at the head posts */
  F.folds(k,'z',-33,-16,17,51,56,S,6,SD);F.folds(k,'x',-19,-30,29,51,56,S,6,SD);F.folds(k,'x',20,-30,29,51,56,S,6,SD);
  if(L){k.box(-16,50,-33,17,50,-33,AU);k.box(-19,50,-30,-19,50,29,AU);k.box(20,50,-30,20,50,29,AU)}else{F.fringe(k,-16,17,-33,50,AU);F.fringe(k,-30,29,-19,50,AU,true);F.fringe(k,-30,29,20,50,AU,true)}
  for(const sg of[1,-1]){const X=t=>sg>0?-17+t:18-t;
    for(let y=22;y<=57;y++){const w=y<=31?3:y<=35?2:4;for(let t=0;t<w;t++)k.put(X(t),y,29,L||t%2?S:SD);if(y===33||y===34)for(let t=0;t<w;t++)k.put(X(t),y,29,AU)}}
  /* the bed made up */
  k.box(-15,9,-30,16,15,30,C.linen,'seat');
  k.box(-18,16,-31,19,17,21,CV,'seat');for(const x of[-18,19])k.box(x,10,-31,x,15,21,CV);k.box(-15,13,-31,16,15,-31,CV);k.box(-18,16,-31,19,16,-31,AU,'seat');
  if(!L)for(const x of[-10,1,12]){for(let z=-30;z<=20;z++)k.put(x,17,z,CVD,'seat')}if(!L)for(const z of[-22,-10,2,14]){for(let x=-17;x<=18;x++)k.put(x,17,z,CVD,'seat')}
  k.box(-17,16,22,18,17,24,'#fbf9f2');
  for(const x0 of[-14,3]){if(L)k.box(x0,16,25,x0+11,19,30,WH);else{k.box(x0,16,25,x0+11,18,30,WH);k.box(x0+1,19,26,x0+10,19,29,WH);for(let x=x0;x<=x0+11;x++){k.put(x,18,25,'#dcd6c4');k.put(x,18,30,'#dcd6c4')}}}
  return k.V};
def('fourPosterOak',F.info('fourPosterOak'),o=>{const V=carve(o,0);return{V,unit:F.U,size:[2.4,3.9,4],mid:F.clipTo(carve(o,1),V)}});
})(PROPS);
