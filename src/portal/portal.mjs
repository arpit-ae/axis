const site='https://goaxis.in', official='https://udyamregistration.gov.in/';
const services={
'gst':['GST registration',499,'Get help preparing a GST registration application. Bring your business address, constitution and signatory details.','GST application ke liye business ka address, firm ka type aur signatory ki details taiyaar rakhein.'],
'fssai':['FSSAI registration',200,'Plan your food business application. Share your activity, premises and turnover range to check the service scope.','Food business ka kaam, premises aur turnover range batayein taaki service ka scope check ho sake.'],
'iec':['Import Export Code (IEC)',700,'Prepare for cross-border trade. Confirm the business name, bank details and address before applying.','Import-export ke liye pehle business name, bank details aur address verify karein.'],
'website-five-page':['5-page business website',1000,'Plan five pages covering your company, services and enquiries. Bring your logo, photos and preferred domain.','Apna logo, photos aur domain choice dein. Company, services aur enquiries ke liye paanch pages plan karein.'],
'website-ten-page':['Website & billing suite',2000,'Combine a business website with purchase and sales invoices, delivery challans and starter admin controls. Confirm hosting and renewal terms first.','Website ke saath purchase aur sales invoice, delivery challan aur basic admin controls paayein. Hosting aur renewal pehle confirm karein.'],
'invoice-basic':['Invoice template',500,'Get a reusable invoice layout with your business name, item columns and payment terms.','Apne business name, items aur payment terms ke saath reusable invoice format banwayein.'],
'invoice-purchase-sale':['Purchase & sales invoices',800,'Keep purchases separate from sales with matched templates. Share a blank sample of each format.','Purchase aur sale ke liye alag templates banwayein. Dono ke khaali samples share karein.'],
'invoice-challan':['Invoices & delivery challans',1000,'Pair your purchase and sales formats with a goods dispatch record. Confirm consignee and transport fields.','Purchase aur sales invoices ke saath dispatch record banwayein. Consignee aur transport fields confirm karein.'],
'apeda':['APEDA guidance',null,'Discuss export product categories and the documentation needed for your specific business.','Export product ki category aur apne business ke documents par guidance lein.'],
'documents':['Business documentation',null,'Request a tailored quotation, proforma invoice or business document. Specify format and intended use.','Quotation, proforma invoice ya business document ke liye format aur use batayein.'],
'gst-returns':['GST returns & NIL returns',null,'Tell us the filing period and whether there were transactions. We will confirm the scope before any filing.','Filing period aur transactions ki jaankari dein. Filing se pehle scope confirm karenge.'],
'other':['Custom business support',null,'Describe your business goal, expected deliverables and deadline for a written estimate.','Apna goal, kaam aur deadline batayein aur written estimate maangein.'],
'udyam':['Udyam / MSME',0,'Registration is free on the Government of India portal. GOAXIS does not register MSMEs or collect a fee for Udyam.','Udyam registration sarkari portal par free hai. GOAXIS Udyam registration nahi karta aur koi fee nahi leta.']
};
const keys=Object.keys(services), money=n=>'₹'+n.toLocaleString('en-IN'), esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const pages=['/','/services','/tools','/quote',...keys.map(k=>'/services/'+k)];
const statuses=['Received','Reviewing','Documents needed','In progress','Completed','Closed'];
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const fail=(error,status=400)=>json({error},status);
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),v=>v.toString(16).padStart(2,'0')).join('');
const raw=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function identity(token,aud,nonce){
 const [h,p,s,...rest]=token.split('.');
 const parse=v=>JSON.parse(new TextDecoder().decode(raw(v)));
 const head=parse(h), user=parse(p);
 if(rest.length||!nonce||user.nonce!==nonce||head.alg!=='RS256'||!aud||user.aud!==aud||!['accounts.google.com','https://accounts.google.com'].includes(user.iss)||!(user.exp>Date.now()/1000)||!user.sub||!user.email||user.email_verified!==true)throw Error();
 const jwks=await (await fetch('https://www.googleapis.com/oauth2/v3/certs',{cf:{cacheTtl:600,cacheEverything:true}})).json();
 const key=await crypto.subtle.importKey('jwk',jwks.keys.find(k=>k.kid===head.kid),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
 if(!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,raw(s),new TextEncoder().encode(h+'.'+p)))throw Error();
 return user;
}
const cookie=(name,v,time)=>'__Host-gx'+name+'='+v+'; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age='+time;
async function portal(req,env,url){
 const endpoint=url.pathname.slice('/gx-api/'.length),post=req.method==='POST';
 if(!['GET','POST'].includes(req.method)||post&&req.headers.get('origin')!==site)return fail('Invalid origin or method',403);
 const sql=(q,...a)=>env.DB.prepare(q).bind(...a),all=async(q,...a)=>(await sql(q,...a).all()).results;
 const read=name=>req.headers.get('cookie')?.split('; ').find(v=>v.startsWith('__Host-gx'+name+'='))?.split('=')[1];
 const token=await digest(read('id')||''),now=Math.floor(Date.now()/1000);
 if(post&&endpoint==='login'){
  if(!env.GOOGLE_CLIENT_ID)return fail('Google sign-in setup pending',503);
  let u;try{u=await identity((await req.json()).credential,env.GOOGLE_CLIENT_ID,read('nonce'))}catch{return fail('Please retry Google sign-in',401)}
  const sid=crypto.randomUUID()+crypto.randomUUID();
  await env.DB.batch([sql('DELETE FROM gx_sessions WHERE expires<=? OR token=?',now,token),sql('INSERT INTO gx_sessions VALUES(?,?,?,?)',await digest(sid),u.sub,u.email.toLowerCase(),now+28800)]);
  const r=json({ok:true});r.headers.append('Set-Cookie',cookie('id',sid,28800));r.headers.append('Set-Cookie',cookie('nonce','',0));return r;
 }
 const user=await sql('SELECT * FROM gx_sessions WHERE token=? AND expires>?',token,now).first();
 if(!user)return fail('Sign in first',401);
 const owner=user.email==='goaxis.in@gmail.com';
 if(post&&endpoint==='logout'){await sql('DELETE FROM gx_sessions WHERE token=?',token).run();const r=json({ok:true});r.headers.set('Set-Cookie',cookie('id','',0));return r}
 if(endpoint==='dashboard'&&!post){
  const page=Math.max(0,Math.min(100000,parseInt(url.searchParams.get('page'))||0));
  const filter=owner?(url.searchParams.get('filter')||'').trim().slice(0,100):'';
  const rows=await all("SELECT l.reference,l.service,l.created_at,coalesce(c.stage,'Received') stage,c.note"+(owner?',l.name,l.phone,l.email,l.message':'')+" FROM Leads l LEFT JOIN gx_cases c ON c.ref=l.reference "+(owner?(filter?"WHERE instr(lower(l.reference||' '||coalesce(l.email,'')||' '||coalesce(l.name,'')||' '||coalesce(l.phone,'')||' '||l.service||' '||coalesce(c.stage,'Received')),lower(?))>0 ":''):'WHERE c.subject=? ')+"ORDER BY l.id DESC LIMIT 30 OFFSET ?",...owner?(filter?[filter,page*30]:[page*30]):[user.subject,page*30]);
  return json({owner,email:user.email,rows,stats:owner?await all("SELECT path,sum(hits) views FROM gx_views WHERE day>=date('now','-29 days') GROUP BY path ORDER BY views DESC"):[],counts:owner?await all("SELECT coalesce(c.stage,'Received') stage,count(*) total FROM Leads l LEFT JOIN gx_cases c ON c.ref=l.reference GROUP BY 1"):[]});
 }
 if(post&&endpoint==='apply'){
  const b=await req.json();if(!keys.includes(b.service)||b.service==='udyam'||!b.consent)return fail('Choose a valid service');
  const id=crypto.randomUUID();
  const response=await fetch(site+'/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json',Origin:site},body:JSON.stringify({name:b.name,phone:b.phone,message:b.message,consent:b.consent,email:user.email,service:services[b.service][0],request_id:id})});
  const result=await response.json();if(!response.ok||!result.reference)return fail(result.error||'Enquiry failed');
  await sql('INSERT INTO gx_cases(ref,subject) SELECT reference,? FROM Leads WHERE request_id=? AND reference=?',user.subject,id,result.reference).run();
  return json({reference:result.reference});
 }
 const ref=url.searchParams.get('ref')||'';
 if(!await sql('SELECT l.id FROM Leads l LEFT JOIN gx_cases c ON l.reference=c.ref WHERE l.reference=? AND (?=1 OR c.subject=?)',ref,Number(owner),user.subject).first())return fail('Unavailable',404);
 if(endpoint==='details'&&!post)return json({files:await all('SELECT id,stamp FROM gx_files WHERE ref=?',ref),history:await all('SELECT stage,note,stamp FROM gx_history WHERE ref=? ORDER BY id DESC',ref)});
 if(endpoint==='status'&&post&&owner){
  const {stage,note}=await req.json();if(!statuses.includes(stage)||typeof note!=='string'||note.length>600)return fail('Invalid update');
  await env.DB.batch([sql('INSERT INTO gx_cases(ref,stage,note) VALUES(?,?,?) ON CONFLICT(ref) DO UPDATE SET stage=excluded.stage,note=excluded.note,changed=CURRENT_TIMESTAMP',ref,stage,note),sql('INSERT INTO gx_history(ref,stage,note) VALUES(?,?,?)',ref,stage,note)]);return json({ok:true});
 }
 const id=url.searchParams.get('id');
 if(endpoint==='delete'&&post){await sql('DELETE FROM gx_files WHERE id=? AND ref=?',id,ref).run();return json({ok:true})}
 if(endpoint!=='file'||!env.DOC_KEY)return fail('Unavailable',404);
 const key=await crypto.subtle.importKey('raw',raw(env.DOC_KEY),'AES-GCM',false,['encrypt','decrypt']);
 const alg=(iv,i)=>({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(ref+':'+i)});
 if(post){
  if(!(Number(req.headers.get('content-length'))<=1000000)||!req.headers.has('content-length'))return fail('Limit 1 MB');
  const data=new Uint8Array(await req.arrayBuffer());if(data.length>1000000||new TextDecoder().decode(data.slice(0,5))!=='%PDF-')return fail('PDF only, maximum 1 MB');
  const iv=crypto.getRandomValues(new Uint8Array(12)),fid=crypto.randomUUID(),buf=new Uint8Array(data.length+28);buf.set(iv);buf.set(new Uint8Array(await crypto.subtle.encrypt(alg(iv,fid),key,data)),12);
  const x=await sql('INSERT INTO gx_files(id,ref,body) SELECT ?,?,? WHERE (SELECT count(*) FROM gx_files WHERE ref=?)<5',fid,ref,buf.buffer,ref).run();return x.meta.changes?json({ok:true}):fail('Maximum 5 files');
 }
 const f=await sql('SELECT body FROM gx_files WHERE ref=? AND id=?',ref,id).first();if(!f)return fail('Missing file',404);
 const buf=new Uint8Array(f.body);return new Response(await crypto.subtle.decrypt(alg(buf.slice(0,12),id),key,buf.slice(12)),{headers:{'Content-Type':'application/octet-stream','Content-Disposition':'attachment; filename="document.pdf"','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"sandbox; default-src 'none'"}});
}

const css=`.skip{position:absolute;left:-9999px}.skip:focus{left:0;background:white;padding:8px}*{box-sizing:border-box}body{margin:0;background:#f6f7f2;color:#102e36;font:17px/1.55 system-ui,sans-serif}main,nav,footer{width:min(1160px,91%);margin:auto}header,footer,section{border-bottom:1px solid #d6dfdb}nav,.row{display:flex;align-items:center;gap:clamp(10px,2vw,34px);flex-wrap:wrap;padding:18px 0}nav{font-size:15px}.logo{font-size:25px;letter-spacing:-1px;margin-right:auto;font-weight:900}a{color:#09655b;font-weight:650;text-underline-offset:5px}nav a,.card,.btn{text-decoration:none}a:hover{text-decoration:underline}section,footer{padding:clamp(32px,5vw,78px) 0}.hero{display:grid;grid-template-columns:1.5fr 1fr;align-items:center;gap:5vw}h1,h2,h3{line-height:1.08;letter-spacing:-.045em;margin:.55em 0}h1{font-size:clamp(38px,5.6vw,82px)}h2{font-size:clamp(30px,4vw,56px)}h3{font-size:24px}em,span,small{color:#10786c}small{font-weight:750;letter-spacing:.09em}p{max-width:62ch;color:#455e65}aside{border-radius:30px;padding:clamp(26px,4vw,62px);background:repeating-radial-gradient(circle at 110% -10%,transparent 0 24px,#ffffff14 25px 26px),#0c383c;color:white}aside p,aside a{color:white}aside small,aside strong{color:#c5f497}strong{display:block;font-size:38px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:16px;margin:24px 0}.card,form,#calc,#bill,#estimate,article{display:block;background:white;padding:clamp(18px,3vw,36px);border:1px solid #dce4df;border-radius:20px;margin:14px 0;overflow-wrap:anywhere}.card p{font-weight:400;font-size:16px}.card{margin:0;transition:transform .2s}.card:hover{transform:translateY(-4px);border-color:#15826e;text-decoration:none}.btn,button{display:inline-block;padding:14px 20px;margin:10px 12px 10px 0;border-radius:12px;border:none;font:inherit;font-weight:700;cursor:pointer;color:white;background:#09655b}button:disabled{opacity:.55}input,textarea,select{font:inherit;max-width:100%;padding:10px;border:1px solid #afc5be;border-radius:8px;background:white;color:inherit}input:not([type=checkbox]),textarea,select{display:block;width:100%}label,output{display:block;margin:14px 0}output{font-weight:bold}form,#calc,#bill,#estimate{max-width:800px}.row b{margin-left:auto}.item{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:6px}[hidden]{display:none!important}@media(max-width:720px){.hero{grid-template-columns:1fr}.logo{width:100%}nav{font-size:14px}.item{grid-template-columns:1fr 1fr}}@media(prefers-reduced-motion:reduce){.card:hover{transform:none}}@media print{header,footer,button,#contact,#calc,main>h1,#estimate a,.row:has(input:not(:checked)){display:none!important}body{background:white}input,textarea{border:0;padding:0}#bill,#estimate{border:0}}`;

function client(hi,stages){
 const $=s=>document.querySelector(s),t=(a,b)=>hi?b:a,fmt=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2}),val=s=>Math.max(0,Number($(s).value)||0);
 const api=async (p,b)=>{const r=await fetch('/gx-api/'+p,b?{method:'POST',body:b instanceof File?b:JSON.stringify(b)}:{});const d=await r.json();if(!r.ok)throw Error(d.error);return d};
 const lead=$('#lead');let signed=false;
 if(lead)lead.onsubmit=async e=>{
 e.preventDefault();const b=new FormData(lead),data={...Object.fromEntries(b),consent:b.has('consent')},out=lead.querySelector('output'),btn=lead.querySelector('button');btn.disabled=true;
 try{const r=signed?await api('apply',data):await (await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,service:lead.elements.service.selectedOptions[0].textContent})})).json();
 if(!r.reference)throw Error(r.error||'Please retry');out.textContent=t('Received · ','Request mili · ')+r.reference;lead.reset();if(signed)await dashboard(0)
 }catch(e){out.textContent=e.message}finally{btn.disabled=false}};
 if($('#print'))$('#print').onclick=()=>window.print();
 if($('#estimate'))$('#estimate').onchange=e=>{
 const boxes=[...document.querySelectorAll('[data-price]')],x=e.target;
 for(const b of boxes)if(b!==x&&x.checked&&((/^(invoice|website)/.test(x.value)&&x.value.split('-')[0]===b.value.split('-')[0])||([x.value,b.value].includes('website-ten-page')&&[x.value,b.value].some(v=>v.startsWith('invoice')))))b.checked=false;
 const list=boxes.filter(b=>b.checked),total=list.reduce((sum,b)=>sum+Number(b.dataset.price),0);
 $('#estimate output').textContent=fmt(total);lead.elements.message.value=list.map(b=>b.value).join(', ')+' · '+fmt(total);lead.elements.service.value=list.length===1?list[0].value:'other'};
 if($('#calc')){
 const calc=()=>{const a=val('#base'),tax=a*val('#tax')/100,r=val('#rate')/1200,n=Math.max(1,Math.floor(val('#months'))),profit=a-val('#cost');
 $('#calc output').textContent='GST '+fmt(tax)+' · Total '+fmt(a+tax)+' · Profit '+fmt(profit)+' · Margin '+(a?(100*profit/a).toFixed(2)+'%':'—')+' · EMI ≈ '+fmt(r?a*r/(1-(1+r)**(-n)):a/n)};
 $('#calc').oninput=calc;calc();
 const sum=()=>{let base=0,tax=0;for(const item of document.querySelectorAll('.item')){const [,q,p,g]=item.querySelectorAll('input'),v=Math.max(0,+q.value)*Math.max(0,+p.value);base+=v;tax+=v*Math.max(0,+g.value)/100}$('#bill output').textContent='Subtotal '+fmt(base)+' · GST '+fmt(tax)+' · Total '+fmt(base+tax)};
 $('#bill').oninput=sum;$('#add').onclick=()=>{const el=document.createElement('div');el.className='item';el.innerHTML='<label>Item<input></label><label>Qty<input type="number" min="0" value="1"></label><label>Price<input type="number" min="0" step=".01"></label><label>GST %<input type="number" min="0" value="0"></label><button>Remove</button>';el.querySelector('button').onclick=()=>{el.remove();sum()};$('#items').append(el);sum()};$('#add').click();
 }
 const el=(parent,tag,text='')=>{const a=document.createElement(tag);a.textContent=text;parent.append(a);return a};
 const act=(p,label,fn)=>{const a=el(p,'button',label);a.onclick=async()=>{a.disabled=true;try{await fn()}catch(e){alert(e.message)}finally{a.disabled=false}}};
 let filter='';async function dashboard(page){
 const data=await api('dashboard?page='+page+'&filter='+encodeURIComponent(filter)),panel=$('#panel');signed=true;panel.replaceChildren();$('#signed').hidden=false;lead.elements.email.defaultValue=data.email;lead.elements.email.readOnly=true;
 el(panel,'h3',(data.owner?'Owner · ':'')+data.email);act(panel,t('Sign out','Logout'),async()=>{await api('logout',{});location.reload()});
 if(data.owner){el(panel,'p',data.counts.map(x=>x.stage+' '+x.total).join(' · '));const stats=el(panel,'details');el(stats,'summary','Page requests · 30 days');data.stats.forEach(x=>el(stats,'p',x.path+' · '+x.views));const search=el(panel,'input');search.placeholder='Search all leads by reference, name, email, phone, service or stage';search.value=filter;act(panel,'Search',()=>{filter=search.value;return dashboard(0)});act(panel,'Clear',()=>{filter='';return dashboard(0)})}
 if(!data.rows.length)el(panel,'p',t('No applications on this page.','Is page par koi application nahi hai.'));
 for(const row of data.rows){
 const a=el(panel,'article'),q='?ref='+encodeURIComponent(row.reference);
 el(a,'small',row.reference+' · '+row.created_at);el(a,'h3',row.service);el(a,'p',row.stage+' · '+(row.note||''));
 if(data.owner){el(a,'p',[row.name,row.email,row.phone,row.message].join(' · '));const sel=el(a,'select');stages.forEach(s=>sel.add(new Option(s,s)));sel.value=row.stage;const note=el(a,'textarea');note.placeholder='Customer-visible update';note.maxLength=600;act(a,'Save status',async()=>{await api('status'+q,{stage:sel.value,note:note.value});await dashboard(page)})}
 const box=document.createElement('div');async function show(){const d=await api('details'+q);box.replaceChildren();d.history.forEach(h=>el(box,'p',h.stamp+' · '+h.stage+' · '+h.note));el(box,'p',t('Private PDFs only · 1 MB each · up to 5. Upload only requested files.','Sirf maange gaye PDF upload karein · 1 MB tak · maximum 5.'));
 d.files.forEach((f,i)=>{const suffix=q+'&id='+encodeURIComponent(f.id);el(box,'a','PDF '+(i+1)+' · '+f.stamp).href='/gx-api/file'+suffix;act(box,'Delete',async()=>{if(confirm('Delete PDF?')){await api('delete'+suffix,{});await show()}})});
 const input=el(box,'input');input.type='file';input.accept='application/pdf';act(box,'Upload PDF',async()=>{const f=input.files[0];if(!f||f.size>1000000)throw Error('Select a PDF under 1 MB');await api('file'+q,f);await show()})}
 act(a,t('History & documents','History aur documents'),show);a.append(box)
 }
 if(page)act(panel,'← Previous',()=>dashboard(page-1));if(data.rows.length===30)act(panel,'Next →',()=>dashboard(page+1))
 }
 if($('#account'))dashboard(0).catch(()=>{
 const {client,nonce}=$('#account').dataset;
 if(!client){el($('#signin'),'p',t('Google sign-in is being configured. For now, contact us with your enquiry reference.','Google login setup chal raha hai. Abhi enquiry number ke saath humse contact karein.'));return}
 const script=el(document.head,'script');script.src='https://accounts.google.com/gsi/client';script.onload=()=>{google.accounts.id.initialize({client_id:client,nonce,callback:async r=>{try{await api('login',{credential:r.credential});location.reload()}catch(e){alert(e.message)}}});google.accounts.id.renderButton($('#signin'),{theme:'outline',size:'large'})};script.onerror=()=>el($('#signin'),'p','Google sign-in unavailable. Please reload.')
 })
}
function render(path,hi,env,nonce){
 const t=(a,b)=>hi?b:a, prefix=hi?'/hi':'', link=p=>prefix+(p==='/'&&hi?'':p), k=path.split('/')[2], svc=services[k];
 const nav=(p,label,c='')=>`<a class="${c}" href="${link(p)}">${label}</a>`;
 const price=k=>services[k][1]===null?t('By quote','Quote lein'):money(services[k][1]);
 const opt=keys.filter(x=>x!=='udyam').map(x=>`<option value="${x}" ${x===k?'selected':''}>${services[x][0]}</option>`).join('');
 const cards=arr=>`<div class="grid">${arr.map((x,i)=>`<a class="card" href="${link('/services/'+x)}"><small>0${i+1} &nbsp; / &nbsp; ${price(x)}</small><h3>${services[x][0]} ↗</h3><p>${services[x][hi?3:2]}</p></a>`).join('')}</div>`;
 const steps=`<section id="how-it-works"><small>GOAXIS / 03</small><h2>${t('How it works','Kaise kaam hota hai')}</h2><div class="grid">${[t('01 · Choose a service','01 · Service chunein'),t('02 · Confirm scope & fees','02 · Kaam aur fees confirm karein'),t('03 · Track your application','03 · Application ka status dekhein')].map(x=>'<b class="card">'+x+'</b>').join('')}</div></section>`;
 const form=`<section id="contact"><h2>${t('Tell us what you need','Apni zaroorat batayein')}</h2><p>${nav('/account',t('Sign in for application tracking','Tracking ke liye login karein'))}</p><form id="lead"><label>${t('Name','Naam')}<input name="name" required minlength="2" maxlength="100"></label><label>Email<input type="email" name="email" required></label><label>Phone<input name="phone" type="tel"></label><label>Service<select name="service">${opt}</select></label><label>${t('Requirements · No passwords, OTPs or ID numbers','Kaam ka detail · Password, OTP ya ID number na dein')}<textarea name="message" required minlength="5" maxlength="2000"></textarea></label><label><input type="checkbox" name="consent" required> ${t('I agree to be contacted about this request.','Is request ke liye mujhe contact kar sakte hain.')} <a href="/privacy">Privacy</a></label><button>${t('Submit enquiry','Request bhejein')}</button><output></output></form></section>`;
 let title=t('Business services, GST & websites','Business services, GST aur websites'),desc=t('Compare GOAXIS services, estimate costs and request support for your business in India.','GOAXIS par business services compare karein, kharcha dekhein aur help lein.'),body='';
 const quote=nav('/quote',t('Build a quote →','Quote banayein →'),'btn');
 if(path==='/')body=`<section class="hero" id="home"><div><small>GOAXIS &nbsp; / &nbsp; BUSINESS CONSULTANCY</small><h1>${t('Your business.<br><em>Ready to grow.</em>','Aapka business.<br><em>Agla kadam.</em>')}</h1><p>${t('From your first registration to a website that takes enquiries. Choose the help you need, with prices up front.','Registration se website tak, apna kaam chunein aur pehle hi kharcha jaan lein.')}</p>${quote} <a href="#how-it-works">${t('How it works ↓','Kaise hota hai ↓')}</a></div><aside><small>01 / STARTER SUITE</small><h2>Website +<br>Billing</h2><p>${t('Sales & purchase invoices · Delivery challans · Admin controls','Sales aur purchase invoices · Delivery challan · Admin panel')}</p><strong>₹2,000</strong> ${nav('/services/website-ten-page',t('View package ↗','Package dekhein ↗'))}</aside></section><section id="services"><h2>${t('Popular services','Popular services')}</h2>${cards(['gst','fssai','iec'])}${nav('/services',t('Explore all services →','Saari services dekhein →'),'btn')}</section>${steps}<section id="about"><h2>GOAXIS Consultancy</h2><p>${desc}</p>${nav('/tools',t('Free invoice & calculators →','Free invoice aur calculators →'))}</section>${form}`;
 else if(path==='/services'){title=t('Services & pricing','Services aur rates');body=`<h1>${title}</h1>${cards(keys)}${form}`}
 else if(svc&&keys.includes(k)){title=svc[0]+(hi?' ki jaankari':' in India');desc=svc[hi?3:2];body=`<section>${nav('/services','← Services')}<h1>${title}</h1><p>${desc}</p>${k.startsWith('website-')?'<p>'+t('First-year domain and hosting included. Confirm renewals separately.','Pehle saal ka domain aur hosting included hai. Renewal ka charge alag se confirm karein.')+' <a href="/website-builder">Plans ↗</a></p>':''}${['iec','gst','fssai'].includes(k)?'<p>'+t('The displayed offer includes applicable fees within the agreed scope.','Tay kiye gaye kaam ki applicable fees offer mein included hain.')+'</p>':''}<h2>${price(k)}</h2>${k==='udyam'?'<a class="btn" href="'+official+'">Udyam · Official portal ↗</a>':`<p>${t('Confirm eligibility, deliverables and any government charges in writing before paying. Approval rests with the issuing authority.','Payment se pehle eligibility, kaam aur sarkari fees written mein confirm karein. Approval authority ke haath mein hai.')}</p><a class="btn" href="#contact">${t('Ask about this service','Is service ke baare mein poochhein')}</a> ${svc[1]?'<a href="/pay-now?package='+k+'">'+t('Pay after confirmation','Confirm karne ke baad pay karein')+' →</a>':''}`}</section>${k==='udyam'?'':steps+form}`}
 else if(path==='/quote'){title=t('Quotation calculator','Apna estimate banayein');body=`<h1>${title}</h1><p>${t('Select one website and one document package at most. The suite includes billing templates. Estimates only.','Ek website aur ek document package chunein. Suite mein billing included hai. Ye estimate hai.')}</p><section id="estimate">${keys.filter(x=>services[x][1]).map(x=>`<label class="row"><input type="checkbox" value="${x}" data-price="${services[x][1]}"> ${services[x][0]} <b>${price(x)}</b></label>`).join('')}<h2>Total <output>₹0</output></h2><button id="print">Print / PDF</button> <a href="#contact">${t('Request confirmation','Confirm karwayein')}</a></section>${form}`}
 else if(path==='/tools'){title=t('Free invoice & business calculators','Free invoice aur business ka hisaab');body=`<h1>${title}</h1><section id="calc"><h2>GST · Margin · EMI</h2><label>${t('Base amount / selling price / loan','Amount / bikri / loan')} ₹<input id="base" type="number" min="0" value="10000"></label><label>GST %<input id="tax" type="number" min="0" value="18"></label><label>Cost ₹<input id="cost" type="number" min="0" value="8000"></label><label>Annual interest %<input id="rate" type="number" min="0" value="12"></label><label>Months<input id="months" type="number" min="1" value="12"></label><output></output></section><section id="bill"><h2>Invoice</h2><p>${t('Basic invoice · Local only · Check tax details before use','Basic invoice · Data isi browser mein rahega · Tax details check karein')}</p><label>Invoice #<input></label><label>Date<input type="date"></label><label>From / Seller<textarea></textarea></label><label>To / Buyer<textarea></textarea></label><div id="items"></div><button id="add">+ Item</button><h3><output></output></h3><button id="print">Print / PDF</button></section>`}
 else {title=t('My applications','Meri applications');body=`<h1>${title}</h1><section id="account" data-client="${esc(env.GOOGLE_CLIENT_ID||'')}" data-nonce="${nonce}"><div id="signin"></div><div id="panel"></div></section><div id="signed" hidden>${form}</div>`}
 if(path==='/quote')desc=t('Estimate GOAXIS service costs in rupees. Combine registrations and website packages, then print or request a quote.','Registration aur website ka estimate jodein, print karein aur final quote maangein.');
 if(path==='/tools')desc=t('Create printable invoices and calculate GST, profit margin and monthly instalments locally in your browser.','Browser mein invoice banayein aur GST, profit margin aur EMI calculate karein.');
 if(path==='/services')desc=t('Compare prices for GST, FSSAI, IEC, business websites and invoice templates from GOAXIS Consultancy.','GST, FSSAI, IEC, websites aur invoice templates ke GOAXIS rates dekhein.');
 const url=site+link(path);
 return `<!doctype html><html lang="${hi?'hi-Latn':'en-IN'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | GOAXIS Consultancy</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="en-IN" href="${site+path}"><link rel="alternate" hreflang="hi-Latn" href="${site+'/hi'+(path==='/'?'':path)}"><meta property="og:title" content="${esc(title)}"><meta property="og:url" content="${url}"><meta property="og:description" content="${esc(desc)}"><style>${css}</style><script nonce="${nonce}" type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':svc&&k!=='udyam'?'Service':'WebPage',name:title,url,description:desc, ...(svc&&k!=='udyam'?{provider:{'@type':'Organization',name:'GOAXIS Consultancy'}}:{})})}</script></head><body><a href="#main" class="skip">Skip to content</a><header><nav>${nav('/','GOAXIS<span>.</span>','logo')}${nav('/services','Services')}${nav('/quote','Quote')}${nav('/tools','Tools')}${nav('/account',t('My account','Mera account'))}<a href="${hi?path:'/hi'+(path==='/'?'':path)}">${hi?'English':'Hinglish'}</a></nav></header><main id="main">${body}</main><footer><p><a href="/website-builder">Website plans</a> · <a href="/documents">Invoice templates</a> · <a href="/business-suite-demo">Live demo</a> · <a href="${link('/')}#contact">Contact</a></p>GOAXIS Consultancy · ${t('Independent business support','Private business support')}<p><a href="mailto:contact@goaxis.in">contact@goaxis.in</a> · <a href="tel:+919934946176">+919934946176</a></p><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/refunds-cancellations">Refunds</a> · <a href="/faq">FAQ</a> · <a href="/pay-now">Pay</a> · ${nav('/services/udyam','Udyam ₹0')}</footer><script nonce="${nonce}">(${client.toString()})(${hi},${JSON.stringify(statuses)})</script></body></html>`
}

export default {async fetch(request,env,ctx){
 const url=new URL(request.url),p=url.pathname,hi=p==='/hi'||p.startsWith('/hi/'),path=hi?p.slice(3)||'/':p;
 if(url.origin!==site)return fail('Unknown domain',404);
 if(p.startsWith('/gx-api/')){try{return await portal(request,env,url)}catch{return fail('Unable to process request',500)}}
 if(p==='/api/cashfree/create-order'&&request.method==='POST'){
  let b;try{b=await request.clone().json()}catch{return fail('Invalid order')}
  if(/udyam|msme/i.test(JSON.stringify([b?.package_ids,b?.package_id,b?.purpose])))return fail('Udyam registration is free. Visit '+official);
 }
 if(!['GET','HEAD'].includes(request.method))return fetch(request);
 const redirect=x=>Response.redirect(site+x,301);
 if(['/index','/index.html','/home'].includes(p))return redirect('/');
 if(['/services.html','/service','/service.html'].includes(p)){const s=url.searchParams.get('service');return redirect('/services'+(keys.includes(s)?'/'+s:''))}
 if(/^\/pay-now(\.html)?$/.test(p)&&/udyam|msme/i.test(url.searchParams.get('package')||''))return redirect('/services/udyam');
 if(p==='/sitemap.xml'){
 const urls=[...pages,...pages.map(v=>'/hi'+(v==='/'?'':v)),'/website-builder','/documents','/faq','/privacy','/terms','/refunds-cancellations','/business-suite-demo'];
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(v=>'<url><loc>'+site+v+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}})}
 if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nDisallow: /gx-api/\nDisallow: /account\nDisallow: /hi/account\nDisallow: /payment-return\nSitemap: '+site+'/sitemap.xml\n');
 if(pages.includes(path)||path==='/account'){
 const nonce=crypto.randomUUID(),account=path==='/account';
 if(!account&&request.method==='GET')ctx.waitUntil(env.DB.prepare("INSERT INTO gx_views(day,path) VALUES(date('now'),?) ON CONFLICT(day,path) DO UPDATE SET hits=hits+1").bind(p).run().catch(()=>{}));
 const headers=new Headers({'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'; script-src 'nonce-"+nonce+"' https://accounts.google.com/gsi/client; style-src 'self' 'unsafe-inline' https://accounts.google.com; frame-src https://accounts.google.com; connect-src 'self' https://accounts.google.com; img-src 'self' data: https://*.googleusercontent.com"});
 if(account){headers.set('X-Robots-Tag','noindex');headers.set('Set-Cookie',cookie('nonce',nonce,900))}
 return new Response(request.method==='HEAD'?null:render(path,hi,env,nonce),{headers});
 }
 if(p.endsWith('/')&&p!=='/'&&pages.includes(path.slice(0,-1)))return redirect(p.slice(0,-1));
 if(/^\/(pay-now|terms|privacy|refunds-cancellations)(\.html)?$/.test(p)||p==='/catalog.js'){
 const r=await fetch(request);if(!r.ok||r.status!==200||request.method==='HEAD')return r;
 const h=new Headers(r.headers);for(const v of ['content-length','content-encoding','etag','last-modified'])h.delete(v);
 h.set('Cache-Control','no-store');
 let s=(await r.text()).replace(/\+91[ -]?94719[ -]?90669/g,'+919934946176');
 if(p==='/catalog.js')s=s.replace(/"udyam":\s*\{[^}]*\},/g,'');
 else if(p.startsWith('/privacy'))s=s.replace(/<main[^>]*>/,'$&<p class="container">Google sign-in stores your Google account identifier and email to link new applications. Sessions expire after 8 hours. Uploaded PDFs are encrypted and accessible to you and the account owner. Delete them in your account or contact us for removal. Page counts are aggregated by day and path.</p>');
 else s=s.replace(/<option value="udyam">[^<]*<\/option>/gi,'').replace('For Udyam/MSME, GST','Udyam registration is free on the official government portal. GOAXIS does not provide Udyam registration. For GST');
 return new Response(s,{headers:h})
 }
 return fetch(request)
}}