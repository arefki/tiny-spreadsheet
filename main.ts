import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const isE=Array.isArray,V=['#VALUE!'],D=['#DIV/0!'],X=['#REF!'],N=['#NAME?'],A=['#N/A'],U=['#NUM!'],G=['#CIRC!'];
const TH=e=>{throw e};
const co=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const R=/"[^"]*"|\d+(\.\d+)?|[A-Z$]+\d+(?::[A-Z$]+\d+)?|[A-Z_][A-Z0-9_.]*|<>|<=|>=|[-+*/^&=<>%(),]/g;
const tk=s=>s.match(R)||[];
const LV=o=>o=='^'?5:o=='*'||o=='/'?4:o=='+'||o=='-'?3:o=='&'?2:'=<>'.includes(o[0])?1:0;
const pf=s=>{const t=tk(s);let i=0;const is=v=>t[i]==v;const xp=v=>{if(t[i]!=v)throw 0;i++;};
const pr=()=>{const x=t[i++];if(!x)throw 0;
if(x[0]=='"')return[0,x.slice(1,-1)];
if(x[0]>='0'&&x[0]<='9')return[0,+x];
if(x=='('){const e=ex(1);xp(')');return e;}
if(/^\$?[A-Z]\$?\d/.test(x)){const p=x.replaceAll('$','').split(':'),a=co(p[0]);if(!p[1])return[1,a[0],a[1]];const b=co(p[1]);return[2,a[0],a[1],b[0],b[1]];}
const u=x.toUpperCase();
if(t[i]=='('){i++;const g=[];while(t[i]!=')'){g.push(ex(1));if(t[i]==',')i++;}xp(')');return[4,g,u];}
if(u=='TRUE'||u=='FALSE')return[0,u=='TRUE'];
return[3,u];};
const un=()=>{if(is('-')||is('+')){const o=t[i++];return[5,[un()],o];}let a=pr();while(is('%')){i++;a=[6,[a]];}return a;};
const ex=p=>{let a=un();while(t[i]&&LV(t[i])>=p){const o=t[i++];a=[7,[a,ex(LV(o)+1)],o];}return a;};
const y=ex(1);if(t[i])throw 0;return y;};
const EP=-2209161600000;
const cn=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
const mk=t=>{const cs=[],at=[];for(const l of t.split('\n'))if(l){const p=l.split('\t');const x={ref:p[0],c:p[0].charCodeAt()-64,r:+p[0].slice(1),cnt:p[1]};x.a=(x.f=x.cnt[0]=='=')?pf(x.cnt.slice(1)):null;x.v=x.f?undefined:cn(x.cnt);at[x.r*32+x.c]=x;cs.push(x);}
const fs=at.filter(x=>x&&x.f);
const cyc=f=>{const S=new Set(),Q=[f];const nm=n=>{const k=n[0];if(k==1){const g=at[n[2]*32+n[1]];if(g?.f)Q.push(g);}else if(k==2){for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])Q.push(g);}else if(k>3)for(const a of n[1])nm(a);};while(Q.length){const x=Q.pop();if(S.has(x)){if(x==f)return 1;continue;}S.add(x);nm(x.a);}return 0;};
const circ=new Set();for(const f of fs)if(cyc(f))circ.add(f);
const rs=v=>v===null?0:v;
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(circ.has(x))return G;if(x.v==undefined){try{x.v=rs(ev(x.a))}catch(e){x.v=e}}return x.v;};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?+v:((m)=>m?m[2]?+m[1]/100:+m[1]:TH(V))(NT.exec(v));
const tt=v=>typeof v=='number'?+v.toPrecision(15)+'':typeof v=='string'?v:v==null?'':isE(v)?v:v?'TRUE':'FALSE';
const tb=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!==0:({'TRUE':true,'FALSE':false}[v.toUpperCase()]??TH(V));
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{a=a??[0,'',false][rk(b)];b=b??[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return x!=y?x<y?-1:1:a<b?-1:+(a>b);};
const rc=n=>n[0]==2?n.slice(1):n[0]==1?[n[1],n[2],n[1],n[2]]:null;
const c2=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const nb=g=>{const o=[];for(const a of g){const q=rc(a);if(q){for(const v of c2(q)){if(isE(v))throw v;if(typeof v=='number')o.push(v);}}else o.push(tn(ev(a)));}return o;};
const ag=(g,f)=>f(nb(g));
const lk=(v,L,t)=>{let f=-1,k=-1;for(const x of L){k++;if(x==null||v==null||isE(x)||isE(v)||rk(x)!=rk(v))continue;const o=od(x,v);if(!t){if(!o)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
const wn=a=>Math.trunc(tn(ev(a)));
const F=(a,b,f)=>g=>g.length<a||g.length>b?V:f(g);
const fin=x=>isFinite(x)?x:U;
const sd=(g,l)=>{const t=tt(ev(g[0]));const n=g.length==2?wn(g[1]):1;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n);};
const pt=(g,k)=>{let n=wn(g[0]);if(n<61||n>2958465)return U;const d=new Date(EP+n*864e5);return d[['getUTCFullYear','getUTCMonth','getUTCDate'][k]]()+(k==1);};
const FN={
SUM:g=>ag(g,x=>fin(x.reduce((a,b)=>a+b,0))),
AVERAGE:g=>ag(g,x=>x.length?fin(x.reduce((a,b)=>a+b,0)/x.length):D),
MIN:g=>ag(g,x=>x.length?Math.min(...x):0),
MAX:g=>ag(g,x=>x.length?Math.max(...x):0),
COUNT:g=>{let n=0;for(const a of g){const q=rc(a);if(q){for(const v of c2(q))if(typeof v=='number')n++;}else{let v;try{v=ev(a)}catch{}if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&NT.test(v)))n++;}}return n;},
IF:F(2,3,g=>{const c=tb(ev(g[0]));return c?ev(g[1]):g.length==3?ev(g[2]):false;}),
VLOOKUP:F(3,4,g=>{const v=ev(g[0]);const q=rc(g[1]);if(!q)return V;const c=wn(g[2]);const a=g.length==4?tb(ev(g[3])):true;if(c<1)return V;if(c>q[2]-q[0]+1)return X;const k=lk(v,c2([q[0],q[1],q[0],q[3]]),a?1:0);if(k<0)return A;return cv(q[0]+c-1,q[1]+k);}),
INDEX:F(2,3,g=>{const q=rc(g[0]);if(!q)return V;let r=wn(g[1]),c=1;if(g.length==3)c=wn(g[2]);else if(q[1]==q[3]&&q[2]>q[0])[c,r]=[r,1];if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return X;return cv(q[0]+c-1,q[1]+r-1);}),
MATCH:F(2,3,g=>{const v=ev(g[0]);const q=rc(g[1]);if(!q)return V;const t=g.length==3?Math.sign(wn(g[2])):1;if(q[3]-q[1]&&q[2]-q[0])return A;const k=lk(v,c2(q),t);return k<0?A:k+1;}),
CONCAT:g=>{let s='';for(const a of g){const q=rc(a);let L;try{L=q?c2(q):[ev(a)]}catch(e){return e}for(const v of L){const t=tt(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:F(1,2,g=>sd(g,1)),RIGHT:F(1,2,g=>sd(g,0)),
LEN:F(1,1,g=>tt(ev(g[0])).length),
DATE:F(3,3,g=>{const p=g.map(wn);if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-EP)/864e5;return s<61||s>2958465?U:s;}),
YEAR:F(1,1,g=>pt(g,0)),MONTH:F(1,1,g=>pt(g,1)),DAY:F(1,1,g=>pt(g,2))};
const ev=n=>{const k=n[0];if(k==0)return n[1];if(k==1){const v=cv(n[1],n[2]);return isE(v)?TH(v):v;}if(k==2)throw V;if(k==3)throw N;if(k==5)return n[2]=='+'?ev(n[1][0]):-tn(ev(n[1][0]));if(k==6)return tn(ev(n[1][0]))/100;if(k==4){const f=FN[n[2]];if(!f)throw N;const v=f(n[1]);return isE(v)?TH(v):v;}return bn(n[2],ev(n[1][0]),ev(n[1][1]));};
const bn=(op,a,b)=>{if(op=='&')return tt(a)+tt(b);if('=<>'.includes(op[0])){const o=od(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const x=tn(a);const y=tn(b);return{'+':fin(x+y),'-':fin(x-y),'*':fin(x*y),'/':y==0?D:fin(x/y),'^':x==0&&y==0?U:x==0&&y<0?D:fin(Math.pow(x,y))}[op];};
cv.cs=cs;return cv;};
const fv=v=>isE(v)?v[0]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':v+'';
for(const id of fs.readdirSync(I)){const sh=mk(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',sh.cs.filter(x=>x.f).map(x=>x.ref+'\t'+fv(sh(x.c,x.r))+'\n').join(''));}
