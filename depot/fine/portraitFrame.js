/* portraitFrame: a George II carved giltwood frame stood proud of the flat painted portrait: stepped moulding (dark cavetto, gilt torus, light sight bead), acanthus blocks at the corners, a shell crest on the top rail; the opening left empty */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('portraitFrame',{label:'Carved frame for a portrait',room:'with every portrait',act:'none',wall:true},o=>{const k=kit(),W=o.w||6,H=o.h||9,G=C.gilt,D=C.giltD,L='#e0bd4a';
  /* the opening is fine x -2W..2W+1, y 28..4H+29; the frame is 6 cells wide round it, symmetric about x=.5 */
  const xa=-2*W-6,xb=2*W+7,ya=22,yb=4*H+35;
  /* a box and its mirror about x=.5 */
  const m=(x0,y0,z0,x1,y1,z1,c)=>{k.box(x0,y0,z0,x1,y1,z1,c);k.box(1-x1,y0,z0,1-x0,y1,z1,c)};
  /* the rails, in long runs: left side (mirrored) and bottom and top between the corner blocks */
  const cx0=xa+7,cy0=ya+7;   /* corner blocks are 7 cells square, one proud of the rail's outer edge: they cover 0..6 here */
  /* side rails, full height between the corner blocks */
  const side=(e0,e1,z1,c)=>m(xa+e0,ya+6,0,xa+e1,yb-6,z1,c);
  side(0,1,1,D);side(2,3,3,G);side(4,4,1,D);side(5,5,2,L);
  /* bottom and top rails between the side rails' corner squares */
  for(const[y0,top]of[[ya,false],[yb-5,true]]){
    const rows=top?[[5,5,2,L],[4,4,1,D],[2,3,3,G],[0,1,1,D]]:[[0,0,1,D],[1,1,1,D],[2,3,3,G],[4,4,1,D],[5,5,2,L]];
    for(const[a,b,z,c]of rows)k.box(xa+6,y0+a,0,xb-6,y0+b,z,c)}
  /* corner blocks: a gilt square, a darker acanthus boss sunk in it, a light shell centre standing proud (z4) */
  const corner=(x0,y0)=>{m(x0,y0,0,x0+5,y0+5,2,G);m(x0+1,y0+1,3,x0+4,y0+4,3,D);m(x0+2,y0+2,4,x0+3,y0+3,4,L);
    m(x0+1,y0+1,2,x0+4,y0+1,2,D);m(x0+1,y0+4,2,x0+4,y0+4,2,D)};
  corner(xa,ya);corner(xa,yb-5);
  /* the shell crest on the top rail: a plinth, a fan of five rows, ribs in long bands, a light finial */
  const T=yb+1;
  k.box(-4,T,0,5,T+1,2,D);
  const hw=[5,5,4,3,2,1];
  hw.forEach((h,i)=>{const y=T+2+i;k.box(1-h,y,0,h,y,2,i%2?G:D)});
  k.box(-2,T+2,3,-2,T+5,3,L);k.box(3,T+2,3,3,T+5,3,L);k.box(0,T+2,3,1,T+6,3,L);
  k.box(0,T+8,0,1,T+8,2,L);k.box(0,T+9,0,1,T+9,1,D);
  /* the middle copy: plain long rails in two tones, corner blocks, the crest as one fan */
  const M=kit(),mm=(x0,y0,z0,x1,y1,z1,c)=>{M.box(x0,y0,z0,x1,y1,z1,c);M.box(1-x1,y0,z0,1-x0,y1,z1,c)};
  mm(xa,ya,0,xa+5,yb,3,G);M.box(xa+6,ya,0,xb-6,ya+5,3,G);M.box(xa+6,yb-5,0,xb-6,yb,3,G);
  mm(xa+4,ya+6,0,xa+5,yb-6,3,L);
  mm(xa+2,ya+2,4,xa+3,ya+3,4,L);mm(xa+2,yb-3,4,xa+3,yb-2,4,L);
  M.box(-4,T,0,5,T+1,3,D);hw.forEach((h,i)=>{if(i<5)M.box(1-h,T+2+i,0,h,T+2+i,3,i%2?G:D)});M.box(0,T+7,0,1,T+9,2,L);
  return{V:k.V,mid:F.clipTo(M.V,k.V),unit:F.U,anchor:'wall',size:[(2*W+3)/8.7,(2*H+3)/8.7,.1]}});
})(PROPS);
