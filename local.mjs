import {DatabaseSync} from 'node:sqlite'
import {createServer} from 'node:http'
import fs from 'node:fs'
import {randomBytes} from 'node:crypto'
import {execFile} from 'node:child_process'
import app from './server.mjs'
import {fileURLToPath} from "node:url"
process.chdir(fileURLToPath(new URL(".",import.meta.url)))
fs.mkdirSync('private',{recursive:true})
const file='private/admin-key.txt'
if(!fs.existsSync(file))fs.writeFileSync(file,randomBytes(32).toString('hex'),{mode:0o600})
const ADMIN_KEY=fs.readFileSync(file,'utf8').trim()
const db=new DatabaseSync('private/bookmehfil.sqlite')
if(!db.prepare("select 1 from sqlite_master where name='entries'").get())db.exec('BEGIN;'+fs.readFileSync('schema.sql','utf8')+'COMMIT;')
const DB={prepare(sql){const q=db.prepare(sql);return {bind(...args){return {run:()=>q.run(...args),first:()=>q.get(...args),all:()=>({results:q.all(...args)})}}}}}
const origin='http://127.0.0.1:8787'
createServer(async(req,res)=>{
 try{
 if(req.headers.host!=='127.0.0.1:8787'){res.writeHead(403);return res.end()}
 const path=new URL(req.url,origin).pathname
 if(path!='/api'){
 const f=path=='/'?'index.html':path.slice(1)
 if(!/^[a-z0-9]+\.(html|js|webp)$/.test(f)||!fs.existsSync('public/'+f)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({html:'text/html; charset=utf-8',js:'text/javascript',webp:'image/webp'})[f.split('.')[1]])
 return fs.createReadStream('public/'+f).pipe(res)
 }
 let body=''
 for await(const chunk of req){body+=chunk;if(body.length>50000){res.writeHead(413);return res.end()}}
 const out=await app.fetch(new Request(origin+'/api',{method:req.method,headers:req.headers,body:body||undefined}),{DB,ADMIN_KEY})
 res.writeHead(out.status,Object.fromEntries(out.headers));res.end(await out.text())
 }catch{res.writeHead(400);res.end('Bad request')}
}).listen(8787,'127.0.0.1',()=>{
 console.log('BookMehfil',origin,'\nAdmin key: private/admin-key.txt\nStop: Ctrl+C')
 if(process.platform==='win32')execFile('explorer.exe',[origin],()=>{})
})
