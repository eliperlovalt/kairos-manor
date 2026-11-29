/* banner: a heraldic house banner on a gilt crossbar with ball finials and tasselled cords, three broad folds, a swallowtail hem with gold fringe, and a gold-edged shield bearing a chevron; coloured by the house */
(function(P){const{def,kit,colors:C,fk:F}=P;
const hc=(o,i,d)=>o.house&&P.houses&&P.houses[o.house]?P.houses[o.house][i]:d;
def('banner',F.info('banner'),o=>{const k=kit(),c=hc(o,0,C.damask),d=hc(o,1,C.damaskD||'#5c1520'),G='#d4af37',G2='#c9a227',BR='#b8913a',deep=F.dark(c,.28),Z=2;
  /* the bracket and the crossbar */
  k.box(-1,58,0,2,65,0,BR);k.box(0,60,1,1,62,1,BR);
  k.box(-13,61,2,14,61,3,G);
  for(const cx of[-14.5,15.5])F.ball(k,cx,61,2,1.5,G2);
  /* cords with a tassel each */
  for(const x of[-15,16]){k.box(x,53,3,x,59,3,BR);k.box(x-1,49,3,x+1,52,3,G);k.box(x,52,3,x,52,3,BR)}
  /* the cloth: three broad folds, then a swallowtail */
  const bot=x=>{const a=x<=0?Math.abs(x+4.5):Math.abs(x-5.5);return 12+Math.round(a*1.4)};
  for(let x=-10;x<=11;x++){const col=((x+400)%8)<4?c:deep,b=Math.max(12,bot(x));
    for(let y=b;y<=60;y++)k.put(x,y,Z,col,'face');
    if(x%2===0)k.put(x,b-1,Z,G,'face');}
  /* the shield: gold edge, field in the second colour, a gold chevron */
  const inside=(x,y)=>{if(y>52||y<32)return false;const hw=y>=42?5.6:.6+(y-32)*.5;return Math.abs(x-.5)<=hw};
  for(let x=-7;x<=8;x++)for(let y=31;y<=53;y++){if(!inside(x,y))continue;
    const edge=!inside(x-1,y)||!inside(x+1,y)||!inside(x,y-1)||!inside(x,y+1);
    let col=edge?G:d;
    if(!edge){const ay=47-Math.floor(Math.abs(x-.5));if(y>=ay-2&&y<=ay)col=G2}
    k.put(x,y,3,col,'face')}
  return{V:k.V,unit:F.U,size:[1.7,4,.2],anchor:'wall'}});
})(PROPS);
