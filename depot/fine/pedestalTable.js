/* pedestalTable: the Regency tilt-top round table on fine cells: a moulded mahogany top (a pale bead under a thicker rim), a vase-turned column with rings, a tripod of outswept sabre legs on brass paw castors, a small lace doily */
(function(P){const{def,kit,colors:C,fk:F}=P;const lite=F.lite,dark=F.dark;
def('pedestalTable',F.info('pedestalTable'),o=>{const k=kit(),W=o.wood||C.mah,WL=C.mahL,cx=.5,cz=.5;
  /* the top: a bead beneath, a rim two cells thick, one ring of the lighter tone round the edge */
  F.disc(k,cx,17,cz,13.3,WL);F.disc(k,cx,18,cz,14.5,W);F.disc(k,cx,19,cz,14.5,W);F.ring(k,cx,19,cz,14.5,WL,1.2);
  F.disc(k,cx,16,cz,3,dark(W,.2));   /* the cradle under the top, where it tilts */
  /* the column: collar, vase swelling, rings, neck, and a ball at the foot */
  F.turn(k,cx,cz,[[15,15,3.6,WL],[14,14,3.2],[12,13,2.2],[10,11,3.4],[8,9,4.2],[7,7,4.2,WL],[6,6,3.4],[5,5,2.4],[4,4,2.8,WL],[3,3,1.8]],W);
  /* three sabre legs sweeping out from the foot of the column to brass castors */
  for(let i=0;i<3;i++){const a=i/3*Math.PI*2+Math.PI/2;
    for(let y=2;y<=6;y++){const t=(6-y)/4,r=2+t*t*9.5+t*1.5;F.disc(k,cx+Math.cos(a)*r,y,cz+Math.sin(a)*r,y>4?.9:.6,W)}
    
    F.castor(k,cx+Math.cos(a)*12,cz+Math.sin(a)*12)}
  F.disc(k,cx,20,cz,3,'#f4f1ea');   /* the lace doily, its edge in a second white */
  return{V:k.V,unit:F.U,size:[1.7,1.1,1.7]}});
})(PROPS);
