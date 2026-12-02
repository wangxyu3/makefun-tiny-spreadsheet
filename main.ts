import{mkdirSync as m1,readdirSync as m2,readFileSync as m3,writeFileSync as m4}from'fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const[DV,VL,RF,NM,NA,NU,CI]=E;
const X=v=>v&&typeof v=='object';
const A1=v=>{if(X(v))throw v;return v};
const A2=v=>{const m=n2(v);if(X(m))throw m;return m};
const NR=/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/;
const n2=v=>typeof v=='number'?v:typeof v=='boolean'?v?1:0:v===null?0:X(v)?v:(s=>NR.test(s)?s.endsWith('%')?+s.slice(0,-1)/100:+s:VL)(v.trim());
const t2=v=>typeof v=='string'?v:v===null?'':typeof v=='boolean'?v?'TRUE':'FALSE':X(v)?v:''+Number(v.toPrecision(15));
const b2=v=>typeof v=='boolean'?v:typeof v=='number'?v!==0:v===null?false:X(v)?v:(s=>s=='true'?true:s=='false'?false:VL)(v.toLowerCase());
const cc=c=>(c.charCodeAt(0)&31)-1;
const R=x=>typeof x=='number'?0:typeof x=='string'?1:2;
const cs=(a,b)=>{if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const cv=(a,b)=>{const z=[0,'',false];if(a===null)a=b===null?0:z[R(b)];if(b===null)b=z[R(a)];const r=R(a),q=R(b);return r!==q?r-q:cs(a,b)};
const K=s=>(s.match(/"(""|[^"])*"|\d+(?:\.\d*)?|[A-Za-z$][A-Za-z0-9_$]*|<>|<=|>=|[^\s]/g)||[]).map(t=>t[0]=='"'?['s',t.slice(1,-1).replace(/""/g,'"')]:/^\d/.test(t)?['n',+t]:/^[A-Za-z$]/.test(t)?['w',t]:['o',t]);
let L={},M2={},Y2={};
const $=x=>Array.isArray(x)?x[0]==x[2]&&x[1]==x[3]?V(x[0],x[1]):VL:x;
function P2(s){const T=K(s);let p=0;
const k=()=>T[p],o=v=>k()&&k()[0]=='o'&&k()[1]==v,e=v=>o(v)?++p:0;
const tc=()=>{try{return C()}catch(e){if(e&&e.e)return e;throw e}};
const AR=(q,l,r)=>{const a=A2($(l)),b=A2($(r));let s;if(q=='/'){if(b===0)return DV;s=a/b}else if(q=='^'){if(a===0&&b===0)return NU;if(a===0&&b<0)return DV;s=Math.pow(a,b);if(isNaN(s))return NU}else s={'+':a+b,'-':a-b,'*':a*b}[q];return isFinite(s)?s:NU};
const CMP=(q,l,r)=>{const c=cv(A1($(l)),A1($(r)));return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[q]};
const CAT=(q,l,r)=>A1(t2($(l)))+A1(t2($(r)));
const B=(f,a,op)=>{let n=f();while(k()&&k()[0]=='o'&&a.includes(k()[1])){const q=T[p++][1],r=f();n=op(q,n,r)}return n};
const C=()=>B(A,'=<><><=>=',CMP),A=()=>B(D,'&',CAT),D=()=>B(M,'+-',AR),M=()=>B(W,'*/',AR),W=()=>B(U,'^',AR);
function U(){if(e('-'))return -A2($(U()))||0;if(e('+'))return U();return G()}
function G(){let n=Y();while(e('%'))n=A2($(n))/100;return n}
function Y(){const t=T[p++];if(!t)throw 0;
if(t[0]=='n')return t[1];
if(t[0]=='s')return t[1];
if(t[0]=='o'&&t[1]=='('){const x=C();if(!e(')'))throw 0;return x}
if(t[0]=='w'){const w=t[1],u=w.toUpperCase();
if(u=='TRUE')return true;
if(u=='FALSE')return false;
const m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);
if(m){const a=cc(m[1]),b=+m[2];
if(e(':')){const z=T[p++],n=z&&z[0]=='w'?/^\$?([A-Za-z])\$?(\d+)$/.exec(z[1]):0;if(!n)throw 0;const c=cc(n[1]),d=+n[2];return[a,b,c,d]}
return[a,b,a,b]}
if(o('(')){p++;const a=[];if(!e(')')){for(;;){a.push(tc());if(e(','))continue;if(!e(')'))throw 0;break}}return Q(u,a)}
return NM}
throw 0}
try{const v=C();if(p!==T.length)throw 0;return Array.isArray(v)?$(v):v}catch(e){return e&&e.e?e:NM}}
function RS(s){const o=new Set();for(const m of s.matchAll(/\$?([A-Za-z])\$?(\d+)(?::\$?([A-Za-z])\$?(\d+))?/g)){let a=cc(m[1]),b=+m[2],c=a,d=b;if(m[3]){c=cc(m[3]);d=+m[4]}for(let r=b;r<=d;r++)for(let q=a;q<=c;q++){const k=q+','+r;if(L[k]?.[0]=='=')o.add(k)}}return o}
function H(t){L={};M2={};Y2={};const F=[];
for(let l of t.split('\n')){if(!l)continue;const p=l.split('\t'),r=p[0],c=p[1],a=cc(r[0]),b=+r.slice(1),k=a+','+b;L[k]=c;if(c[0]=='=')F.push([k,a,b,r])}
const E2={};
for(const[k]of F)E2[k]=RS(L[k]);
for(const[k]of F){const h=new Set(),z=[...E2[k]];while(z.length){const x=z.pop();if(x===k){Y2[k]=1;break}if(h.has(x))continue;h.add(x);z.push(...E2[x])}}
let o='';for(const[k,a,b,r]of F)o+=r+'\t'+fm(V(a,b))+'\n';return o}
function V(c,r){const k=c+','+r;if(k in M2)return M2[k];const s=L[k];if(s==null)return null;let v;if(s[0]=='='){if(Y2[k]){M2[k]=CI;return CI}v=P2(s.slice(1))}else v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M2[k]=v;return v}
function cl(n){const[a,b,c,d]=n,o=[];for(let r=b;r<=d;r++)for(let q=a;q<=c;q++)o.push(V(q,r));return o}
function lk(v,l,t){const y=R(v);let b=-1;for(let i=0;i<l.length;i++){const c=l[i];if(c===null||X(c))continue;if(R(c)!==y)continue;const k=cs(c,v);if(t===0){if(k===0)return i}else if(t===1){if(k>0)break;b=i}else{if(k<0)break;b=i}}return t===0?-1:b}
const needR=t=>{if(!Array.isArray(t))throw VL;return t};
function Q(n,a){try{switch(n){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{const v=[];for(const n of a){if(Array.isArray(n))for(const x of cl(n)){A1(x);if(typeof x=='number')v.push(x)}else v.push(A2(n))}
if(n=='MIN')return v.length?Math.min(...v):0;
if(n=='MAX')return v.length?Math.max(...v):0;
let s=0;for(const x of v)s+=x;if(!isFinite(s))return NU;if(n=='SUM')return s;if(!v.length)return DV;return s/v.length}
case 'COUNT':{let t=0;for(const g of a){if(Array.isArray(g)){for(const v of cl(g))if(typeof v=='number')t++}else if(g===+g||typeof g=='boolean')t++;else if(typeof g=='string'){if(!X(n2(g)))t++}}return t}
case 'IF':{const b=A1(b2($(a[0])));return b?$(a[1]):a.length==3?$(a[2]):false}
case 'VLOOKUP':{const v=A1($(a[0]));if(v===null)return NA;const[c0,r0,c1,r1]=needR(a[1]),w=c1-c0+1,col=A2($(a[2]))|0;let ap=true;if(a.length==4)ap=A1(b2($(a[3])));if(col<1)return VL;if(col>w)return RF;const f=[];for(let r=r0;r<=r1;r++)f.push(V(c0,r));const p=lk(v,f,ap?1:0);if(p<0)return NA;return V(c0+col-1,r0+p)}
case 'INDEX':{const[c0,r0,c1,r1]=needR(a[0]),w=c1-c0+1,h=r1-r0+1;let row=A2($(a[1]))|0,col=1;if(a.length==3)col=A2($(a[2]))|0;else if(h==1&&w>1){col=row;row=1}if(row<1||col<1)return VL;if(row>h||col>w)return RF;return V(c0+col-1,r0+row-1)}
case 'MATCH':{const v=A1($(a[0]));if(v===null)return NA;const[c0,r0,c1,r1]=needR(a[1]),w=c1-c0+1,h=r1-r0+1;let ty=1;if(a.length==3){const ti=A2($(a[2]))|0;ty=ti>0?1:ti<0?-1:0}if(h>1&&w>1)return NA;const p=lk(v,cl([c0,r0,c1,r1]),ty);return p<0?NA:p+1}
case 'CONCAT':{let o='';for(const g of a){if(Array.isArray(g)){for(const v of cl(g))o+=A1(t2(v))}else o+=A1(t2(g))}return o}
case 'LEFT':case 'RIGHT':{const s=A1(t2($(a[0])));let m=1;if(a.length==2)m=A2($(a[1]))|0;if(m<=0)return m?VL:'';return n=='LEFT'?s.slice(0,m):s.slice(-m)}
case 'LEN':{return A1(t2($(a[0]))).length}
case 'DATE':{const[y,mo,d]=a.map(g=>A2($(g))|0);if(y<1900||y>9999)return NU;const s=Date.UTC(y,mo-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))return NU;return s}
case 'YEAR':case 'MONTH':case 'DAY':{const s=Math.floor(A2($(a[0])));if(s<61||s>2958465)return NU;const d=new Date((s-25569)*864e5);return n=='YEAR'?d.getUTCFullYear():n=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
default:return NM}}catch(e){return e}}
const fm=v=>v===null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':v.e;
for(const id of m2(I).sort())m1(O+'/'+id,{recursive:true}),m4(O+'/'+id+'/values.txt',H(m3(I+'/'+id+'/workbook.txt')+''))
