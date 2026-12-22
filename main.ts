// Byte golf: natural (numeric-aware) compare of column two, stable sort.
function c(a,b){let i=0,j=0;while(i<a.length&&j<b.length){let x=a.charCodeAt(i),y=b.charCodeAt(j);if(x>47&&x<58&&y>47&&y<58){let p=i,q=j;while(p<a.length&&a[p]>="0"&&a[p]<="9")p++;while(q<b.length&&b[q]>="0"&&b[q]<="9")q++;let m=a.slice(i,p).replace(/^0+/,""),n=b.slice(j,q).replace(/^0+/,"");if(m.length-n.length)return m.length-n.length;if(m<n)return-1;if(m>n)return 1;i=p;j=q}else{if(x-y)return x-y;i++;j++}}return i<a.length?1:j<b.length?-1:a<b?-1:a>b?1:0}
let s=require("fs").readFileSync(0,"utf8");
if(s){let r=s.split(/\r?\n/);if(!r.at(-1))r.pop();let k=r.map(x=>[x.split("\t")[1]??"",x]);k.sort((p,q)=>c(p[0],q[0]));process.stdout.write(k.map(x=>x[1]).join("\n")+"\n")}
