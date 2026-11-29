/* teaTable: the Georgian tray-top tea table on fine cells: a mahogany oblong top with a raised gallery rim (a paler pierced fret), a shaped apron, four cabriole legs on pad feet, and a silver tea service (teapot, cream jug) with two white cups on saucers */
(function(P){const{def,kit,colors:C,fk:F}=P;const lite=F.lite,dark=F.dark;
def('teaTable',F.info('teaTable'),o=>{const k=kit(),W=o.wood||C.mah,WL=lite(W,.22),S='#c0c7cf',SD=dark(S,.2),CH='#f4f1ea';
  const x0=-12,x1=13,z0=-8,z1=9;
  /* the top: a slab with a paler gallery rim, pierced above in a fret of long and short runs */
  k.box(x0,8,z0,x1,8,z1,W);
  F.moulding(k,x0,x1,z0,z1,9,[[0,0,WL]]);
  for(let x=x0+2;x<=x1-2;x++)if((x+40)%8<4){k.put(x,10,z0,WL);k.put(x,10,z1,WL)}
  /* the shaped apron, dipping in a curve in the middle of each side */
  for(let x=-10;x<=12;x++){const d=Math.round(Math.sin((x+10)/22*Math.PI)*1.2);k.box(x,7-d,-6,x,7,-6,W);k.box(x,7-d,7,x,7,7,W)}
  for(let z=-5;z<=6;z++){const d=Math.round(Math.sin((z+5)/11*Math.PI)*1.2);k.box(-10,7-d,z,-10,7,z,W);k.box(12,7-d,z,12,7,z,W)}
  /* four cabriole legs on pad feet, knees swelling outward */
  for(const[lx,sx]of[[-10,-1],[11,1]])for(const[lz,sz]of[[-6,-1],[6,1]]){for(let y=0;y<7;y++){const o=Math.round(Math.sin(y/6*Math.PI*1.1-.2)*1.4);k.put(lx+sx*o,y,lz+sz*o,W)}k.put(lx+sx,0,lz,W)}
  /* the silver service on the tray: teapot with lid, spout and handle; a cream jug; two cups on saucers */
  F.disc(k,-3.5,9,.5,2.6,S);F.disc(k,-3.5,10,.5,2.6,S);F.disc(k,-3.5,11,.5,1.3,SD);
  k.box(-7,10,0,-6,10,0,S);k.put(-7,11,0,S);
  k.box(0,9,0,0,10,0,SD);
  F.disc(k,5.5,9,-3.5,1.6,S);k.put(7,10,-4,SD);
  for(const[cx,cz]of[[6.5,3.5],[1.5,-4.5]]){F.disc(k,cx,9,cz,2,CH);F.disc(k,cx,10,cz,1.2,CH)}
  return{V:k.V,unit:F.U,size:[1.495,.69,1.035]}});
})(PROPS);
