const esbuild=require('esbuild')
const dev=process.argv.includes('test')
esbuild.buildSync({entryPoints:['src/'+(dev?'exposure':'game')+'.js'],charset:'utf8',bundle:true,format:'iife',minify:!dev,target:['chrome109','firefox116'],legalComments:'eof',outfile:'web/roam.js'})
