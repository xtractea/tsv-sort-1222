import{readFileSync as R}from'node:fs'
const lines=R(0,'utf8').split('\n')
if(lines.at(-1)==='')lines.pop()
const keyOf=r=>r.includes('\t')?r.split('\t')[1].replace(/\r$/,''):null
const chunks=s=>s.match(/\d+|\D+/g)??[]
const compare=(a,b)=>{const x=chunks(a),y=chunks(b);for(let i=0;i<Math.min(x.length,y.length);i++){const p=x[i],q=y[i];if(p===q)continue;if(/^\d/.test(p)&&/^\d/.test(q)){const u=p.replace(/^0+/,'')||'0',v=q.replace(/^0+/,'')||'0';if(u.length!==v.length)return u.length-v.length;if(u!==v)return u<v?-1:1;continue}return p<q?-1:1}return x.length-y.length}
const d=lines.map((r,i)=>[r.replace(/\r$/,''),i,keyOf(r)])
d.sort((a,b)=>a[2]===null||b[2]===null?(a[2]===null?0:1)-(b[2]===null?0:1)||a[1]-b[1]:compare(a[2],b[2])||a[1]-b[1])
if(d.length)process.stdout.write(d.map(x=>x[0]).join('\n')+'\n')
