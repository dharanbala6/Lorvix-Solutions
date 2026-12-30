// Local verification of the production rewrites, never a public server.
import {spawn} from 'node:child_process'
import {existsSync, mkdirSync, writeFileSync} from 'node:fs'
import {resolve} from 'node:path'

const root = process.env.APACHE_ROOT || 'D:/xampp/apache'
const binary = resolve(root,'bin',process.platform==='win32'?'httpd.exe':'httpd')
const local = resolve('node_modules/.lorvix-apache')
const dist = resolve('dist')
if(!existsSync(binary)|| !existsSync(resolve(dist,'.htaccess'))) throw Error('Build dist and set APACHE_ROOT to the Apache installation directory.')
mkdirSync(local,{recursive:true})
const quote = path => JSON.stringify(path.replaceAll('\\','/'))
const modules=['authz_core','mime','dir','headers','filter','deflate','rewrite']
const conf=[
  'ServerRoot '+quote(root),
  'ServerName localhost',
  'Listen 127.0.0.1:4498',
  'PidFile '+quote(resolve(local,'preview.pid')),
  'ErrorLog '+quote(resolve(local,'preview.log')),
  ...modules.map(name=>'LoadModule '+name+'_module modules/mod_'+name+'.so'),
  'DocumentRoot '+quote(dist),
  'DirectoryIndex index.html',
  '<Directory '+quote(dist)+'>',
  '  AllowOverride All',
  '  Require all granted',
  '</Directory>',
].join('\n')
const file=resolve(local,'preview.conf')
writeFileSync(file,conf+'\n')
const server=spawn(binary,['-X','-f',file],{windowsHide:true,stdio:'inherit'})
server.on('exit',code=>{process.exitCode=code ?? 0})
for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>server.kill())
console.log('Local Apache preview requested at http://127.0.0.1:4498/')
