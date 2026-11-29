/* tableDining: carved on the fine grid in batch 1b (MOVEABLES, 28 Nov); footprint, box and heights of the old piece kept */
(function(P){const{def,kit,colors:C,fk:F}=P;const BU=F.U,BI=F.info,lite=F.lite,dark=F.dark,dsk=F.disc,turn=F.turn,ball=F.ball,rng2=(k,cx,y,cz,r,c,w)=>F.ring(k,cx,y,cz,r,c,w||1.1),kcut=(k,x,y,z)=>k.del(x,y,z,x,y,z);
/* the Great Hall's long table in the refectory manner: a thick top with a moulded edge on eight bulbous baluster legs joined by floor stretchers; a white runner, each place laid
   (plate, knife, fork, glass), silver candelabra of five lights along its length */

def('tableDining',BI('tableDining'),o=>{const k=kit(),L=(o.len||40)*2,M=C.mah,ML=C.mahL,SV='#c0c7cf',GL='#cfe3ef';
  const zs=[];for(let i=0;i<4;i++)zs.push(Math.round(-L+8+i*(2*L-16)/3));
  for(const x of[-11.5,12.5])for(const z of zs)turn(k,x,z+.5,[[0,2,1.8],[3,4,1.3],[5,10,2.4],[11,12,1.4],[13,14,1.9],[15,15,1.4]],M);
  for(const x of[-12,12])k.box(x,1,zs[0],x+1,2,zs[3],ML);for(const z of zs)k.box(-11,1,z,12,2,z+1,ML);   /* the stretchers */
  k.box(-13,15,-L+2,14,16,L-2,M);k.box(-14,17,-L,15,19,L+1,M);for(let x=-14;x<=15;x++)for(const z of[-L,L+1])kcut(k,x,17,z);for(let z=-L;z<=L+1;z++)for(const x of[-14,15])kcut(k,x,17,z);   /* the top, its edge moulded under */
  for(let x=-14;x<=15;x++)for(const z of[-L,L+1])k.put(x,19,z,ML);for(let z=-L;z<=L+1;z++){k.put(-14,19,z,ML);k.put(15,19,z,ML)}
  k.box(-4,20,-L+4,5,20,L-3,'#f4f1ea');k.box(-4,20,-L+4,-4,20,L-3,'#e4dcc8');k.box(5,20,-L+4,5,20,L-3,'#e4dcc8');   /* the runner, its edges hemmed in one line */
  if(!o._plain)for(let z=-L+10;z<=L-10;z+=16)for(const s of[-1,1]){const x=s<0?-9.5:10.5;dsk(k,x,20,z+.5,2.2,'#f4f1ea');k.box(Math.round(x)-1,20,z-3,Math.round(x)-1,20,z-2,SV);k.box(Math.round(x)+1,20,z+3,Math.round(x)+1,20,z+4,SV);k.box(Math.round(x)+(s<0?3:-3),20,z+3,Math.round(x)+(s<0?3:-3),22,z+3,GL)}   /* the places: the plate in one white; knife and fork laid across two middle cells, so the middle tier shows the plates and glasses and the near tier the silver */
  for(let z=-L+24;z<=L-24;z+=(o._plain&&L>100?64:32)){dsk(k,.5,20,z+.5,2.4,SV);k.box(0,21,z,1,27,z+1,SV);dsk(k,.5,28,z+.5,1.6,SV);for(const[dx,dz]of[[-5,0],[6,0],[0,0]]){k.box(dx,28,z+dz,dx+(dx>0?0:1)*0,28,z+dz,SV);k.box(dx,29,z+dz,dx,33,z+dz,o._plain?SV:'#efe9dc');k.box(dx,34,z+dz,dx,35,z+dz,C.flame,'flame')}for(let s=-5;s<=6;s++)k.put(s,28,z,SV)}   /* candelabra of three lights, the arms across the table */
  const r={V:k.V,unit:BU,size:[1.7,1.2,(2*(o.len||40)+1)/8.7]};if(!o._plain)r.mid=F.clipTo(P.build('tableDining',Object.assign({},o,{_plain:1})).V,k.V);   /* its middle tier: the table, its runner and stretchers without the places */
  return r});
})(PROPS);
