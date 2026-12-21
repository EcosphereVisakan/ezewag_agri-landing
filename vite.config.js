import {DatabaseSync} from 'node:sqlite'
import prerender from './prerender.js'
function register(req,res){
  res.setHeader('Content-Type','application/json')
  function send(status,saved=false){
    res.writeHead(status)
    res.end(JSON.stringify({saved}))
  }
  if(req.method!=='POST'||req.headers['content-type']!=='application/json')return send(400)
  let body=''
  req.setEncoding('utf8')
  req.on('data',chunk=>{if(body.length<=4096)body+=chunk})
  req.on('end',()=>{
    if(body.length>4096)return send(413)
    let input
    try{input=JSON.parse(body)}catch{return send(400)}
    const {name,email}=input||{}
    if(typeof name!=='string'||!name.trim()||name.length>100||typeof email!=='string'||email.length>254||!/^\S+@\S+\.\S+$/.test(email))return send(422)
    let db
    try{
      db=new DatabaseSync('requests.sqlite')
      db.exec('CREATE TABLE IF NOT EXISTS requests(name TEXT,email TEXT PRIMARY KEY COLLATE NOCASE,created TEXT DEFAULT CURRENT_TIMESTAMP)')
      db.prepare('INSERT OR IGNORE INTO requests(name,email) VALUES(?,?)').run(name.trim(),email)
      send(200,true)
    }catch{send(500)}finally{db?.close()}
  })
}
function setup(server){server.middlewares.use('/api/register',register)}
export default {server:{fs:{deny:['*.sqlite*','**/*.sqlite*','.env','.env.*','*.{crt,pem}','**/.git/**']}},plugins:[{name:'reservations',configureServer:setup,configurePreviewServer:setup},prerender()]}
