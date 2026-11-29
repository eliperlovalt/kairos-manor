/* bedIron: a servant's black iron single bedstead, 1912: a tall arched head and a lower foot of round tube filled with thin rods, brass ball knobs, side irons, a ticking mattress, a grey-brown banded blanket, a white sheet turned down, one pillow */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('bedIron',F.info('bedIron'),o=>{const k=kit(),I=C.iron,BR=C.brass,SH=C.white,BL=o.c||'#8a7a5a',BD=F.dark(BL,.22),TK='#d9d3c4',PW=F.lite(C.white,0);
  const HZ=[29,30],FZ=[-30,-29],XL=[-10,-9],XR=[10,11];
  /* posts: head tall, foot lower, 2 cells round, with a brass ball on top and a little collar */
  for(const x of[XL[0],XR[0]]){
    k.box(x,0,HZ[0],x+1,24,HZ[1],I);F.ball(k,x+.5,26,HZ[0]+.5,1.6,BR);
    k.box(x,0,FZ[0],x+1,17,FZ[1],I);F.ball(k,x+.5,19,FZ[0]+.5,1.6,BR);
    k.box(x,0,HZ[0],x+1,0,HZ[1],F.dark(I,.2))}
  /* head: top rail 2 thick, a rising arch of rail over the middle, a low cross-rail, thin rods every other cell */
  k.box(-8,22,29,9,23,30,I);k.box(-4,24,29,5,24,30,I);k.box(-2,25,29,3,25,30,I);
  k.box(-8,10,29,9,11,30,I);k.box(-8,16,29,9,16,30,I);
  for(let x=-8;x<=9;x+=2){k.box(x,12,30,x,15,30,I);k.box(x,17,30,x,21,30,I)}
  for(const x of[-8,9])k.box(x,12,29,x,21,29,I);
  for(let x=-4;x<=5;x+=3)k.put(x,24,29,BR);
  /* foot: top rail 2 thick, bottom rail, rods */
  k.box(-8,16,-30,9,17,-29,I);k.box(-8,8,-30,9,9,-29,I);
  for(let x=-8;x<=9;x+=2)k.box(x,10,-30,x,15,-30,I);
  /* side irons: a flat angle-iron on each side, with a brass cap at each corner */
  for(const x of[-10,11]){k.box(x,9,-28,x,10,28,I)}
  k.box(-8,8,-27,9,8,27,F.dark(I,.15));
  for(let z=-24;z<=24;z+=12)k.box(-8,7,z,9,7,z,F.dark(I,.15));
  /* the mattress in striped ticking, the blanket in long bands, sheet turned down, pillow */
  k.box(-9,11,-27,10,14,27,TK);
  for(let y=12;y<=13;y++)for(let z=-27;z<=27;z++){}
  k.box(-9,15,-27,10,15,16,BL,'seat');
  for(const[a,b]of[[-24,-21],[-14,-11],[-4,-1],[6,9]])k.box(-9,15,a,10,15,b,BD,'seat');
  /* blanket falls over the sides */
  for(const x of[-9,10]){k.box(x,12,-27,x,14,16,BL);for(const[a,b]of[[-24,-21],[-14,-11],[-4,-1],[6,9]])k.box(x,12,a,x,14,b,BD)}
  k.box(-9,12,-27,10,14,-27,BL);
  k.box(-9,15,17,10,15,27,SH,'seat');
  k.box(-9,16,16,10,16,17,SH);k.box(-9,15,16,10,15,16,F.dark(SH,.08),'seat');
  /* the pillow */
  k.box(-6,16,21,7,18,27,SH);k.box(-5,19,22,6,19,26,SH);
  for(let x=-6;x<=7;x++){k.put(x,16,21,F.dark(SH,.12))}
  k.box(0,18,21,1,18,21,F.dark(SH,.12));
  /* a plainer middle: solid dark end panels, posts with a brass top, plain bed */
  const m=kit();
  for(const x of[XL[0],XR[0]]){m.box(x,0,29,x+1,24,30,I);m.box(x,25,29,x+1,26,30,BR);m.box(x,0,-30,x+1,17,-29,I);m.box(x,18,-30,x+1,19,-29,BR)}
  m.box(-8,10,29,9,23,30,F.dark(I,.1));m.box(-4,24,29,5,25,30,I);m.box(-8,8,-30,9,17,-29,F.dark(I,.1));
  m.box(-10,9,-28,-10,10,28,I);m.box(11,9,-28,11,10,28,I);
  m.box(-9,11,-27,10,14,27,TK);m.box(-9,15,-27,10,15,16,BL,'seat');m.box(-9,15,17,10,15,27,SH,'seat');m.box(-9,12,-27,-9,14,16,BL);m.box(10,12,-27,10,14,16,BL);
  m.box(-6,16,21,7,19,27,SH);
  return{V:k.V,mid:F.clipTo(m.V,k.V),unit:F.U,size:[1.3,1.6,3.5]}});
})(PROPS);
