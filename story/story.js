/* One dot, never cut. Shared by the reel renderer and the scroll page.
   Call STORY.init(canvas, {land:bool, fams:{A,M,P}, photo:url}) then STORY.frame(t). */
(function(){
const PAPER='#E7EBEE',INK='#13202A',Y='#F2B600',DARK='#0B1218',MUTE='#55636E',DM='#8B9AA6',SINK='#E6EDF2';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,seg=(t,a,b)=>cl((t-a)/(b-a));
const io=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},oc=t=>{t=cl(t);return 1-Math.pow(1-t,3)},ic=t=>{t=cl(t);return t*t*t};
const bounce=t=>{t=cl(t);const n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375};
const hash=(i,j=0)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)};
let x,W,H,LAND,FAM,TEN=[],HT=[],HN=64,R0;
const V=(p,l)=>LAND?l:p;
function F(w,s,f='A'){x.font=`${w} ${s}px ${FAM[f]}`}
function T(s,X,Yy,col,w,size,f='A',al='left',a=1){if(a<=0)return;x.save();x.globalAlpha*=a;F(w,size,f);x.fillStyle=col;x.textAlign=al;x.textBaseline='alphabetic';x.fillText(s,X,Yy);x.restore()}
function D(X,Yy,r,col=Y,sx=1,sy=1){if(r<=0)return;x.save();x.translate(X,Yy);x.scale(sx,sy);x.beginPath();x.arc(0,0,r,0,7);x.fillStyle=col;x.fill();x.restore()}
function bg(c){x.fillStyle=c;x.fillRect(0,0,W,H)}
function wipe(c,X,Yy,k){if(k<=0)return;x.beginPath();x.arc(X,Yy,Math.hypot(W,H)*ic(k)*1.05,0,7);x.fillStyle=c;x.fill()}
function rise(s,X,Yy,col,w,size,t0,t,f='A',al='left'){const k=oc(seg(t,t0,t0+.4));T(s,X,Yy+(1-k)*50,col,w,size,f,al,k)}
function tw(s,w,size,f='A'){F(w,size,f);return x.measureText(s).width}
function lay(word,size){F(850,size);const ws=[...word].map(c=>x.measureText(c).width);const tot=ws.reduce((a,b)=>a+b,0);let X=(W-tot)/2;return [...word].map((c,i)=>{const o={c,x:X,w:ws[i],cx:X+ws[i]/2};X+=ws[i];return o})}
function Lt(o,X,Yy,size,rot=0,a=1,col=INK){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X+o.w/2,Yy);x.rotate(rot);F(850,size);x.fillStyle=col;x.textAlign='center';x.fillText(o.c,0,0);x.restore()}
function stem(X,Yy,size,a=1,dy=0){if(a<=0)return;x.save();x.globalAlpha*=a;x.beginPath();x.rect(X-size,Yy-size*.58+dy,size*2,size);x.clip();F(850,size);x.fillStyle=INK;x.textAlign='center';x.fillText('i',X,Yy+dy);x.restore()}
const tittleY=(base,size)=>base-size*.735;
// arc travel between two dot states
function hop(a,b,k,h=160){const e=io(k);return [lerp(a[0],b[0],e),lerp(a[1],b[1],e)-Math.sin(Math.PI*cl(k))*h,lerp(a[2],b[2],e)]}

/* ---------------- scenes ---------------- */
const SC=[];
// 1 HOOK -------------------------------------------------
SC.push({d:3.2,
 C(){return[V(540,1360),V(820,520)]},
 end(){const c=this.C();return[c[0],c[1],34]},
 draw(t){bg(PAPER);const [cx,cy]=this.C();const n=TEN.length;
  if(t<.55){const k=bounce(seg(t,0,.55));return[cx,lerp(-60,cy,k),34]}
  const ex=seg(t,.55,1.25),sn=io(seg(t,1.25,2.0)),col=io(seg(t,2.75,3.2));let me=null;
  for(let i=0;i<n;i++){const a=hash(i)*6.283,sp=200+hash(i,3)*V(700,900);
   const px0=cx+Math.cos(a)*sp*oc(ex)+Math.sin(t*7+i)*40*(1-sn),py0=cy+Math.sin(a)*sp*oc(ex)*V(1.3,.6)+Math.cos(t*6+i*1.7)*40*(1-sn);
   let px=lerp(px0,cx+TEN[i][0],sn),py=lerp(py0,cy+TEN[i][1],sn);px=lerp(px,cx,col);py=lerp(py,cy,col);
   const r=lerp(lerp(34,10,oc(ex)),11,sn);
   if(i===0){me=[px,py,lerp(r,34,col)];continue}
   D(px,py,r*(1-col),i%9===0?Y:(sn>.5?INK:Y))}
  const tx=V(90,140),y1=V(1330,780),y2=V(1410,870);
  const fade=1-col;if(fade>0){x.save();x.globalAlpha=fade;rise('years of turning',tx,y1,MUTE,400,V(60,64),1.9,t,'P');rise('chaos into order.',tx,y2,INK,600,V(72,84),2.05,t,'P');x.restore()}
  return me}});
// 2 HI ---------------------------------------------------
SC.push({d:2.2,
 L(){const size=V(330,300),X0=V(90,140),base=V(1000,560);const hw=tw('H',850,size);return{size,X0,base,ix:X0+hw+tw('i',850,size)/2}},
 stop(){const s2=V(150,150),bx=V(90,140),by=V(1330,800);const w=LAND?tw("I'm Rajas Belsare",850,s2):tw('Belsare',850,s2);return[bx+w+28,by-14,30]},
 end(){return this.stop()},
 draw(t){bg(PAPER);const L=this.L();
  T('H',L.X0,L.base,INK,850,L.size,'A','left',oc(seg(t,.05,.3)));stem(L.ix,L.base,L.size,oc(seg(t,.15,.4)));
  if(LAND)rise("I'm Rajas Belsare",140,800,INK,850,150,.6,t);else{rise("I'm Rajas",90,1170,INK,850,150,.6,t);rise('Belsare',90,1330,INK,850,150,.8,t)}
  const s0=SC[0].end(),tt=[L.ix,tittleY(L.base,L.size),30],st=this.stop();
  if(t<.45)return hop(s0,tt,t/.45,40);
  if(t<1.25){const sq=t<.6?1-Math.sin(seg(t,.45,.6)*Math.PI)*.35:1;return[tt[0],tt[1],30,1/sq,sq]}
  if(t<1.7)return hop(tt,st,seg(t,1.25,1.7),V(260,200));
  const sq=t<1.85?1-Math.sin(seg(t,1.7,1.85)*Math.PI)*.3:1;return[st[0],st[1],30,1/sq,sq]}});
// 3 WORDS ------------------------------------------------
const WORDS=['ship','sell','fix','lead','automate','deliver'],WD=1.6;
function wsize(w){return w.length>6?V(200,280):V(270,340)}
const WB=()=>V(1000,640);
function wordEnd(w){const size=wsize(w),base=WB(),P=lay(w,size);
  if(w==='ship'){const by=base+V(40,50);return[W/2+V(380,620),by-R0-6,R0]}
  if(w==='sell'){const l2=P[3];return[l2.cx,base-size*.73*1.9-R0-8,R0]}
  if(w==='fix')return[P[1].cx,tittleY(base,size),size*.11];
  if(w==='lead')return[P[3].x+P[3].w+V(60,80),base-size*.3,R0];
  if(w==='automate'){const o=P[3];return[o.cx,base-size*.36,size*.11]}
  if(w==='deliver')return[P[3].cx,tittleY(base,size),size*.11]}
SC.push({d:WORDS.length*WD,
 end(){return wordEnd(WORDS[WORDS.length-1])},
 draw(t){bg(PAPER);T('In e-commerce, I',V(90,140),V(600,300),MUTE,400,V(56,60),'P','left',1);
  const i=Math.min(WORDS.length-1,Math.floor(t/WD)),lt=t-i*WD,w=WORDS[i],size=wsize(w),base=WB(),P=lay(w,size);
  const S=i===0?SC[1].end():wordEnd(WORDS[i-1]),E=wordEnd(w);
  const out=i<WORDS.length-1?seg(lt,WD-.22,WD):0,A=1-out;let dot;
  for(let k=0;k<WORDS.length;k++)D(V(90,140)+k*40,V(1780,980),k===i?10:6,k<=i?INK:'rgba(19,32,42,.25)');
  if(w==='ship'){const by=base+V(40,50),x0=W/2-V(420,660),x1=W/2+V(420,660);x.save();x.globalAlpha=A;x.fillStyle=INK;x.fillRect(x0,by,x1-x0,14);
     for(let k=0;k<=10;k++){const rx=x0+20+k*(x1-x0-40)/10;x.beginPath();x.arc(rx,by+34,16,0,7);x.strokeStyle=INK;x.lineWidth=6;x.stroke();x.beginPath();x.moveTo(rx,by+34);x.lineTo(rx+Math.cos(lt*14)*14,by+34+Math.sin(lt*14)*14);x.stroke()}x.restore();
     P.forEach((o,k)=>{const a=oc(seg(lt,.1+k*.07,.55+k*.07));Lt(o,lerp(x0-300,o.x,a),base,size,0,A*a)});
     const B=[x0+40,by-R0-6,R0];dot=lt<.35?hop(S,B,lt/.35,120):[lerp(B[0],E[0],io(seg(lt,.35,1.25))),B[1]-Math.abs(Math.sin(lt*16))*6,R0];}
  else if(w==='sell'){const g=oc(seg(lt,.4,1.0));P.forEach((o,k)=>{const isL=k>=2;const sc=isL?lerp(1,k===2?1.45:1.9,isL?(k===2?oc(seg(lt,.3,.85)):g):0):1;
       x.save();x.translate(o.x+o.w/2,base);x.scale(1,sc);x.translate(-(o.x+o.w/2),-base);Lt(o,o.x,base,size,0,A*oc(seg(lt,.05+k*.05,.3+k*.05)));x.restore()});
     const top=[P[3].cx,base-size*.73-R0-8,R0];dot=lt<.4?hop(S,top,lt/.4,140):[top[0],base-size*.73*lerp(1,1.9,g)-R0-8,R0];}
  else if(w==='fix'){const fixed=io(seg(lt,.55,.8));P.forEach((o,k)=>{const r=(1-fixed)*(hash(k,9)-.5)*.9,dy=(1-fixed)*(hash(k,4)-.5)*160;const a=A*oc(seg(lt,.05,.3));
       if(o.c==='i')stem(o.cx,base,size,a,dy);else Lt(o,o.x,base+dy,size,r,a)});
     dot=lt<.55?hop(S,E,lt/.55,200):[E[0],E[1],E[2]];if(lt>.55&&lt<.7){const sq=1-Math.sin(seg(lt,.55,.7)*Math.PI)*.35;dot.push(1/sq,sq)}}
  else if(w==='lead'){const st=[P[0].x-V(110,140),base-size*.3,R0];
     dot=lt<.3?hop(S,st,lt/.3,120):[lerp(st[0],E[0],oc(seg(lt,.3,.95))),st[1]-Math.abs(Math.sin(lt*14))*10,R0];
     P.forEach((o,k)=>{const fol=oc(seg(lt,.35+(3-k)*.06,.95+(3-k)*.06));Lt(o,lerp(st[0]-300-(3-k)*40,o.x,fol),base+Math.sin(lt*18+k)*8*(1-fol),size,0,A*cl(fol*3))});}
  else if(w==='automate'){const n=Math.floor(cl((lt-.35)/.7)*w.length);const o3=P[3];
     x.save();x.globalAlpha=A;x.beginPath();x.arc(o3.cx,base-size*.36,size*.27,0,7);x.lineWidth=size*.12;x.strokeStyle=INK;x.globalAlpha=A*oc(seg(lt,.2,.4));x.stroke();x.restore();
     P.forEach((o,k)=>{if(k===3)return;if(k<n||(k>3&&k<n))Lt(o,o.x,base,size,0,A)});
     if(lt>.35&&n<w.length&&Math.floor(lt*6)%2===0){const c=P[Math.min(n,w.length-1)];x.fillStyle=INK;x.globalAlpha=A;x.fillRect(c.x+2,base-size*.75,10,size*.85);x.globalAlpha=1}
     const bl=lt>1.1&&lt<1.2?.15:1;dot=lt<.35?hop(S,E,lt/.35,140):[E[0],E[1],E[2],1,bl];}
  else if(w==='deliver'){P.forEach((o,k)=>{const a=A*oc(seg(lt,k*.04,.25+k*.04));if(o.c==='i')stem(o.cx,base,size,a);else Lt(o,o.x,base,size,0,a)});
     const pts=[[P[0].cx,base-size*.95],[P[1].cx,base-size*.8],[P[2].cx,base-size*.95],[E[0],E[1]]];
     x.save();x.setLineDash([10,14]);x.strokeStyle='rgba(19,32,42,.3)';x.lineWidth=5;x.globalAlpha=A*oc(seg(lt,.2,.4));x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let k=1;k<4;k++){const q=pts[k-1],r=pts[k];x.quadraticCurveTo((q[0]+r[0])/2,Math.min(q[1],r[1])-200,r[0],r[1])}x.stroke();x.restore();
     const p0=[pts[0][0],pts[0][1],R0];if(lt<.3)dot=hop(S,p0,lt/.3,100);else{const hk=seg(lt,.3,1.15)*3,a=Math.min(2,Math.floor(hk)),f=hk-a;const q=pts[a],r=pts[a+1];
       dot=lt>=1.15?[E[0],E[1],E[2]]:[lerp(q[0],r[0],f),lerp(q[1],r[1],f)-Math.sin(f*Math.PI)*110,lerp(R0,E[2],seg(lt,.9,1.15))]}}
  return dot}});
// 4 THROUGHPUT ODOMETER ----------------------------------
function odoL(){const size=V(250,300),base=V(1000,600),x0=V(90,140);F(850,size);const dw=x.measureText('0').width,cw=x.measureText(',').width;
  const c1=x0+dw/2,c2=x0+dw+cw+dw/2;return{size,base,x0,dw,cw,cols:[c1,c2,c2+dw,c2+2*dw],comma:x0+dw}}
function pctL(){const s=V(190,190),X=V(90,140),Yb=V(1400,950);const w=tw('−46',850,s)+30;return{s,X,Yb,w,a:[X+w+30*s/190,Yb-135*s/190],b:[X+w+115*s/190,Yb-35*s/190]}}
SC.push({d:3.6,
 end(){const p=pctL();return[p.b[0],p.b[1],28]},
 draw(t){const S=SC[2].end();bg(PAPER);wipe(DARK,S[0],S[1],seg(t,0,.55));
  if(t>.35)T('Tasks my team closes every month',V(90,140),V(560,300),DM,400,V(50,58),'P','left',oc(seg(t,.35,.65)));
  const L=odoL(),k=io(seg(t,.7,2.5)),col=k>=1?Y:SINK,a=oc(seg(t,.45,.75));
  if(a>0){x.save();x.globalAlpha=a;
   wheel(L.cols[0],L.base,L.size,1,3,k,col);T(',',L.comma,L.base,col,850,L.size);
   wheel(L.cols[1],L.base,L.size,1,7,k,col);wheel(L.cols[2],L.base,L.size,6,17,k,col);wheel(L.cols[3],L.base,L.size,2,15,k,col);x.restore()}
  T('3.25x in 6 months',V(94,144),V(1100,690),DM,400,V(52,56),'P','left',oc(seg(t,2.3,2.7)));
  const p=pctL(),pa=oc(seg(t,2.6,3.0));
  if(pa>0){T('−46',p.X,p.Yb,SINK,850,p.s,'A','left',pa);x.save();x.globalAlpha=pa;x.strokeStyle=SINK;x.lineWidth=22*p.s/190;x.lineCap='round';x.beginPath();x.moveTo(p.b[0]+15*p.s/190,p.a[1]-20*p.s/190);x.lineTo(p.a[0]-20*p.s/190,p.b[1]+25*p.s/190);x.stroke();x.restore();
    if(LAND)T('overdue backlog',p.b[0]+70,p.Yb-20,DM,400,52,'P','left',oc(seg(t,2.8,3.2)));else T('overdue backlog',p.X+4,p.Yb+75,DM,400,50,'P','left',oc(seg(t,2.8,3.2)))}
  // dot: wipe origin -> karaoke bounce along the digit tops -> splits into the % circles
  const top=L.base-L.size*.78,stops=L.cols.map(c=>[c,top]);
  if(t<.7)return hop(S,[stops[0][0],stops[0][1]-60,28],seg(t,.2,.7),120);
  if(t<2.5){const q=seg(t,.7,2.5)*3,i=Math.min(2,Math.floor(q)),f=q-i;return[lerp(stops[i][0],stops[i+1][0],f),stops[0][1]-60-Math.abs(Math.sin(f*Math.PI))*90,28]}
  const sp=io(seg(t,2.6,3.1)),from=[stops[3][0],stops[0][1]-60];
  if(sp>0)D(lerp(from[0],p.a[0],sp),lerp(from[1],p.a[1],sp),28);
  return[lerp(from[0],p.b[0],sp),lerp(from[1],p.b[1],sp),28]}});
function wheel(X,Yy,size,from,to,k,col){const v=lerp(from,to,k);x.save();x.beginPath();x.rect(X-size*.36,Yy-size*.78,size*.72,size*.86);x.clip();
  const fl=Math.floor(v);for(let d=fl;d<=fl+1;d++)T(String(((d%10)+10)%10),X,Yy+(d-v)*size*.9,col,850,size,'A','center');x.restore()}
// 5 CELLS ------------------------------------------------
const STATS=[[17,'people on my team','from 12'],[30,'brands','10 European marketplaces'],[12,'AI agents','a human approves every action']];
function cellXY(k){const cols=V(6,10),cell=V(150,120),ox=V(540-2.5*150,1300-4.5*120),oy=V(760,300);return[ox+(k%cols)*cell,oy+Math.floor(k/cols)*cell]}
SC.push({d:4.6,
 end(){const c=cellXY(0);return[c[0],c[1],30]},
 draw(t){bg(DARK);const S=SC[3].end(),pa=pctL().a,fade=1-oc(seg(t,0,.3));
  if(fade>0){D(pa[0],pa[1],28*fade)}
  const c0=cellXY(0);let dot=t<.4?hop(S,[c0[0],c0[1],30],t/.4,120):[c0[0],c0[1],30];
  if(t<.4)return dot;
  const lt0=t-.4,i=Math.min(2,Math.floor(lt0/1.4)),lt=lt0-i*1.4,st=STATS[i],n=st[0],prev=i?STATS[i-1][0]:1,sp=oc(seg(lt,0,.55));
  for(let k=1;k<Math.max(n,prev);k++){const [tx,ty]=cellXY(k),par=cellXY(Math.floor(k/2)),src=k<prev;
    const X=src?tx:lerp(par[0],tx,sp),Yy=src?ty:lerp(par[1],ty,sp);const r=k<n?(src?30:30*sp):30*(1-sp);
    const born=src?(i&&k>=STATS[Math.max(0,i-2)][0]?1:1):sp;const warm=src?0:1-seg(lt,.45,.9);D(X,Yy,r,warm>0?mix(Y,SINK,1-warm):SINK)}
  const kk=oc(seg(lt,.1,.4)),nx=V(90,140),ny=V(1560,640);
  T(String(n>prev?Math.round(lerp(prev,n,oc(seg(lt,0,.5)))):n)+(i===2?'+':''),nx,ny,SINK,850,V(200,220),'A','left',kk);
  T(st[1],nx+4,ny+V(80,80),SINK,600,V(58,60),'P','left',kk);T(st[2],nx+4,ny+V(150,150),DM,400,V(46,46),'P','left',kk);
  return dot}});
function mix(a,b,k){const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=p(a),B=p(b);return`rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],k))).join(',')})`}
// 6 PORTRAIT ---------------------------------------------
function htL(){const cell=V(W/HN*.94,900/HN),ox=V((W-W/HN*.94*HN)/2,120),oy=V(320,90);return{cell,ox,oy}}
function periodL(){const X=V(90,1120),y2=V(1700,620),s=V(56,64);return[X+tw('started as chaos',600,s,'P')+14,y2-10,14]}
function drawPortrait(t,alpha=1,fly=true,lightAt=.35){const L=htL(),m=fly?io(seg(t,0,1.4)):1;
  HT.forEach((p,k)=>{const gx=L.ox+p.i*L.cell+L.cell/2,gy=L.oy+p.j*L.cell+L.cell/2;const sx=lerp(W/2+(hash(k)-.5)*1400,gx,m),sy=lerp(H/2+(hash(k,2)-.5)*1600,gy,m);
   const r=Math.max(L.cell*.5*Math.sqrt(p.v)*m,(1-m)*(p.v>.05?4:0));if(r>.5)D(sx,sy,r*alpha,t<lightAt?SINK:INK)})}
SC.push({d:2.8,
 end(){return periodL()},
 draw(t){const S=SC[4].end();bg(DARK);wipe(PAPER,S[0],S[1],seg(t,0,.5));drawPortrait(t);
  const X=V(90,1120);rise('Every one of them',X,V(1620,540),INK,600,V(56,64),1.2,t,'P');rise('started as chaos',X,V(1700,620),INK,600,V(56,64),1.35,t,'P');
  const E=this.end();if(t<1.75)return hop(S,[E[0],E[1],lerp(30,14,seg(t,1.2,1.75))],seg(t,.5,1.75),V(300,200));
  const sq=t<1.9?1-Math.sin(seg(t,1.75,1.9)*Math.PI)*.35:1;return[E[0],E[1],14,1/sq,sq]}});
// 7 END ----------------------------------------------------
SC.push({d:3.8,
 end(){return[0,0,0]},
 draw(t){bg(PAPER);const S=SC[5].end(),fa=1-oc(seg(t,0,.35));if(fa>0){x.save();x.globalAlpha=fa;drawPortrait(9,1,false);const X=V(90,1120);T('Every one of them',X,V(1620,540),INK,600,V(56,64),'P');T('started as chaos',X,V(1700,620),INK,600,V(56,64),'P');x.restore()}
  const size=V(210,160),X=V(90,140);let qx,qb;
  const LN=LAND?ENDQ.land:ENDQ.port,Y0=LAND?660-(LN.length-1)*160:1080-(LN.length-1)*190;
  LN.forEach((w,i)=>rise(w,X,Y0+i*(LAND?160:190),INK,850,size,.25+i*(LAND?.15:.12),t));qb=Y0+(LN.length-1)*(LAND?160:190);qx=X+tw(LN[LN.length-1],850,size)+8;
  const qa=oc(seg(t,.55,.8));if(qa>0){x.save();x.globalAlpha=qa;x.beginPath();x.rect(qx-10,qb-size,size,size*.8);x.clip();T('?',qx,qb,INK,850,size);x.restore()}
  const qw=tw('?',850,size),Q=[qx+qw*.5,qb-size*.075,size*.085];
  const NX=V(90,1220),NY=V(1320,420);
  rise('Rajas Belsare',NX,NY,INK,850,V(96,96),1.4,t);rise('E-commerce & operations, Pune',NX+4,NY+70,MUTE,400,44,1.55,t,'P');
  const k3=oc(seg(t,1.8,2.2));x.save();x.globalAlpha=k3;x.beginPath();x.roundRect(NX,NY+180,600,100,14);x.fillStyle=Y;x.fill();x.restore();T('rajasbelsare.com',NX+30,NY+248,INK,500,50,'M','left',k3);
  T('8 games. About a minute each.',NX+4,NY+360,MUTE,400,44,'P','left',oc(seg(t,2.1,2.5)));
  if(t<.55)return[S[0],S[1]-Math.sin(seg(t,0,.25)*Math.PI)*20,S[2]];
  if(t<1.25)return hop([S[0],S[1],S[2]],Q,seg(t,.55,1.25),V(520,320));
  const sq=t<1.4?1-Math.sin(seg(t,1.25,1.4)*Math.PI)*.35:1;return[Q[0],Q[1],Q[2],1/sq,sq]}});

let STARTS=[],DUR=0;
function frame(t){x.setTransform(1,0,0,1,0,0);let i=STARTS.findIndex((s,k)=>t>=s&&t<s+SC[k].d);if(i<0)i=SC.length-1;const lt=Math.min(t-STARTS[i],SC[i].d);
  const d=SC[i].draw(lt);if(d)D(d[0],d[1],d[2],Y,d[3]||1,d[4]||1);return i}
function sampleText(str,size,step){const c=document.createElement('canvas');c.width=1080;c.height=900;const g=c.getContext('2d');g.font=`900 ${size}px ${FAM.A}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#000';g.fillText(str,540,450);const d=g.getImageData(0,0,1080,900).data;const P=[];
  for(let yy=step/2;yy<900;yy+=step)for(let xx=step/2;xx<1080;xx+=step){if(d[(Math.floor(yy)*1080+Math.floor(xx))*4+3]>128)P.push([xx-540,yy-450])}
  // put a point near the centre first: it is our dot
  P.sort((a,b)=>Math.hypot(a[0]+60,a[1]-40)-Math.hypot(b[0]+60,b[1]-40));return P}
function prepHT(img){HT=[];const c=document.createElement('canvas'),g=c.getContext('2d');c.width=HN;c.height=HN;g.drawImage(img,95,15,370,370,0,0,HN,HN);const d=g.getImageData(0,0,HN,HN).data;const Lm=[];
  for(let k=0;k<HN*HN;k++)Lm.push((.299*d[k*4]+.587*d[k*4+1]+.114*d[k*4+2])/255);const s=Lm.slice().sort((a,b)=>a-b),lo=s[Math.floor(s.length*.04)],hi=s[Math.floor(s.length*.9)];
  for(let j=0;j<HN;j++)for(let i=0;i<HN;i++){const l=cl((Lm[j*HN+i]-lo)/(hi-lo));const dx=(i-HN*.5)/(HN*.5),dy=(j-HN*.46)/(HN*.6);const m=cl(1.45-Math.hypot(dx*1.1,dy)*1.15);HT.push({i,j,v:Math.pow(1-l,1.25)*m})}}
let ENDQ={land:['Can you do','my job'],port:['Can you','do my','job']};
async function init(cv,o){if(o.endq)ENDQ=o.endq;LAND=!!o.land;W=cv.width=LAND?1920:1080;H=cv.height=LAND?1080:1920;x=cv.getContext('2d');FAM=o.fams;R0=30;
  STARTS=[];DUR=0;SC.forEach(s=>{STARTS.push(DUR);DUR+=s.d});
  try{await Promise.all([`850 100px ${FAM.A}`,`900 100px ${FAM.A}`,`500 20px ${FAM.M}`,`400 20px ${FAM.P}`,`600 20px ${FAM.P}`].map(f=>document.fonts.load(f)))}catch(e){}
  TEN=sampleText('10',640,30);if(!HT.length){const img=new Image();img.src=o.photo;try{await img.decode();prepHT(img)}catch(e){}}
  return DUR}
function bgAt(t){let i=STARTS.findIndex((s,k)=>t>=s&&t<s+SC[k].d);if(i<0)i=SC.length-1;const lt=t-STARTS[i];return (i===3&&lt>.3)||i===4||(i===5&&lt<.3)?DARK:PAPER}
window.STORY={init,frame,bgAt,get DUR(){return DUR},get scenes(){return STARTS.map((s,k)=>[s,s+SC[k].d])}};
})();
