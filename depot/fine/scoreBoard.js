/* scoreBoard: a Victorian mahogany marker board: pedimented cornice with a brass cartouche, two brass scoring rails with red pointers on an ivory panel, a slate for chalked scores in two red-ruled columns, a brass rail and chalk holder below */
(function(P){const{def,kit,colors:C,fk:F}=P;
def('scoreBoard',F.info('scoreBoard'),o=>{const k=kit(),M='#5a2418',L='#74331f',B='#b8913a',I='#efe6cf',R='#a4161a',S='#16161a',W='#f3f0e6',BD=F.dark(B,.3);
  /* plinth shelf and its bead */
  k.box(-16,38,0,17,38,5,M);k.box(-15,39,0,16,39,4,L);
  /* carcase and the frame standing proud of it */
  k.box(-15,40,0,16,56,1,M);
  k.box(-15,40,2,16,41,3,L);k.box(-15,55,2,16,56,3,L);k.box(-15,42,2,-14,54,3,L);k.box(15,42,2,16,54,3,L);
  /* ivory panel with its two scoring rails: brass bar, end posts, red sliding pointers */
  k.box(-13,49,2,14,54,2,I);
  for(const y of[53,50]){k.box(-12,y,3,13,y,3,B);k.box(-13,y-1,3,-13,y+1,3,BD);k.box(14,y-1,3,14,y+1,3,BD)}
  for(const[x,y]of[[-8,53],[-2,53],[3,53],[-6,50],[5,50],[9,50]])k.box(x,y-1,4,x+1,y+1,4,R);
  /* slate: red rule above, red column dividers, chalked scores as short strokes */
  k.box(-13,42,2,14,48,2,S);
  k.box(-13,48,3,14,48,3,R);k.box(0,42,3,1,47,3,R);k.box(-13,42,3,14,42,3,R);
  k.box(-11,46,3,-8,46,3,W);k.box(-11,44,3,-5,44,3,W);k.box(3,46,3,7,46,3,W);k.box(3,44,3,5,44,3,W);k.box(9,44,3,12,44,3,W);
  /* lower brass rail on the shelf with its posts, and the chalk holder */
  k.box(-9,40,4,10,40,4,B);k.box(-10,40,4,-10,41,4,BD);k.box(11,40,4,11,41,4,BD);
  k.box(13,40,3,16,41,5,L);k.box(13,42,4,16,42,4,W);k.box(14,40,5,15,40,5,B);
  /* cornice: cavetto, projecting cap, bead */
  k.box(-16,57,0,17,57,5,L);k.box(-15,58,0,16,58,4,M);k.box(-16,59,0,17,59,1,L);
  /* stepped arched pediment and the cartouche */
  k.box(-10,59,0,11,59,3,M);k.box(-7,60,0,8,60,3,M);k.box(-3,61,0,4,61,3,M);
  k.box(-9,59,4,10,59,4,L);k.box(-6,60,4,7,60,4,L);
  k.box(-2,59,5,3,61,5,B);k.box(-1,60,5,2,60,5,I);k.box(0,59,5,1,59,5,R);
  return{V:k.V,unit:F.U,size:[1.955,3.565,.575],anchor:'wall'}});
})(PROPS);
