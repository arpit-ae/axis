import worker from './portal.mjs';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const db=new DatabaseSync(':memory:');
db.exec(readFileSync('schema.sql','utf8')+'CREATE TABLE Leads(id INTEGER PRIMARY KEY,reference TEXT,service TEXT,name TEXT,email TEXT,phone TEXT,message TEXT,created_at TEXT,request_id TEXT);');
const env={DOC_KEY:btoa('a'.repeat(32)),DB:{prepare(q){let args=[],stmt=db.prepare(q);return {bind(...a){args=a;return this},async run(){return {meta:stmt.run(...args)}},async first(){return stmt.get(...args)},async all(){return {results:stmt.all(...args)}}}},batch:async a=>Promise.all(a.map(v=>v.run()))}};
const get=(p,id='',body)=>worker.fetch(new Request('https://goaxis.in'+p,{headers:{cookie:'__Host-gxid='+id,origin:'https://goaxis.in',...(body?{'content-length':String(body.length)}:{})},method:body?'POST':'GET',body}),env,{waitUntil(){}});
const urls=[...(await (await get('/sitemap.xml')).text()).matchAll(/<loc>https:\/\/goaxis.in([^<]*)<\/loc>/g)].map(m=>m[1]);
for(const p of [...urls.slice(0,-7),'/account','/hi/account']){
 const r=await get(p);assert.equal(r.status,200);const html=await r.text();assert.ok(html.includes('rel="canonical" href="https://goaxis.in'+p+'"'),p);new Function(html.match(/<script nonce="[^"]+">([\s\S]+?)<\/script>/)[1]);for(const a of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+a[1]+'"'),p+a[1])
}
assert.equal((await get('/pay-now?package=udyam')).status,301);
assert.equal((await get('/api/cashfree/create-order','',JSON.stringify({package_ids:['udyam']}))).status,400);
assert.equal((await get('/gx-api/dashboard')).status,401);
import {createHash} from 'node:crypto';
for(const id of ['a','b','owner'])db.prepare('INSERT INTO gx_sessions VALUES(?,?,?,?)').run(createHash('sha256').update(id).digest('hex'),id,id==='owner'?'goaxis.in@gmail.com':id+'@example.com',9999999999);
db.exec("INSERT INTO Leads(reference,service) VALUES('A','GST'); INSERT INTO gx_cases(ref,subject) VALUES('A','a')");
assert.equal((await (await get('/gx-api/dashboard','b')).json()).rows.length,0);
assert.equal((await (await get('/gx-api/dashboard','owner')).json()).rows.length,1);
assert.equal((await (await get('/gx-api/dashboard?filter=nonexistent','owner')).json()).rows.length,0);
assert.equal((await (await get('/gx-api/dashboard?filter=GST','owner')).json()).rows.length,1);
assert.equal((await get('/gx-api/login','',JSON.stringify({credential:'not-a-token'}))).status,503);
const file='/gx-api/file?ref=A';
assert.equal((await get(file,'b','%PDF-test')).status,404);
assert.equal((await get(file,'a','invalid')).status,400);
assert.equal((await get(file,'a','%PDF-test')).status,200);
const f=db.prepare('select id,body from gx_files').get();assert.notEqual(Buffer.from(f.body).toString(),'%PDF-test');
assert.equal((await get(file+'&id='+f.id,'b')).status,404);
assert.equal(await (await get(file+'&id='+f.id,'owner')).text(),'%PDF-test');
const status='/gx-api/status?ref=A',b=JSON.stringify({stage:'Reviewing',note:'ok'});
assert.equal((await get(status,'a',b)).status,404);assert.equal((await get(status,'owner',b)).status,200);
assert.equal((await (await get('/gx-api/details?ref=A','a')).json()).history[0].stage,'Reviewing');
console.log('PASS: 114 pages, canonicals, fragments, scripts, Udyam, auth, roles, file isolation, history');
assert.equal(urls.length,119);
assert.equal(new Set(urls).size,119);
const websitePaths=urls.filter(x=>/^\/(hi\/)?websites\//.test(x));
assert.equal(websitePaths.length,76);
const titles=new Set();
for(const p of websitePaths){
 const html=await (await get(p)).text();
 titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
 assert.ok(html.includes('value="web-'+p.split('/').at(-1)+'"'));
 assert.equal(JSON.parse(html.match(/application\/ld\+json">(.*?)<\/script>/)[1])['@type'],'Service');
 assert.ok(html.includes('tel:+919934946176'));
}
assert.equal(titles.size,76);
for(const p of ['/','/hi','/websites','/hi/websites']){
 let html=await (await get(p)).text();
 assert.equal((html.match(/class="tile"/g)||[]).length,38);
 assert.equal(html.includes('Video streaming'),false);
 assert.equal(html.includes('Social networking'),false);
}
for(const [q,id] of [['kirana','grocery-delivery'],['tuition','coaching-institute'],['lms','online-learning-lms'],['real time chat','live-chat-and-messaging'],['shaadi card','wedding-invitation']]){
 const results=await (await get('/website-search?q='+encodeURIComponent(q))).json();
 assert.ok(results.includes(id),q)
}
console.log('PASS: 38 tiles, 76 localized pages and service schemas, unique titles, 119 sitemap URLs, search filters');
