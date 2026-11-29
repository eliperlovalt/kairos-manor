/* armchair: the Georgian wing chair in red-brown leather, carved fine: serpentine high back buttoned inside, wings, rolled arms with brass nailheads, piped seat cushion, short cabriole front legs on pad feet; old box and seat height kept */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('armchair',F.info('armchair'),o=>{const k=kit(),S=o.c||'#5b2a1a',S2=o.c2||'#7a3a22',S3=F.dark(S,.25),L=C.wal,B=C.brass;
  const m=x=>1-x;                                    /* mirror about x=.5 */
  const both=f=>{f(1);f(-1)};
  const X=(x,s)=>s>0?x:m(x);
  const bx=(x0,y0,z0,x1,y1,z1,c,p)=>both(s=>{const a=X(x0,s),b=X(x1,s);k.box(Math.min(a,b),y0,z0,Math.max(a,b),y1,z1,c,p)});
  /* legs: cabriole fronts on pad feet, plain square backs */
  F.cabriole(k,-8,8,12,-1,1,L,2);F.cabriole(k,8,8,12,1,1,L,2);
  bx(-8,0,-10,-7,11,-9,L);
  /* seat rail, leather-covered, with a welt along its foot */
  k.box(-9,12,-9,10,14,10,S);
  /* loose seat cushion, piped, top at y=17 */
  F.cushion(k,-8,15,-6,9,17,10,S2,S3,'seat');
  /* the back: thick, serpentine top */
  const h=x=>{const d=Math.abs(x-.5);return 35+(d<=5?Math.round(6*Math.cos(d/5*Math.PI/2)):0)-(d>=7?1:0)};
  for(let x=-9;x<=10;x++){const t=h(x);for(let y=15;y<=t;y++)for(let z=-9;z<=-7;z++)k.put(x,y,z,y===t?S:S2)}
  /* the inner back buttoned */
  F.buttonedV(k,'z',-6,-7,8,18,32,S2,5);
  /* wings, sweeping forward at head height, top sloping down to a rounded front */
  both(s=>{for(let z=-10;z<=3;z++){const top=Math.round(39-(z+10)*.33-(z>=0?1:0)),w=2;for(let y=22;y<=top;y++)for(let a=0;a<w;a++){const x=X(-8-a,s);k.put(x,y,z,y===top||z===3?S2:S)}}
    });
  /* rolled arms below the wings, scrolling outward, with nailhead lines */
  both(s=>{const xa=X(-8,s),out=s>0?-1:1;
    k.box(Math.min(xa,xa+out*-1),15,-6,Math.max(xa,xa+out*-1),19,10,S);
    F.scrollArm(k,xa,-6,10,20,22,out,S2,S);
    for(let y=16;y<=21;y+=2)k.put(xa+out*1,y,11,B);
    for(let z=-3;z<=9;z+=3)k.put(xa+out*2,17,z,B)});
  return{V:k.V,unit:F.U,size:[1.3,2.4,1.3]}});
})(PROPS);
