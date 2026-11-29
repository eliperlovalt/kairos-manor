/* clockLong: a Georgian mahogany longcase clock, carved on the fine grid (MOVEABLES, 29 Nov): bracket feet, a panelled plinth, a long trunk with a lancet door and a glass lenticle over the brass bob, a hood with turned pillars, a painted arched dial with a moon-phase arch and a broken-arch swan-neck pediment with three brass finials; the 'door' and 'face' parts kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('clockLong',F.info('clockLong'),o=>{const k=kit(),M=o.c||C.mah,ML=F.lite(M,.2),MD=F.dark(M,.18),BR='#b8913a',GI='#c9a227',BK='#1a1410',GL='#bfd8e8',CR='#e9dfc4';
  const mir=x=>1-x;
  const sb=(x0,y0,z0,x1,y1,z1,c,p)=>{k.box(x0,y0,z0,x1,y1,z1,c,p);k.box(mir(x1),y0,z0,mir(x0),y1,z1,c,p)};
  /* bracket feet, skirt, plinth with a raised panel, moulded cap */
  sb(7,0,7,10,2,9,M);sb(7,0,-5,10,2,-3,M);sb(7,3,-5,10,3,9,M);sb(6,1,8,6,2,9,M);
  k.box(-9,3,-5,10,4,9,M);k.box(-8,5,-3,9,11,7,M);F.panel(k,'z',8,-5,6,5,10,MD,ML);k.box(-8,5,8,9,5,8,M);
  k.box(-9,12,-5,10,12,9,ML);k.box(-8,13,-4,9,13,8,M);
  /* the trunk, reeded quarter columns, and the lancet door */
  k.box(-5,14,-2,6,44,6,M);for(const x of[-5,6])k.box(x,15,7,x,44,7,ML);
  const dIn=(x,y,e)=>y<=38?(x>=-4-e&&x<=5+e&&y>=15-e):Math.hypot(x-.5,y-38)<=4.6+e;
  for(let x=-6;x<=7;x++)for(let y=14;y<=44;y++){if(dIn(x,y,1)&&!dIn(x,y,0))k.put(x,y,7,ML,'door');else if(dIn(x,y,0))k.put(x,y,7,MD,'door')}
  F.disc(k,.5,30,7,3.2,BR,'door');F.disc(k,.5,30,7,2.3,GL,'door');F.disc(k,.5,28.5,7,1.4,BR,'door');   /* lenticle and the bob behind it */
  k.put(4,26,8,BR);k.put(4,25,8,BR);
  /* waist and hood base */
  k.box(-6,45,-3,7,45,7,ML);k.box(-7,46,-4,8,46,8,ML);
  /* hood, turned pillars, arched dial door */
  k.box(-7,47,-3,8,64,7,M);
  for(const cx of[7.5,-6.5]){F.turn(k,cx,7.5,[[48,49,1.4,BR],[50,60,1.1,ML],[61,62,1.4,BR]],ML);k.box(Math.floor(cx),55,7,Math.floor(cx)+1,55,8,BR)}
  const dl=(x,y,e)=>y<=58?(x>=-5-e&&x<=6+e&&y>=49-e):Math.hypot(x-.5,y-58)<=5.6+e;
  for(let x=-7;x<=8;x++)for(let y=47;y<=65;y++){if(dl(x,y,1)&&!dl(x,y,0))k.put(x,y,8,ML,'face')}
  const cx0=.5,cy0=53.5;
  for(let x=-5;x<=6;x++)for(let y=49;y<=63;y++){if(!dl(x,y,0))continue;let c=CR;const d=Math.hypot(x-cx0,y-cy0);if(y<=58&&d>5.6)c=GI;k.put(x,y,8,c,'face')}
  /* moon-phase arch */
  for(let x=-3;x<=4;x++)for(let y=58;y<=64;y++){const d=Math.hypot(x-.5,y-60.5);if(dl(x,y,0)&&d<=3.6&&d>2.6)k.put(x,y,8,BK,'face');else if(dl(x,y,0)&&d<=1.6)k.put(x,y,8,GI,'face')}
  /* numerals as a ring of ticks, the four quarters doubled, and the hands */
  for(let h=0;h<12;h++){const a=h*Math.PI/6,r=3.9,x=Math.round(cx0+Math.sin(a)*r-.5),y=Math.round(cy0+Math.cos(a)*r-.5);k.put(x,y,9,BK,'face');if(h%3===0){k.put(x+(h%6?0:0),y+(h===0?-1:h===6?1:0),9,BK,'face');if(h===3||h===9)k.put(h===3?x-1:x+1,y,9,BK,'face')}}
  for(let i=0;i<=3;i++)k.put(0+i,53+i,9,BK,'face');for(let i=0;i<=2;i++)k.put(0-i,53+Math.round(i*.6),9,BK,'face');
  k.put(0,53,9,GI,'face');
  /* cornice and the broken-arch swan-neck pediment */
  k.box(-8,65,-5,9,65,8,ML);k.box(-8,66,-5,9,66,8,M);
  for(let x=3;x<=9;x++){const t=(9-x)/6,top=67+Math.round(3.2*Math.pow(t,1.4));for(const X of[x,mir(x)])for(let y=67;y<=top;y++)for(let z=3;z<=7;z++)k.put(X,y,z,y===top&&z===7?ML:M)}
  k.box(-2,67,3,3,69,7,M);k.box(-2,70,4,3,70,7,ML);
  /* three brass ball-and-spire finials */
  const fin=(cx,cz,y,h)=>{F.turn(k,cx,cz,[[y,y,1.1,M],[y+1,y+2,1.6,BR],[y+3,y+3,1.1,BR]]);k.box(Math.floor(cx),y+4,Math.floor(cz),Math.floor(cx),y+h,Math.floor(cz),GI)};
  fin(.5,5.5,71,4);fin(8.5,5.5,68,4);fin(-7.5,5.5,68,4);
  return{V:k.V,unit:F.U,size:[1.2,4.3,.8]}});
})(PROPS);
