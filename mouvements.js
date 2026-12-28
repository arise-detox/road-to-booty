/* Démonstrations animées de Road to Booty : une silhouette articulée, deux positions par exercice.
   Vue de profil (tête vers la droite debout) : h hanche, s épaule, f/g cheville proche/loin, a/b main proche/loin,
   k/l genou imposé, e/d coude imposé, t/u angle du pied proche/loin. Vue de face (F:1) : paires [gauche, droite].
   p : position de départ, q : ce qui change à l'arrivée, x : matériel, z : zone travaillée (g fessiers, d dos, a abdos, h épaules). */
window.RTB_FIG=(()=>{
const T=50,TH=40,UA=26,FA=25,SOL=165;
const M={
hip:{z:'g',A:'s',p:{s:[72,116],h:[111,148],f:[162,160],a:[112,130]},q:{h:[122,116],a:[120,102]},x:[['bench',38,78,126],['bar','h',0,-15]]},
hipH:{of:'hip',x:[['sofa',26,78,126],['db','h',0,-15]]},
hip1:{of:'hip',p2:{g:[136,104]},q2:{g:[148,76]},x:[['bench',38,78,126]]},hip1H:{of:'hip1',x:[['sofa',26,78,126]]},
bridge:{z:'g',A:'s',p:{s:[62,154],h:[112,154],f:[146,160],a:[108,161]},q:{h:[107,130]},x:[]},
frog:{z:'g',A:'s',p:{s:[62,154],h:[112,154],f:[142,160],k:[140,142],a:[108,161]},q:{h:[109,135],k:[143,130]},x:[]},
squat:{z:'g',p:{h:[100,81],s:[103,31],f:[102,160],a:[108,36]},q:{h:[80,122],s:[108,80],a:[113,84]},x:[['bar','s',-6,-5]]},
squatH:{of:'squat',p2:{a:[118,50]},q2:{a:[124,98]},x:[['db','a',3,0,1]]},
press:{z:'g',p:{h:[84,136],s:[48,102],f:[142,86],t:-130,a:[82,146]},q:{f:[116,109]},x:[['sled'],['seat']]},
pressH:{F:1,z:'g',p:{s:[120,34],h:[120,84],k:[[96,120],[144,120]],f:[[86,160],[154,160]],e:[[107,60],[133,60]],a:[[116,86],[124,86]]},q:{s:[120,66],h:[120,115],k:[[78,124],[162,124]],e:[[107,92],[133,92]],a:[[116,118],[124,118]]},x:[['db','a',0,8,1]]},
rdl:{z:'g',p:{h:[100,81],s:[100,31],f:[102,160],a:[108,81]},q:{h:[78,89],s:[122,65],a:[113,114]},x:[['bar','a',0,0]]},rdlH:{of:'rdl',x:[['db','a',0,0]]},
bss:{z:'g',p:{h:[108,90],s:[113,40],f:[126,160],g:[62,122],u:170,a:[114,90]},q:{h:[99,120],s:[111,71],a:[112,121]},x:[['bench',36,72,128],['db','a',0,4]]},bssH:{of:'bss',x:[['sofa',22,72,128],['db','a',0,4]]},
lunge:{z:'g',p:{h:[112,81],s:[112,31],f:[114,160],g:[110,160],a:[112,81]},q:{h:[92,118],s:[97,68],g:[40,150],u:70,a:[97,118]},x:[['db','a',0,4]]},
stepup:{z:'g',p:{h:[100,83],s:[108,34],f:[140,131],g:[96,160],a:[108,84]},q:{h:[138,52],s:[141,2],g:[132,131],a:[141,52]},x:[['box',118,168,136],['db','a',0,4]]},
ext:{z:'g',p:{h:[110,100],s:[132,145],f:[54,157],t:40,a:[116,134],e:[128,122]},q:{s:[145,65],a:[146,86],e:[158,84]},x:[['rom']]},
extH:{z:'g',p:{h:[100,81],s:[100,31],f:[102,160],a:[110,40]},q:{h:[78,89],s:[122,65],a:[132,74]},x:[['line','f','s']]},
abdm:{F:1,z:'g',p:{s:[120,52],h:[120,98],k:[[108,108],[132,108]],f:[[106,150],[134,150]],e:[[98,76],[142,76]],a:[[106,96],[134,96]]},q:{k:[[82,106],[158,106]],f:[[80,149],[160,149]]},x:[['chair',1],['pads']]},abdmH:{of:'abdm',x:[['chair'],['band']]},
kick:{z:'g',p:{h:[106,83],s:[134,42],g:[110,160],f:[104,157],a:[166,66]},q:{f:[44,130],t:40},x:[['post',172],['line','f',[172,158]]]},kickH:{of:'kick',x:[['wall',172],['line','f','g']]},
walk:{F:1,z:'g',p:{s:[108,50],h:[108,98],k:[[88,128],[128,128]],f:[[92,160],[124,160]],e:[[88,74],[128,74]],a:[[103,72],[113,72]]},q:{s:[122,50],h:[122,98],k:[[96,128],[150,128]],f:[[92,160],[156,160]],e:[[102,74],[142,74]],a:[[117,72],[127,72]]},x:[['band']]},
lat:{z:'d',p:{h:[106,120],s:[104,70],f:[140,160],a:[112,21]},q:{s:[98,71],a:[118,62]},x:[['stool',84,122,132],['line','a',[122,-24]],['grip']]},
latH:{z:'d',p:{h:[100,119],s:[102,69],f:[62,160],k:[100,159],t:180,a:[122,24]},q:{s:[96,69],a:[116,62]},x:[['line','a',[150,-14]],['grip']]},
pull:{z:'d',air:1,p:{h:[110,100],s:[110,50],f:[86,140],a:[112,0]},q:{h:[108,72],s:[110,22],f:[86,112]},x:[['rail',0],['line','k',[112,0]]]},
row:{z:'d',p:{h:[96,142],s:[106,93],f:[168,146],t:-80,a:[152,106]},q:{s:[92,92],a:[112,116]},x:[['stool',72,116,153],['foot',176],['line','a',[186,112]],['grip']]},
rowH:{of:'row',p2:{h:[96,153],s:[106,104],f:[172,156],a:[152,116]},q2:{s:[92,103],a:[112,128]},x:[['line','a','f'],['grip']]},
srow:{z:'d',p:{h:[88,116],s:[124,81],f:[36,156],t:60,a:[126,131]},q:{a:[112,106]},x:[['incl'],['db','a',0,0]]},
srowH:{z:'d',p:{h:[78,90],s:[123,68],f:[100,160],a:[122,117]},q:{a:[98,90]},x:[['db','a',0,0]]},
drow:{z:'d',p:{h:[96,84],s:[145,74],f:[92,160],g:[72,113],l:[110,115],u:180,b:[150,117],a:[143,124]},q:{a:[114,92]},x:[['bench',100,184,122],['db','a',0,0]]},
over:{z:'d',ap:1,p:{h:[92,83],s:[108,36],f:[98,160],a:[154,20]},q:{a:[108,86]},x:[['line','a',[190,-16]],['grip']]},
face:{z:'d',p:{h:[94,80],s:[92,30],f:[94,160],a:[141,22]},q:{a:[104,14],e:[80,16]},x:[['line','a',[190,14]],['grip']],eb:1},
fly:{F:1,z:'d',p:{s:[120,66],h:[120,88],k:[[106,122],[134,122]],f:[[104,160],[136,160]],e:[[104,86],[136,86]],a:[[112,108],[128,108]]},q:{e:[[80,68],[160,68]],a:[[57,60],[183,60]]},x:[['db','a',0,3]]},
push:{z:'h',p:{h:[99,107],s:[138,76],f:[36,156],t:62,a:[146,124]},q:{h:[107,120],s:[152,98]},x:[['bench',132,196,129]]},pushH:{of:'push',x:[['sofa',132,200,129]]},
ohp:{F:1,z:'h',p:{s:[120,32],h:[120,82],k:[[109,121],[131,121]],f:[[106,160],[134,160]],e:[[90,54],[150,54]],a:[[90,28],[150,28]]},q:{e:[[92,12],[148,12]],a:[[104,-12],[136,-12]]},x:[['db','a',0,0]]},
dead:{z:'a',p:{h:[120,153],s:[70,153],f:[160,113],g:[163,110],t:-90,u:-90,a:[70,104],b:[74,104]},q:{f:[198,146],b:[23,144]},x:[]},
plank:{z:'a',s:1,p:{h:[100,138],s:[150,133],f:[21,148],t:75,e:[150,159],a:[174,160]},q:{h:[100,136]},x:[]},
side:{F:1,z:'a',s:1,p:{s:[146,116],h:[99,133],k:[[62,146],[62,144]],f:[[24,158],[24,152]],e:[[128,88],[153,158]],a:[[104,118],[177,160]]},q:{h:[99,131]},x:[]},
dip:{of:'side',s:0,p2:{h:[99,149],k:[[62,154],[62,150]]},q2:{h:[99,127],k:[[62,142],[62,139]]},x:[]},
taps:{z:'a',p:{h:[102,127],s:[149,110],f:[26,150],t:75,a:[152,160],b:[156,160]},q:{a:[158,116],e:[146,135]},x:[]},
mtn:{z:'a',p:{h:[102,122],s:[149,110],f:[26,150],t:75,g:[108,146],u:60,a:[152,160]},q:{f:[108,146],t:60,g:[26,150],u:75},x:[]},
rev:{z:'a',A:'s',p:{s:[66,154],h:[116,154],f:[152,130],t:-40,a:[112,161]},q:{h:[108,133],f:[104,84],t:-70},x:[]},
crunch:{z:'a',p:{h:[120,154],s:[70,154],f:[156,160],a:[52,146],e:[62,130]},q:{s:[77,129],a:[64,114],e:[82,104]},x:[]},
ccr:{z:'a',p:{h:[92,120],s:[112,74],f:[62,160],k:[102,159],t:180,a:[127,60],e:[134,82]},q:{h:[86,122],s:[132,103],a:[152,110],e:[136,126]},x:[['line','a',[158,-16]]]},
ccrH:{of:'crunch',p2:{a:[80,134],e:[88,146]},q2:{a:[92,116],e:[96,138]},x:[['db','a',0,0]]},
leg:{z:'a',air:1,p:{h:[110,90],s:[110,40],f:[112,169],a:[112,-10]},q:{h:[116,88],f:[150,122]},x:[['rail',-10]]},
legH:{z:'a',fp:1,p:{h:[116,154],s:[66,154],f:[195,150],t:-80,a:[112,161]},q:{f:[122,75],t:-170},x:[]},
pal:{z:'a',p:{h:[100,82],s:[100,32],f:[102,160],a:[114,52]},q:{a:[149,46]},x:[['line','a',[34,28],1],['grip']]},
bird:{z:'a',p:{h:[92,119],s:[141,112],f:[54,160],k:[92,159],t:180,g:[54,160],l:[92,159],u:180,a:[142,160],b:[146,160]},q:{f:[13,110],k:[52,114],t:100,b:[189,100]},x:[]},
hol:{z:'a',s:1,p:{h:[116,156],s:[68,143],f:[194,134],t:-30,a:[25,120]},q:{f:[194,131]},x:[]},
bic:{z:'a',p:{h:[120,154],s:[74,134],f:[196,140],t:-50,g:[142,116],u:-40,a:[60,118],e:[82,112]},q:{f:[142,116],t:-40,g:[196,140],u:-50},x:[]},
whl:{z:'a',p:{h:[84,119],s:[122,87],f:[46,160],k:[84,159],t:180,a:[136,134]},q:{h:[115,133],s:[163,119],a:[206,143]},x:[['wheel']]},
whlH:{z:'a',p:{h:[104,138],s:[154,133],f:[25,148],t:75,e:[154,159],a:[178,160]},q:{h:[90,140],s:[139,135],f:[11,148]},x:[['towel']]}
};
const get=id=>{let m=M[id];if(m.of){const o=get(m.of);m={...o,...m,p:{...o.p,...m.p2},q:{...o.q,...m.q2}}}return m};
const mix=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>mix(v,b[i],t)):a+(b-a)*t;
const at=(m,t)=>{const o={},e={...m.p,...m.q};for(const k in e)o[k]=m.p[k]!==undefined&&m.q[k]!==undefined?mix(m.p[k],m.q[k],t):e[k];
  const pol=(c,k)=>{const g=v=>[Math.atan2(v[1]-c[1],v[0]-c[0]),Math.hypot(v[0]-c[0],v[1]-c[1])],A=g(m.p[k]),B=g(m.q[k]),an=A[0]+(B[0]-A[0])*t,r=A[1]+(B[1]-A[1])*t;o[k]=[c[0]+r*Math.cos(an),c[1]+r*Math.sin(an)]};
  if(m.ap)pol(m.p.s,'a');if(m.fp)pol(m.p.h,'f');
  // un coude ou un genou imposé d'un seul côté part de sa position naturelle
  for(const[k,c,g,l1,l2,sg]of[['e','s','a',UA,FA,m.eb||-1],['k','h','f',TH,TH,1]])if(!m.F&&(m.p[k]===undefined)!==(m.q[k]===undefined)){const w=m.p[k]===undefined?m.p:{...m.p,...m.q};const n=ik(w[c],w[g],l1,l2,sg)[0];o[k]=m.p[k]===undefined?mix(n,m.q[k],t):mix(m.p[k],n,t)}
  if(!m.F){const an=m.A==='s'?'s':'h',ot=an==='s'?'h':'s',dx=o[ot][0]-o[an][0],dy=o[ot][1]-o[an][1],n=Math.hypot(dx,dy);o[ot]=[o[an][0]+dx/n*T,o[an][1]+dy/n*T]}
  return o};
function ik(a,b,l1,l2,s){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01;dx/=d;dy/=d;d=Math.min(d,l1+l2-.2);const x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x));return[[a[0]+dx*x+dy*h*s,a[1]+dy*x-dx*h*s],[a[0]+dx*d,a[1]+dy*d]]}
const r1=v=>Math.round(v*10)/10;
/* segment effilé entre deux cercles */
function cap(a,b,ra,rb,c){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy);if(d<.5)return `<circle cx="${r1(a[0])}" cy="${r1(a[1])}" r="${ra}" fill="${c}"/>`;const n=[-dy/d,dx/d],P=(p,r)=>`${r1(p[0]+n[0]*r)} ${r1(p[1]+n[1]*r)}`;return `<path fill="${c}" d="M${P(a,ra)}A${ra} ${ra} 0 0 1 ${P(a,-ra)}L${P(b,-rb)}A${rb} ${rb} 0 0 1 ${P(b,rb)}Z"/>`}
const dot=(p,r,c)=>`<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="${r}" fill="${c}"/>`;
const C={skin:'#d99a78',skin2:'#b97d60',pant:'#8f2350',pant2:'#661539',top:'#33061c',hair:'#3a1a12',shoe:'#fff',shoe2:'#e6cfc6',hot:'#ff7a3d',gear:'#4b4350',gear2:'#8a7f90',cable:'#6d6473',wood:'#e8bfa6'};
const foot=(k,f,ang,c)=>{const a=ang*Math.PI/180,o=[f[0]+Math.cos(a)*11,f[1]+Math.sin(a)*11],n=[-Math.sin(a),Math.cos(a)],s=n[0]*(f[0]-k[0])+n[1]*(f[1]-k[1])>0?1:-1,q=[n[0]*s*1.5,n[1]*s*1.5];return cap([f[0]+q[0]-Math.cos(a)*2,f[1]+q[1]-Math.sin(a)*2],[o[0]+q[0],o[1]+q[1]],3.6,2.8,c)};
function side(m,o){
  const u=[(o.s[0]-o.h[0])/T,(o.s[1]-o.h[1])/T],fr=[-u[1],u[0]],pt=(b,x,y)=>[b[0]+u[0]*x+fr[0]*y,b[1]+u[1]*x+fr[1]*y];
  const g=o.g||[o.f[0]+5,o.f[1]],b=o.b||[o.a[0]+4,o.a[1]],L=(to,k)=>k?[k,to]:ik(o.h,to,TH,TH,1),A=(to,e)=>e?[e,to]:ik(o.s,to,UA,FA,m.eb||-1);
  const lk=o.l||(o.g?0:o.k&&[o.k[0]+4,o.k[1]]),le=o.b?0:o.e&&[o.e[0]+4,o.e[1]];
  const l1=L(o.f,o.k),l2=L(g,lk),a1=A(o.a,o.e),a2=A(b,le);
  Object.assign(o,{_k:l1[0],_f:l1[1],_g:l2[1],_a:a1[1],_b:a2[1]});
  const leg=(l,t,p,c,sh)=>cap(o.h,l[0],10,6.5,p)+cap(l[0],l[1],6.4,3.6,p)+foot(l[0],l[1],t,sh);
  const arm=(a,c)=>cap(o.s,a[0],5.2,4,c)+cap(a[0],a[1],4,3,c)+dot(a[1],3.6,c);
  const hd=pt(o.s,17,2),bun=pt(o.s,20,-10),z=m.z;
  const far=arm(a2,C.skin2)+leg(l2,o.g?o.u??0:o.t??0,C.pant2,C.pant2,C.shoe2);
  const mid=cap(pt(o.s,-1,0),hd,4.5,4.5,C.skin)+dot(bun,5,C.hair)+dot(pt(o.s,19,-1),9.2,C.hair)+dot(pt(o.s,18,2.4),8,C.skin)
   +cap(o.h,pt(o.h,24,0),10,7.6,C.skin)+cap(pt(o.h,24,0),pt(o.s,-3,0),7.8,8.6,C.top)+dot(pt(o.s,-13,5),6,C.top)
   +dot(pt(o.h,-1,-5),10.5,C.pant)+cap(o.h,pt(o.h,7,0),10.4,9,C.pant);
  const hot=z==='g'?dot(pt(o.h,-1,-7),7.5,C.hot):z==='d'?cap(pt(o.s,-8,-5),pt(o.h,20,-4),4,3.4,C.hot):z==='a'?cap(pt(o.h,12,5),pt(o.h,26,4.5),3.4,3.4,C.hot):dot(o.s,6,C.hot);
  const near=leg(l1,o.t??0,C.pant,C.pant,C.shoe);
  return{far,body:mid+(z==='g'?near+hot:near+hot),arm:arm(a1,C.skin)+(z==='h'?dot(o.s,5,C.hot):'')}}
function face(m,o){
  const dx=o.s[0]-o.h[0],dy=o.s[1]-o.h[1],n=Math.hypot(dx,dy),u=[dx/n,dy/n],w=[-u[1],u[0]],P=(b,x,y)=>[b[0]+u[0]*x+w[0]*y,b[1]+u[1]*x+w[1]*y],z=m.z;
  const S=[P(o.s,-2,-13),P(o.s,-2,13)],H=[P(o.h,0,-7),P(o.h,0,7)];Object.assign(o,{_a:o.a[0],_b:o.a[1],_k:o.k[0],_l:o.k[1]});
  let r=[0,1].map(i=>cap(H[i],o.k[i],9.5,6.6,C.pant)+cap(o.k[i],o.f[i],6.4,3.8,C.pant)+dot([o.f[i][0]+(Math.abs(u[1])>.7?(i?2:-2):0),o.f[i][1]+1.5],4.6,C.shoe)).join('');
  const hd=P(o.s,17,0),tor=(a,b,c,ra,rb)=>cap(P(o.h,n*a,0),P(o.h,n*b,0),ra,rb,c);
  let t=dot(P(o.s,27,0),5,C.hair)+dot(P(o.s,18.5,0),9.6,C.hair)+cap(o.s,hd,4.5,4.5,C.skin)+dot(P(o.s,16.5,0),8,C.skin)
   +tor(.05,.5,C.skin,11,9.5)+tor(.5,.85,C.top,10,11)+cap(S[0],S[1],6,6,C.top)+cap(H[0],H[1],10,10,C.pant);
  const hot=z==='g'?dot(P(o.h,-1,-13),5.5,C.hot)+dot(P(o.h,-1,13),5.5,C.hot):z==='d'?cap(P(o.s,-3,-7),P(o.s,-3,7),4.5,4.5,C.hot):z==='a'?cap(P(o.h,n*.28,6),P(o.h,n*.52,6),4,4,C.hot):dot(S[0],5.6,C.hot)+dot(S[1],5.6,C.hot);
  const arms=[0,1].map(i=>cap(S[i],o.e[i],5,4,C.skin)+cap(o.e[i],o.a[i],4,3,C.skin)+dot(o.a[i],3.6,C.skin)).join('');
  return{far:'',body:r+t+(z==='h'?'':hot),arm:arms+(z==='h'?hot:'')}}
const rect=(x,y,w,h,c,r=2)=>`<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r}" fill="${c}"/>`;
const ln=(a,b,c,w)=>`<line x1="${r1(a[0])}" y1="${r1(a[1])}" x2="${r1(b[0])}" y2="${r1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const db=(p,v)=>v?rect(p[0]-1.8,p[1]-9,3.6,18,C.gear2)+rect(p[0]-7,p[1]-13,14,7,C.gear)+rect(p[0]-7,p[1]+6,14,7,C.gear):rect(p[0]-9,p[1]-1.8,18,3.6,C.gear2)+rect(p[0]-13,p[1]-6,7,12,C.gear)+rect(p[0]+6,p[1]-6,7,12,C.gear);
function gear(m,o){let back='',front='';const J=k=>Array.isArray(k)?k:k==='s'?o.s:k==='h'?o.h:o['_'+k];
  for(const[t,a,b,c,d]of m.x)switch(t){
   case'bench':back+=rect(a,c,b-a,8,C.gear,3)+rect(a+6,c+8,4,SOL-c-8,C.gear2)+rect(b-10,c+8,4,SOL-c-8,C.gear2);break;
   case'sofa':back+=rect(a,c,b-a,SOL-c-3,C.wood,7)+rect(a,c-(a<100?24:0),a<100?14:0,SOL-c+21,'#d79f80',6)+rect(a>100?b-12:a,c-24,12,SOL-c+21,'#d79f80',6);break;
   case'box':back+=rect(a,c,b-a,SOL-c,'#d79f80',3)+rect(a,c,b-a,5,C.wood,2);break;
   case'stool':back+=rect(a,b?c:c,b-a,6,C.gear,3)+rect((a+b)/2-3,c+6,6,SOL-c-6,C.gear2);break;
   case'chair':back+=rect(92,44,56,62,a?C.gear2:C.wood,9)+rect(88,104,64,10,a?C.gear:'#d79f80',4)+rect(96,114,5,SOL-114,C.gear2)+rect(139,114,5,SOL-114,C.gear2);break;
   case'pads':front+=[0,1].map(i=>rect(o.k[i][0]+(i?6:-13),o.k[i][1]-10,7,20,C.gear,3)).join('');break;
   case'band':front+=ln([o.k[0][0]-5,o.k[0][1]-7],[o.k[1][0]+5,o.k[1][1]-7],'#2a9d8f',4.5);break;
   case'seat':back+=`<path d="M34 88L84 148L108 148" fill="none" stroke="${C.gear}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`+ln([64,130],[56,163],C.gear2,5)+ln([98,150],[98,163],C.gear2,5);break;
   case'sled':{const f=o._f,n=[.77,-.63];back+=ln([112,130],[178,76],C.gear2,4);front+=ln([f[0]+n[0]*6-.63*22,f[1]+n[1]*6-.77*22],[f[0]+n[0]*6+.63*14,f[1]+n[1]*6+.77*14],C.gear,6);break}
   case'rom':back+=ln([62,163],[112,122],C.gear2,5)+ln([112,122],[128,163],C.gear2,5)+ln([106,120],[126,100],C.gear,9)+ln([50,142],[62,154],C.gear,6);break;
   case'incl':back+=ln([94,136],[142,90],C.gear,8)+ln([118,114],[118,163],C.gear2,5)+ln([102,163],[134,163],C.gear2,5);break;
   case'post':back+=rect(a,8,7,SOL-8,C.gear2);break;
   case'wall':back+=rect(a,0,10,SOL,C.wood,0);break;
   case'foot':back+=ln([a,128],[a+4,SOL-4],C.gear,6);break;
   case'rail':front+=ln([84,a],[140,a],C.gear,5);break;
   case'line':{const s=ln(J(a),J(b),Array.isArray(b)&&!c?C.cable:'#2a9d8f',2.4);if(c)back+=ln(J(a),J(b),C.cable,2.4);else front+=s;break}
   case'grip':front+=ln([o._a[0]-6,o._a[1]-2],[o._a[0]+7,o._a[1]+2],C.gear,4);break;
   case'wheel':front+=dot([o._a[0],151],14,C.gear)+dot([o._a[0],151],5,C.gear2)+ln(o._a,[o._a[0],151],C.gear2,4);break;
   case'towel':front+=rect(o._f[0]-2,160,28,4,'#2a9d8f',2);break;
   case'bar':{const p=J(a),g=dot([p[0]+b,p[1]+c],19,C.gear)+dot([p[0]+b,p[1]+c],13,'#6b6171')+dot([p[0]+b,p[1]+c],4,'#e9e2ec');if(a==='s')back+=g;else front+=g;break}
   case'db':{const l=m.F&&!d?[J(a),o._b]:m.F?[[(o._a[0]+o._b[0])/2,o._a[1]]]:[J(a)];front+=l.map(p=>db([p[0]+b,p[1]+c],d)).join('');break}
  }return{back,front}}
const box={};
function bounds(id,m){if(box[id])return box[id];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;const add=(p,r)=>{x0=Math.min(x0,p[0]-r);x1=Math.max(x1,p[0]+r);y0=Math.min(y0,p[1]-r);y1=Math.max(y1,p[1]+r)};
  for(const t of[0,.5,1]){const o=at(m,t);(m.F?face:side)(m,o);const n=Math.hypot(o.s[0]-o.h[0],o.s[1]-o.h[1]);add([o.s[0]+(o.s[0]-o.h[0])/n*20,o.s[1]+(o.s[1]-o.h[1])/n*20],13);add(o.s,11);add(o.h,14);for(const v of[o._a,o._b,o._k,o._f,o._g,...(m.F?[...o.k,...o.f,...o.a,...o.e]:[])])if(v)add(v,12);if(m.x.some(x=>x[0]==='bar'))for(const x of m.x)if(x[0]==='bar'){const p=x[1]==='s'?o.s:x[1]==='h'?o.h:o._a;add([p[0]+x[2],p[1]+x[3]],20)}}
  for(const x of m.x)if(['bench','sofa','box','stool'].includes(x[0])){add([x[1],x[3]],2);add([x[2],x[3]],2)}
  if(!m.air)y1=172;let w=x1-x0+10,h=y1-y0+6;const R=1,s=Math.max(w,h*R),cx=(x0+x1)/2;return box[id]=[cx-s/2,m.air?(y0+y1)/2-s/2:y1-s/R+(s/R-h)/2.6,s,s/R].map(r1)}
/* t : 0 départ, 1 arrivée */
function draw(id,t){const m=get(id),o=at(m,t),v=bounds(id,m),f=(m.F?face:side)(m,o),g=gear(m,o);return{vb:v.join(' '),html:(m.air?'':`<rect x="${v[0]}" y="${SOL}" width="${v[2]}" height="${r1(Math.max(0,v[1]+v[3]-SOL))}" fill="#f6cdb9"/>`)+g.back+f.far+f.body+(m.x.some(x=>x[0]==='bar'&&x[1]==='h')?g.front+f.arm:f.arm+g.front)}}
const pick=(id,home)=>home&&M[id+'H']?id+'H':id==='hipp'?(home?'hipH':'hip'):id;
return{ids:Object.keys(M),draw,pick,still:id=>!!get(id).s}})();
