import {createServer} from 'vite'

// Writes the rendered page into index.html at build time, so crawlers, AI tools
// and link previews that don't run JavaScript can read it.
export default function prerender(){
  return {name:'prerender',apply:'build',async transformIndexHtml(html){
    const server=await createServer({
      configFile:false,appType:'custom',logLevel:'error',
      server:{middlewareMode:true,hmr:false,ws:false},
      optimizeDeps:{noDiscovery:true,include:[]},
      ssr:{noExternal:[/^@fontsource/]}
    })
    try{
      const {createElement}=await import('react')
      const {renderToStaticMarkup}=await import('react-dom/server')
      const {App}=await server.ssrLoadModule('/src/main.jsx')
      const slot='<div id="root"></div>'
      if(!html.includes(slot))throw Error('Prerender: root element not found')
      const page=renderToStaticMarkup(createElement(App))
      return html.replace(slot,()=>'<div id="root">'+page+'</div>')
    }finally{await server.close()}
  }}
}
