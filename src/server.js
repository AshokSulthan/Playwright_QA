import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {newRelease, gate, updateCheck, decide} from './gate.js';
import {readEvidence} from './evidence.js';
const assets = new Map([['/', ['index.html','text/html; charset=utf-8']], ['/app.js',['app.js','text/javascript; charset=utf-8']], ['/style.css',['style.css','text/css; charset=utf-8']]]);
class RequestError extends Error { constructor(status, message) {super(message); this.status=status;} }
async function body(req) {
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') throw new RequestError(415,'JSON required');
  if (Number(req.headers['content-length']) > 8192) throw new RequestError(413,'Payload too large');
  const chunks=[]; let size=0;
  for await (const chunk of req) { size+=chunk.length; if(size>8192) throw new RequestError(413,'Payload too large'); chunks.push(chunk); }
  let value; try { value=JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { throw new RequestError(400,'Invalid JSON'); }
  if (!value || typeof value!=='object'||Array.isArray(value)) throw new RequestError(400,'JSON object required');
  return value;
}
const view=r=>({...r,gate:gate(r)});
export function createServer({evidenceFile}={}) {
  const releases=new Map();
  return http.createServer(async(req,res)=>{
    const send=(code,data,type='application/json; charset=utf-8')=>{if(res.destroyed)return;res.writeHead(code,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"});res.end(type.startsWith('application/json')?JSON.stringify(data):data);};
    try {
      const path=new URL(req.url,'http://localhost').pathname;
      const allowed=[`http://127.0.0.1:${req.socket.localPort}`,`http://localhost:${req.socket.localPort}`];
      if(!allowed.includes(`http://${req.headers.host}`))return send(403,{error:'Invalid local host'});
      if(req.method!=='GET' && req.headers.origin && !allowed.includes(req.headers.origin)) return send(403,{error:'Cross-origin request rejected'});
      if(req.method==='GET' && assets.has(path)){const [file,type]=assets.get(path);return send(200,await readFile(new URL('../public/'+file,import.meta.url)),type);}
      if(req.method==='GET' && path==='/api/health')return send(200,{status:'ok'});
      if(req.method==='GET' && path==='/api/evidence')return send(200,{evidence:await readEvidence(evidenceFile)});
      if(req.method==='POST' && path==='/api/releases'){
        const {name}=await body(req);if(typeof name!=='string'||!name.trim()||name.length>100)return send(400,{error:'Valid release name required'});
        if(releases.size>=500)return send(429,{error:'Local demo release limit reached; restart server'});
        const release=newRelease(randomUUID(),name.trim());releases.set(release.id,release);return send(201,view(release));
      }
      const match=path.match(/^\/api\/releases\/([a-f0-9-]+)(?:\/(checks|decision)(?:\/([a-z-]+))?)?$/);
      if(!match)return send(404,{error:'Not found'});
      const [,id,action,key]=match;const r=releases.get(id);if(!r)return send(404,{error:'Release not found'});
      if(req.method==='GET'&&!action)return send(200,view(r));
      if(req.method==='PATCH'&&action==='checks'&&key){const {status,revision}=await body(req);if(revision!==r.revision)return send(409,{error:'Stale release revision; refresh before retrying'});try{updateCheck(r,key,status);}catch(e){return send(400,{error:e.message});}return send(200,view(r));}
      if(req.method==='POST'&&action==='decision'&&!key){const {reviewer,decision,revision}=await body(req);if(revision!==r.revision)return send(409,{error:'Stale release revision; refresh before retrying'});try{decide(r,reviewer,decision);}catch(e){return send(409,{error:e.message});}return send(200,view(r));}
      return send(405,{error:'Method not allowed'});
    }catch(e){return send(e instanceof RequestError?e.status:500,{error:e instanceof RequestError?e.message:'Internal server error'});}
  });
}
if(process.argv[1]===fileURLToPath(import.meta.url))createServer().listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log('Quality lab listening on loopback'));
