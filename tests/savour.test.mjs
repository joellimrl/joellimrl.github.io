import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
test('publish the standalone Savour app with scoped offline assets',()=>{
 execFileSync(process.execPath,['scripts/build-site.mjs'])
 const manifest=JSON.parse(readFileSync('dist/savour/manifest.webmanifest','utf8'))
 assert.equal(manifest.scope,'./')
 for (const file of ['sw.js','index.html','food/pesto.webp',...manifest.icons.map(i=>i.src)]) assert.ok(existsSync('dist/savour/'+file))
 assert.equal(existsSync('dist/savour/src'),false)
})
