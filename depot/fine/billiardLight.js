/* billiardLight: carved on the fine grid in batch 1b (MOVEABLES, 28 Nov); footprint, box and heights of the old piece kept */
(function(P){const{def,kit,colors:C,fk:F}=P;const BU=F.U,BI=F.info,lite=F.lite,dark=F.dark,dsk=F.disc,turn=F.turn,ball=F.ball,rng2=(k,cx,y,cz,r,c,w)=>F.ring(k,cx,y,cz,r,c,w||1.1),kcut=(k,x,y,z)=>k.del(x,y,z,x,y,z);
def('billiardLight',BI('billiardLight'),o=>{const k=kit(),BR=C.brass,G2='#2f6b3a',H=Math.max(16,(o.h||40)*2);
  k.box(-26,8,0,27,9,1,BR);for(const x of[-25,26])k.box(x,6,0,x,9,1,BR);for(const x of[-18,19])k.box(x,10,0,x,H,0,BR);for(const x of[-18,19])for(let y=12;y<H;y+=6)k.put(x,y,1,BR);
  for(const x of[-17.5,.5,18.5]){k.box(Math.floor(x),6,0,Math.floor(x),7,1,BR);for(let y=0;y<=5;y++){const r=y<1?6.4:y<3?5.4-y*.6:3.4-(y-3)*.9;rng2(k,x,y,.5,r,G2,1.2)}rng2(k,x,0,.5,6.4,lite(G2,.25),1);dsk(k,x,1,.5,2,C.flame,'flame')}   /* three shades, lit within */
  return{V:k.V,unit:BU,anchor:'top'}});
})(PROPS);
