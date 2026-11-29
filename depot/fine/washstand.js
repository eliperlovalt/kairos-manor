/* washstand: a Victorian marble-topped mahogany washstand on fine cells: a veined white marble top with a raised splashback, a frieze drawer with brass knobs, four turned legs and a low undershelf, a china ewer standing in a banded basin, and a soap dish */
(function(P){const{def,kit,colors:C,fk:F}=P;const lite=F.lite,dark=F.dark;
def('washstand',F.info('washstand'),o=>{const k=kit(),W=o.c||'#6b4226',WL=lite(W,.18),WD=dark(W,.25),M='#e8e4dc',MV='#a9a8ae',MV2='#c4c2c4',CH='#f4f1ea',BAND='#2f4f86',BR='#b8913a';
  /* four turned legs: foot, ring, vase, neck, square block under the frieze */
  for(const[cx,cz]of[[-8.5,-3.5],[9.5,-3.5],[-8.5,5.5],[9.5,5.5]]){
    F.turn(k,cx,cz,[[0,1,1.5],[2,5,1.1],[6,7,1.6,WL],[8,11,1.2],[12,13,1.6]],W);
    k.box(Math.floor(cx),14,Math.floor(cz),Math.floor(cx)+1,19,Math.floor(cz)+1,W)}
  /* the low undershelf, its front edge beaded, with a stretcher rail behind */
  k.box(-8,5,-4,9,6,6,W);k.box(-8,6,6,9,6,6,WL);
  /* the frieze: apron rails and a drawer in the middle with two brass knobs */
  k.box(-9,14,-4,10,19,-3,W);k.box(-9,14,5,10,19,6,W);k.box(-9,14,-4,-8,19,6,W);k.box(9,14,-4,10,19,6,W);
  
  
  F.drawer(k,'z',7,-6,7,15,18,W,WL,BR);
  F.panel(k,'z',6,-9,-7,15,18,WD,WL);F.panel(k,'z',6,8,10,15,18,WD,WL);
  for(const x of[-3,4]){k.put(x,16,8,BR);k.put(x,17,8,BR)}
  /* the top: marble slab over a moulded mahogany bed, two long grey veins */
  
  k.box(-10,20,-5,11,21,7,M);
  for(let i=0;i<20;i++){const x=-9+i;k.put(x,21,Math.round(5-i*.55+Math.sin(i*.6)),MV)}
  for(let i=0;i<14;i++){const x=-2+i;k.put(x,21,Math.round(-3+i*.45),MV2)}
  /* the splashback: a raised marble panel with a bevelled head, a tiled panel on the wall side */
  k.box(-10,22,-6,11,29,-5,M);k.box(-9,30,-6,10,30,-5,M);
  
  for(let i=0;i<10;i++)k.put(1+i,28-Math.round(i*.25),-5,MV2);
  /* the basin: a wide white bowl, banded, a darker pool inside */
  const bx=-1.5,bz=1.5;
  F.disc(k,bx,24,bz,5.5,CH);F.disc(k,bx,25,bz,6.5,CH);
  F.ring(k,bx,25,bz,6.5,BAND,1.2);
  F.disc(k,bx,25,bz,4.8,'#d9dfe2');
  /* the ewer: a foot, a swelling body, a banded shoulder, a neck, a flared lip, a spout and a loop handle */
  const jx=-1.5,jz=1.5;
  F.turn(k,jx,jz,[[26,26,2.6],[27,27,3.2],[28,30,3.3],[31,31,3],[32,32,2.6,BAND],[33,33,2],[34,34,2.4],[35,35,2.9]],CH);
  
  k.box(-5,34,3,-4,35,3,CH);k.put(-5,35,4,CH);      /* the spout, front-left of the lip */
  for(const y of[28,29,30,31,32,33])k.put(2,y,2,CH);k.put(1,34,2,CH);k.put(2,28,2,CH);k.put(3,29,2,CH);k.put(3,30,2,CH);k.put(3,31,2,CH);k.put(2,32,2,CH);   /* the handle */
  /* the soap dish: a small round dish and a bar of soap */
  F.disc(k,8,22,4.5,2.2,CH);F.ring(k,8,23,4.5,2.2,BAND,1);k.box(7,23,4,9,23,5,'#efe3c4');
  return{V:k.V,unit:F.U,size:[1.3,2,.8]}});
})(PROPS);
