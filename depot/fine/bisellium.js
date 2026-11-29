/* bisellium, Kairos's chair: refined on the fine grid in its old outline (MOVEABLES, 28 Nov; the stills His Grace saw) */
(function(P){const{def,kit,colors:C,fk:F}=P;const HI=F.info,HU2=F.U;

/* Kairos's chair, the Bisellium: the old carving cell for cell (so its outline is the old one exactly), then the finer work cut into it: the marble dais with a moulded edge and a groove,
   the damask step with gold piping, the gilt base with sunk panels and paw feet, the seat cushion piped and buttoned, scrolled arm ends, the back framed with a gold bead and a gilt
   cartouche on the damask, the cresting picked out in gold and gilt; nothing added beyond the old cells */
const OLD=P.build('bisellium',{}).V;
def('bisellium',HI('bisellium'),o=>{const k=kit(),M=C.marble,MV=C.marbleV,D=C.damask,DD=C.damaskD,G1=C.gilt,G2=C.giltD,AU=C.gold;
  for(const v of OLD.values())for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)k.put(v[0]*2+a,v[1]*2+b,v[2]*2+c,v[3],v[4]);
  const has=(x,y,z)=>k.V.has(x+','+y+','+z),col=(x,y,z)=>{const v=k.V.get(x+','+y+','+z);return v?v[3]:null},re=(x,y,z,c)=>{const v=k.V.get(x+','+y+','+z);if(v)v[3]=c};
  for(let x=-24;x<=25;x++)for(const z of[-18,19]){re(x,5,z,MV);re(x,2,z,MV)}for(let z=-18;z<=19;z++)for(const x of[-24,25]){re(x,5,z,MV);re(x,2,z,MV)}   /* the dais: a moulded edge and a groove */
  for(let x=-22;x<=23;x++)for(const z of[-16,17])re(x,7,z,AU);for(let z=-16;z<=17;z++)for(const x of[-22,23])re(x,7,z,AU);   /* gold piping on the damask step */
  for(const z of[-12,13])for(let x=-16;x<=17;x++)for(let y=10;y<=17;y++){const inner=x>-15&&x<16&&y>10&&y<17;re(x,y,z,inner?((x+y)%7===0?AU:G2):G1)}   /* the base's sunk panels with a gold flower */
  for(const x of[-18,19])for(const z of[-12,13])for(let y=8;y<=9;y++){re(x,y,z,AU)}   /* paw feet */
  for(let x=-16;x<=17;x++)for(const z of[-10,13]){re(x,20,z,AU)}for(let z=-10;z<=13;z++)for(const x of[-16,17])re(x,23,z,AU);   /* the seat cushion piped */
  for(let x=-12;x<=12;x+=6)for(let z=-6;z<=10;z+=6)re(x,23,z,AU);   /* buttoned */
  for(const x of[-18,19]){for(let z=-12;z<=13;z++)re(x,31,z,G2);for(let y=20;y<=33;y++)re(x,y,13,y>=30?AU:G1)}   /* the arms: a moulded top and scrolled fronts */
  for(let x=-14;x<=15;x++)for(const y of[24,57])re(x,y,-11,AU);for(let y=24;y<=57;y++)for(const x of[-14,15])re(x,y,-11,AU);   /* a gold bead round the damask of the back */
  for(let y=34;y<=50;y++)for(let x=-6;x<=7;x++){const dx=(x-.5)/7,dy=(y-42)/8.5;if(dx*dx+dy*dy<=1)re(x,y,-11,dx*dx+dy*dy>.7?AU:(dx*dx+dy*dy<.12?G1:DD))}   /* the cartouche */
  for(let x=-14;x<=15;x++)for(let y=60;y<=63;y++)for(const z of[-14,-13])if(col(x,y,z))re(x,y,z,(x+40)%4<2?AU:G1);   /* the cresting picked out in gold and gilt, in its old cells */
  return{V:k.V,unit:HU2,size:[2.9,4.1,2.2]}});
})(PROPS);
