import fs from'node:fs';const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];let m,u,A,Z,p;
const E=c=>({e:c}),J=v=>v&&v.e,fin=x=>isFinite(x)?x:E('#NUM!');
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v==null?0:J(v)?v:typeof v=='boolean'?v?1:0:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:E('#VALUE!');
const Tx=v=>typeof v=='string'?v:v==null?'':J(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:J(v)?v:v==null?false:typeof v=='number'?v!==0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:E('#VALUE!');
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(v,w)=>v??(w==null?null:[0,'',false][R(w)]);
const K=(a,b)=>{a=C(a,b);b=C(b,a);const x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const H=v=>J(v)?v:Math.trunc(v),HN=a=>H(N(ev(a)));
function P(s){const T=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const z=[];let x,i=0;while(x=T.exec(s))z.push(x);
const BP=o=>'=<><=>='.includes(o)?1:o=='&'?2:'+-'.includes(o)?3:'*/'.includes(o)?4:o=='^'?5:0;
const prim=()=>{const t=z[i++];
if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p===q];}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(z[i]?.[5]!='(')return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['m',w];for(i++;z[i]?.[5]!=')';z[i]?.[5]==','&&i++)a.push(ex(0));i++;return['f',w,a];}
const e2=ex(0);i++;return e2;};
const un=()=>{const t=z[i];if(t&&'+-'.includes(t[5])){i++;return['n',t[5],un()];}let a=prim();while(z[i]?.[5]=='%'){i++;a=['p',a];}return a;};
const ex=q=>{let a=un();for(let o,b;(o=z[i]?.[5])&&(b=BP(o))>q;){i++;a=['b',o,a,ex(b)];}return a;};
return ex(0);}
const Q=n=>n[0]=='g'?n[1]:null;
const G=(c,r)=>{const x=A.get(r*32+c);if(!x||!x.f)return x?x.v:null;if(Z.has(x))return E('#CIRC!');return x.v??(x.v=ev(x.a)??0);};
const CO=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o;};
const U=a=>{const o=[];for(const t of a){const q=Q(t);const vs=q?CO(q):[N(ev(t))];for(const v of vs){if(J(v))return v;if(typeof v=='number')o.push(v);}}return o;};
const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||J(x)||R(x)!=R(v))continue;const o=K(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)f=k;else break;}return f;};
function SD(a,l){if(a.length<1||a.length>2)return E('#VALUE!');const t=Tx(ev(a[0]));if(J(t))return t;const n=a.length==2?HN(a[1]):1;if(J(n))return n;if(n<0)return E('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n);}
function PT(a,k){if(a.length!=1)return E('#VALUE!');let n=N(ev(a[0]));if(J(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const F={SUM:a=>{const x=U(a);return J(x)?x:fin(x.reduce((s,y)=>s+y,0));},AVERAGE:a=>{const x=U(a);return J(x)?x:x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):E('#DIV/0!');},MIN:a=>{const x=U(a);if(J(x))return x;let m=x.length?x[0]:0;for(const y of x)if(y<m)m=y;return m;},MAX:a=>{const x=U(a);if(J(x))return x;let m=x.length?x[0]:0;for(const y of x)if(y>m)m=y;return m;},COUNT:a=>{let n=0;for(const t of a){const q=Q(t);if(q){for(const v of CO(q))if(typeof v=='number')n++;}else{const v=ev(t);if(v!=null&&!J(v)){if(R(v)!=1)n++;else if(!J(N(v)))n++;}}}return n;},IF:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const c=B(ev(a[0]));if(J(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E('#VALUE!');const v=ev(a[0]);if(J(v))return v;if(v==null)return E('#N/A');const q=Q(a[1]);if(!q)return E('#VALUE!');const c=HN(a[2]);if(J(c))return c;const y=a.length==4?B(ev(a[3])):true;if(J(y))return y;if(c<1)return E('#VALUE!');if(c>q[2]-q[0]+1)return E('#REF!');const k=L(v,CO([q[0],q[1],q[0],q[3]]),y?1:0);if(k<0)return E('#N/A');return G(q[0]+c-1,q[1]+k);},
INDEX:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const q=Q(a[0]);if(!q)return E('#VALUE!');let r=HN(a[1]);if(J(r))return r;let c=1;if(a.length==3){c=HN(a[2]);if(J(c))return c;}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return E('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return G(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const v=ev(a[0]);if(J(v))return v;if(v==null)return E('#N/A');const q=Q(a[1]);if(!q)return E('#VALUE!');let t=1;if(a.length==3){t=HN(a[2]);if(J(t))return t;t=Math.sign(t);}if(q[1]!=q[3]&&q[0]!=q[2])return E('#N/A');const k=L(v,CO(q),t);return k<0?E('#N/A'):k+1;},
CONCAT:a=>{let s='';for(const t of a){const q=Q(t);for(const v of q?CO(q):[ev(t)]){const x=Tx(v);if(J(x))return x;s+=x;}}return s;},LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),LEN:a=>{if(a.length!=1)return E('#VALUE!');const t=Tx(ev(a[0]));return J(t)?t:t.length;},
DATE:a=>{if(a.length!=3)return E('#VALUE!');const y=[];for(const t of a){const x=HN(t);if(J(x))return x;y.push(x);}if(y[0]<1900||y[0]>9999)return E('#NUM!');const s=Date.UTC(y[0],y[1]-1,y[2])/864e5+25569;if(!(s>=61&&s<=2958465))return E('#NUM!');return s;},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2),};
function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='g')return n[2]?G(n[1][0],n[1][1]):E('#VALUE!');if(k=='m')return E('#NAME?');
if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=N(v);return J(x)?x:-x||0;}
if(k=='p'){const x=N(ev(n[1]));return J(x)?x:x/100;}
if(k=='f'){const f=F[n[1]];return f?f(n[2]):E('#NAME?');}
const o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&'){const s=Tx(a);if(J(s))return s;const t=Tx(b);return J(t)?t:s+t;}
if('=<><=>='.includes(o)){if(J(a))return a;if(J(b))return b;const r=K(a,b);return[r==0,r!=0,r<0,r>0,r<=0,r>=0][['=','<>','<','>','<=','>='].indexOf(o)];}
const x=N(a),y=N(b);if(J(x))return x;if(J(y))return y;
return o=='+'?fin(x+y):o=='-'?fin(x-y):o=='*'?fin(x*y):o=='/'?(y==0?E('#DIV/0!'):fin(x/y)):x==0?(y<=0?E(y==0?'#NUM!':'#DIV/0!'):0):isNaN(p=Math.pow(x,y))?E('#NUM!'):fin(p);
}
const W=(n,o)=>{
if(n[0]=='g'){const q=n[1];if(n[2]){const g=A.get(q[1]*32+q[0]);g&&g.f&&o.push(g);}else for(const g of A.values())g.f&&g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]&&o.push(g);}
else if(n[0]=='b'){W(n[2],o);W(n[3],o);}
else if(n[0]=='n')W(n[2],o);else if(n[0]=='p')W(n[1],o);else if(n[0]=='f')n[2].forEach(t=>W(t,o));};
function cy(x,s=[x],t=x){const o=[];W(x.a,o);for(const g of o)if(g===t||!s.includes(g)&&s.push(g)&&cy(g,s,t))return true;return false;}
function wb(text){A=new Map();for(const line of text.split('\n')){
if(!line)continue;
const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,ref};
if(s[0]=='='){x.a=P(s.slice(1));x.f=1;}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
A.set(r*32+c,x);}
Z=new Set();for(const x of A.values())if(x.f&&cy(x))Z.add(x);
return[...A.values()].filter(x=>x.f).map(x=>{const v=G(x.c,x.r);return x.ref+'\t'+(J(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v))+'\n';}).join('');}
for(const id of fs.readdirSync(I))fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
