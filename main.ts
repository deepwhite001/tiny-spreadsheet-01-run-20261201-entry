import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const ER={v:{e:'#VALUE!'},d:{e:'#DIV/0!'},n:{e:'#NUM!'},r:{e:'#REF!'},a:{e:'#N/A'},m:{e:'#NAME?'},c:{e:'#CIRC!'}},K=v=>v?.e;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m,D;
const N=v=>typeof v=='number'?v:v===null?0:K(v)?v:typeof v=='boolean'?v?1:0:(m=NR.exec(v))?m[2]?+m[1]/100:+m[1]:ER.v;
const T=v=>typeof v=='string'?v:v===null?'':K(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:K(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??ER.v;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;let c=rk(a),d=rk(b);if(c!==d)return c<d?-1:1;if(c===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const fn=v=>Number.isFinite(v)?v:ER.n;
const P=['=<> < ><= >=','&','+-','*/','^'];
function ps(s){let t=[],i=0,q;TR.lastIndex=0;while(TR.lastIndex<s.length&&(q=TR.exec(s)))t.push(q);D=[];
const op=v=>t[i]&&t[i][5]===v;
const pr=()=>{let w=t[i++];if(w[1])return[0,+w[1]];if(w[2])return[0,w[2].slice(1,-1).replaceAll('""','"')];
if(w[3]){let[a,b=a]=w[3].replaceAll('$','').split(':').map(v=>[v.charCodeAt(0)-64,+v.slice(1)]);if(b===a){D.push(a[1]*32+a[0]);return[1,a[0],a[1]]}let x=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];D.push(x);return[2,...x]}
if(w[4]){let v=w[4].toUpperCase();if(op('(')){let a=[];for(i++;!op(')');op(',')&&i++)a.push(e(0));i++;return[7,v,a]}return v==='TRUE'?[0,true]:v==='FALSE'?[0,false]:[3,v]}
let a=e(0);i++;return a};
function un(){if(op('-')||op('+'))return[4,t[i++][5],un()];let a=pr();while(op('%'))i++,a=[5,a];return a}
function e(p){let a=un();for(;;){let q=t[i]?P.findIndex(g=>g.includes(t[i][5])):-1;if(q<0||q+1<p)break;let o=t[i++][5];a=[6,o,a,e(q+2)]}return a}
return[e(0),D]}
function wb(t){const A=[],odr=[],Fs=[];
for(const l of t.split('\n')){if(!l)continue;let[r,s]=l.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),z={};
if(s[0]==='='){let q=ps(s.slice(1));z.a=q[0];z.d=q[1];odr.push(r);Fs.push(z)}else z.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;A[n*32+c]=z}
for(const f of Fs){let s=new Set();for(const d of f.d){if(typeof d=='number'){let g=A[d];if(g&&g.a)s.add(g)}else for(let r=d[1];r<=d[3];r++)for(let c=d[0];c<=d[2];c++){let g=A[r*32+c];if(g&&g.a)s.add(g)}}f.s=[...s]}
const ci=new Set();
for(const f of Fs){let sn=new Set([f]),st=[...f.s],h=false;while(st.length){let v=st.pop();if(v===f){h=true;break}if(sn.has(v))continue;sn.add(v);st.push(...v.s)}if(h)ci.add(f)}
const gv=(c,r)=>{let z=A[r*32+c];if(!z)return null;if(!z.a)return z.v;if(ci.has(z))return ER.c;if(z.v===undefined&&(z.v=ev(z.a))===null)z.v=0;return z.v};
const rc=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const cl=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gv(c,r));return o};
const nm=a=>{let o=[];for(const n of a){let q=rc(n);if(q){for(const v of cl(q)){if(K(v))return v;if(typeof v=='number')o.push(v)}}else{let v=N(ev(n));if(K(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let z=l[k];if(z===null||K(z)||rk(z)!==rk(v))continue;let o=od(z,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const Z=a=>{let v=N(ev(a));return K(v)?v:Math.trunc(v)};
const ct=(a,n,x)=>a.length<n||a.length>x?ER.v:0;
const rd=(a,f,z)=>{let x=nm(a);if(K(x))return x;for(const y of x)z=f(z,y);return[z,x.length]};
const F={__proto__:null,
SUM:a=>{let z=rd(a,(s,y)=>s+y,0);return K(z)?z:fn(z[0])},
AVERAGE:a=>{let z=rd(a,(s,y)=>s+y,0);return K(z)?z:z[1]?fn(z[0]/z[1]):ER.d},
MIN:a=>{let z=rd(a,(s,y)=>y<s?y:s,Infinity);return K(z)?z:z[1]?z[0]:0},
MAX:a=>{let z=rd(a,(s,y)=>y>s?y:s,-Infinity);return K(z)?z:z[1]?z[0]:0},
COUNT:a=>{let n=0;for(const z of a){let q=rc(z);if(q){for(const v of cl(q))if(typeof v=='number')n++}else{let v=ev(z);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!K(N(v))))n++}}return n},
IF:a=>{if(ct(a,2,3))return ER.v;let c=B(ev(a[0]));if(K(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(ct(a,3,4))return ER.v;let v=ev(a[0]);if(K(v))return v;if(v===null)return ER.a;let q=rc(a[1]);if(!q)return ER.v;let c=Z(a[2]);if(K(c))return c;let p=a.length===4?B(ev(a[3])):true;if(K(p))return p;if(c<1)return ER.v;if(c>q[3]-q[1]+1)return ER.r;let k=lk(v,cl([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return ER.a;return gv(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(ct(a,2,3))return ER.v;let q=rc(a[0]);if(!q)return ER.v;let r=Z(a[1]);if(K(r))return r;let c=1;if(a.length===3){c=Z(a[2]);if(K(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return ER.v;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return ER.r;return gv(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(ct(a,2,3))return ER.v;let v=ev(a[0]);if(K(v))return v;if(v===null)return ER.a;let q=rc(a[1]);if(!q)return ER.v;let t=1;if(a.length===3){t=Z(a[2]);if(K(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return ER.a;let k=lk(v,cl(q),t);return k<0?ER.a:k+1},
CONCAT:a=>{let s='';for(const z of a){let q=rc(z);for(const v of q?cl(q):[ev(z)]){let t=T(v);if(K(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ct(a,1,1))return ER.v;let t=T(ev(a[0]));return K(t)?t:t.length},
DATE:a=>{if(ct(a,3,3))return ER.v;let p=a.map(Z),e=p.find(K);if(e)return e;let y=p[0];if(y<1900||y>9999)return ER.n;let s=Date.UTC(y,p[1]-1,p[2])/864e5+25569;if(!(s>=61&&s<=2958465))return ER.n;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(ct(a,1,2))return ER.v;let t=T(ev(a[0]));if(K(t))return t;let n=a.length===2?Z(a[1]):1;if(K(n))return n;if(n<0)return ER.v;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(ct(a,1,1))return ER.v;let n=N(ev(a[0]));if(K(n))return n;n=Math.floor(n);if(n<61||n>2958465)return ER.n;let s=new Date((n-25569)*864e5).toISOString();return[+s.slice(0,4),+s.slice(5,7),+s.slice(8,10)][k]}
function ev(n){switch(n[0]){case 0:return n[1];case 1:return gv(n[1],n[2]);case 2:return ER.v;case 3:return ER.m;case 4:{let v=ev(n[2]);if(n[1]==='+')return v;let z=N(v);return K(z)?z:z===0?0:-z}case 5:{let z=N(ev(n[1]));return K(z)?z:z/100}case 7:{let f=F[n[1]];return f?f(n[2]):ER.m}case 6:return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(o,a,b){if(o==='&'){let s=T(a);if(K(s))return s;let t=T(b);return K(t)?t:s+t}if(!'+-*/^&'.includes(o)){if(K(a))return a;if(K(b))return b;let c=od(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}let x=N(a);if(K(x))return x;let y=N(b);if(K(y))return y;if(o==='/'){if(y===0)return ER.d}else if(o==='^'){if(x===0&&y===0)return ER.n;if(x===0&&y<0)return ER.d}let r=o==='+'?x+y:o==='-'?x-y:o==='*'?x*y:o==='/'?x/y:x**y;return r!==r?ER.n:fn(r)}
const fm=v=>K(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v===0?0:v);
return odr.map(r=>r+'\t'+fm(gv(r.charCodeAt(0)-64,+r.slice(1)))+'\n').join('')}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
