import {createServer} from 'node:http'
import {createGzip} from 'node:zlib'
import {readFile} from 'node:fs/promises'
import {createApi} from './api.js'

process.umask(0o077)
const api=createApi()
setInterval(()=>api.drain().catch(()=>console.error('Delivery queue unavailable')),1500)
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',woff2:'font/woff2',webp:'image/webp',png:'image/png',svg:'image/svg+xml',jpg:'image/jpeg',mp4:'video/mp4',vtt:'text/vtt'}
createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff')
 res.setHeader('X-Frame-Options','SAMEORIGIN')
 res.setHeader('Referrer-Policy','strict-origin-when-cross-origin')
 if(req.url.startsWith('/api/'))return api.handler(req,res)
 const path=req.url.split('?')[0]||'/'
 const file=path==='/'?'/index.html':path
 const mime=types[file.split('.').pop()]
 if(mime&&/^\/(?:[\w-]+\/)*[\w.-]+$/.test(file)&&!file.includes('..')){
  try{
   const body=await readFile('dist'+file)
   const compress=mime.startsWith('text/')&&/\bgzip\b/.test(req.headers['accept-encoding']||'')
   if(compress)res.setHeader('Content-Encoding','gzip')
   res.setHeader('Vary','Accept-Encoding')
   res.writeHead(200,{'Content-Type':mime,'Cache-Control':file.startsWith('/assets/')?'public,max-age=31536000,immutable':'no-cache'})
   if(compress){
    const stream=createGzip()
    stream.pipe(res)
    return stream.end(body)
   }
   return res.end(body)
  }catch{}
 }
 res.writeHead(404);res.end()
}).listen(Number(process.env.PORT||4180),process.env.HOST||'127.0.0.1')
