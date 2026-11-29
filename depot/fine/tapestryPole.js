/* tapestryPole: a gilt pole hung proud of the wall above a tapestry, on two iron brackets, with ball finials and rings where the cloth hangs */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('tapestryPole',{label:'Carved pole for a tapestry',room:'with every tapestry',act:'none',wall:true},o=>{const k=kit(),W=o.w||14,H=o.h||22;
  const G=C.gilt,D=C.giltD,I='#2e2e33',y=2*H+43,x0=-2*W-5,x1=2*W+6,B=2*H+41;
  /* the pole: a 2x2 shaft, a darker bead at the middle */
  k.box(x0+3,y,3,x1-3,y+1,4,G);k.box(Math.round((x0+x1)/2)-1,y-1,2,Math.round((x0+x1)/2)+1,y+2,5,D);
  /* finials: a collar and a ball at each end */
  k.box(x0+1,y-1,2,x0+2,y+2,5,D);k.box(x1-2,y-1,2,x1-1,y+2,5,D);
  k.box(x0-1,y-1,2,x0,y+2,5,G);k.box(x1,y-1,2,x1+1,y+2,5,G);
  /* brackets: a wall plate, a strut and a cradle under the pole */
  for(const bx of[Math.round(x0+(x1-x0)/4),Math.round(x1-(x1-x0)/4)]){
    k.box(bx,y-3,0,bx+1,y+4,0,I);k.box(bx,y-2,1,bx+1,y-2,4,I);k.box(bx,y-1,5,bx+1,y,5,I)}
  /* rings: a hanging loop every six cells where the cloth is hung */
  for(let x=-2*W+1;x<=2*W;x+=7){k.box(x,y-1,2,x,y+2,2,D);k.box(x,B,1,x,y-2,1,D)}
  return{V:k.V,unit:F.U,anchor:'wall',size:[(2*W+3)/8.7,(H+22)/8.7,.2]}});
})(PROPS);
