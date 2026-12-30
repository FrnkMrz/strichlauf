// Serves this folder on this computer only: npm start, then http://localhost:8010
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..');
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'};
const server=http.createServer((q,r)=>{
  const file=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname).replace(/\/$/,'/index.html'));
  if(!file.startsWith(root+path.sep)||!types[path.extname(file)]||!fs.existsSync(file)){r.writeHead(404);return r.end()}
  r.writeHead(200,{'Content-Type':types[path.extname(file)]+'; charset=utf-8','X-Content-Type-Options':'nosniff'});r.end(fs.readFileSync(file));
});
module.exports=server;
if(require.main===module)server.listen(8010,'127.0.0.1',()=>console.log('http://localhost:8010'));
