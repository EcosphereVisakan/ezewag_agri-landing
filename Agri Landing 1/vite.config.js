import prerender from './prerender.js'
import {createApi} from './api.js'
function setup(server){
 const api=createApi({DB_PATH:'preview.sqlite'})
 server.middlewares.use((req,res,next)=>req.url.startsWith('/api/')?api.handler(req,res):next())
 server.httpServer?.once('close',()=>api.db.close())
}
export default {server:{fs:{deny:['*.sqlite*','**/*.sqlite*','.env','.env.*','*.{crt,pem}','**/.git/**']}},plugins:[{name:'reservations',configureServer:setup,configurePreviewServer:setup},prerender()]}
