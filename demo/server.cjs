// Serves this folder on this computer only: npm start, then http://localhost:8010
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..'),sources=require('../sources.cjs');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};
const server=http.createServer((q,r)=>{
  const name=decodeURIComponent(new URL(q.url,'http://x').pathname);
  // The motifs come in one piece, freshly read every time.
  if(name==='/src/motive.js'){
    let code;try{code=sources.bundle(true)}catch(e){console.error(e.message);code=`console.error(${JSON.stringify(e.message)});`}
    r.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8','X-Content-Type-Options':'nosniff'});return r.end(code);
  }
  const file=path.join(root,name.replace(/\/$/,'/index.html'));
  if(!file.startsWith(root+path.sep)||!types[path.extname(file)]||!fs.existsSync(file)){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':types[path.extname(file)]+'; charset=utf-8','X-Content-Type-Options':'nosniff'});r.end(fs.readFileSync(file));
});
module.exports=server;
if(require.main===module)server.listen(8010,'127.0.0.1',()=>console.log('http://localhost:8010'));
