/* coatOfArms: a carved and painted heraldic achievement: heater shield (gold edge, gold chevron, three cream roundels) in the house colours, a barred steel helm on a wreath with a crest, broad mantling scrolls either side, a gilt lion and a stag as supporters, and a cream motto scroll beneath */
(function(P){const{def,kit,colors:C,fk:F}=P;
const hc=(o,i,d)=>o.house&&P.houses&&P.houses[o.house]?P.houses[o.house][i]:d;
def('coatOfArms',F.info('coatOfArms'),o=>{const k=kit(),c=hc(o,0,C.damask),d=F.dark(c,.3),G='#c9a227',G2='#d4af37',CR='#f4f1ea',ST='#8d949d',STD='#4b5058',INK='#3a2a1e';
  const b=(x0,y0,z0,x1,y1,z1,col,p)=>{k.box(x0,y0,z0,x1,y1,z1,col,p);k.box(1-x1,y0,z0,1-x0,y1,z1,col,p)};
  /* motto scroll: cream ribbon with curled tails and a few dark strokes */
  k.box(-15,0,2,16,4,2,CR);k.box(-15,0,1,16,0,1,F.dark(CR,.25));
  b(-20,2,1,-16,6,1,F.dark(CR,.12));b(-20,0,0,-16,0,0,F.dark(CR,.3));b(-18,1,1,-16,1,1,CR);b(-20,3,2,-17,6,2,CR);
  for(const[x0,x1,h]of[[-11,-10,2],[-8,-6,1],[-4,-3,2],[-1,0,1],[2,3,2],[5,7,1],[9,10,2],[12,13,1]])k.box(x0,2-(h>1?1:0),3,x1,3,3,INK);
  /* shield */
  const hw=y=>y>=15?9.5:2+(y-8)*1.2,ins=(x,y)=>y>=8&&y<=26&&Math.abs(x-.5)<=hw(y);
  for(let x=-10;x<=11;x++)for(let y=8;y<=26;y++){if(!ins(x,y))continue;
    const edge=!ins(x-1,y)||!ins(x+1,y)||!ins(x,y-1)||!ins(x,y+1);
    k.put(x,y,1,edge?G2:c,'face');k.put(x,y,2,edge?G2:c,'face');
    if(!edge){const a=Math.abs(x-.5),cy=22-Math.round(a*.9);if(y>=cy-2&&y<=cy&&a<=8)k.put(x,y,3,G2,'face')}}
  for(const[x,y]of[[-6,23],[6,23],[0,12]])k.box(x,y,3,x+1,y+1,3,CR,'face');
  /* helm: steel with a dark vision slit, vertical bars, a gorget */
  k.box(-5,27,2,6,28,3,STD);k.box(-4,29,2,5,35,3,ST);k.box(-3,36,2,4,36,3,ST);
  k.box(-3,31,3,4,32,3,STD);for(const x of[-2,0,2,4])k.box(x,29,3,x,35,3,F.lite(ST,.3));
  k.box(-5,33,2,-5,35,2,STD);k.box(6,33,2,6,35,2,STD);
  /* wreath and crest */
  for(let x=-5;x<=6;x++)k.box(x,37,2,x,38,3,x%4<2?c:CR);
  k.box(-2,39,3,3,40,3,G2);k.box(-1,41,3,2,41,3,G2);k.box(3,40,3,4,41,3,G);k.box(-3,39,3,-3,40,3,G);
  /* mantling: broad scrolled cloth in the house colours, gold-lined */
  for(let x=6;x<=18;x++){const t=(x-6)/12,yc=33+Math.round(5*Math.sin(t*Math.PI*.85)),yl=yc-3-Math.round(t*5);
    for(const X of[x,1-x]){k.box(X,yl,2,X,yc,2,x%6<3?c:d);k.put(X,yl,2,G);k.put(X,yc,2,G)}}
  b(17,28,2,18,31,2,c);b(18,25,2,19,29,2,d);b(19,25,2,19,25,2,G);
  b(6,36,2,10,38,2,d);
  /* supporters: a gilt lion on the left, a stag on the right */
  k.box(-19,11,0,-13,19,0,G);k.box(-20,7,0,-17,14,0,G);k.box(-15,6,0,-13,12,0,G);k.box(-12,13,0,-11,20,0,G);
  k.box(-17,20,0,-12,25,0,F.dark(G,.15));k.box(-12,21,0,-10,23,0,G);k.box(-16,18,0,-13,19,0,F.dark(G,.3));
  k.box(-21+1,18,0,-20,22,0,G);
  k.box(14,10,0,20,18,0,'#a8793a');k.box(14,2,0,15,9,0,'#a8793a');k.box(19,2,0,20,9,0,'#a8793a');
  k.box(12,17,0,14,24,0,'#a8793a');k.box(11,24,0,13,26,0,'#a8793a');
  k.box(13,27,0,13,29,0,CR);k.box(15,26,0,15,29,0,CR);k.box(11,29,0,17,29,0,CR);k.box(16,28,0,17,31,0,CR);
  return{V:k.V,unit:F.U,size:[2.2,2.4,.2],anchor:'wall'}});
})(PROPS);
