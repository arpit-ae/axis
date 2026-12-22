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
const designGroups=['Business','Shopping','Education','Healthcare','Personal & media','Messaging'];
const catalogue=`Small business|1000|Local customers can compare your services, check opening hours and call in one tap.|Local customers services aur timing dekh kar seedha call kar sakein.|Service menu,Opening hours,Map and call links|service area and working hours|local shop,dukaan,small firm
Corporate|5000|Introduce each division and route client requests to the right department.|Har division ka kaam dikhayein aur enquiry sahi team tak bhejein.|Division pages,Leadership profiles,Department directory|company profile and team contacts|enterprise,company,corporate group
Consultancy|2000|Help prospects understand your process before requesting an introductory call.|Client ko process samjha kar consultation request lein.|Practice areas,Engagement steps,Consultation form|specialities and consultation slots|consultant,advisory firm,professional services
Startup|2500|Show a product in action and invite early users to join a launch list.|Product ka demo dikhayein aur launch ke liye interested users jodein.|Product walkthrough,Launch timeline,Waitlist form|demo screens and launch plan|founder,product launch,startup landing
Manufacturing|4000|Let buyers browse models, download specifications and request a bulk quote.|Buyers model aur specifications dekh kar bulk rate maang sakein.|Model catalogue,Specification sheets,Quantity enquiry|model numbers and technical sheets|factory,industrial supplier,manufacturer
Import export|4000|Present export-ready products with packaging details and destination-specific enquiries.|Packing aur destination ke hisaab se buyers ki enquiry lein.|Product grades,Packaging options,Country enquiry|product grades and minimum quantities|exporter,importer,international trade
Construction|3000|Show completed sites by project type and collect requests for site visits.|Purane projects dikhayein aur site visit ki request lein.|Project gallery,Work stages,Site visit form|site photographs and project locations|builder,civil contractor,construction company
Real estate|5000|Help buyers shortlist properties by locality, budget and floor plan.|Buyers locality, budget aur floor plan se property chunein.|Property filters,Floor plans,Viewing requests|property list and listing permissions|property dealer,realty,broker
Digital marketing agency|3000|Show campaign work by channel and collect a campaign brief from each prospect.|Channel ke hisaab se campaigns dikhayein aur client ka brief lein.|Campaign portfolio,Channel packages,Brief form|approved campaigns and target audiences|marketing agency,seo agency,advertising agency
Franchise|5000|Explain the franchise model and qualify prospective partners by location.|Franchise ka model samjha kar city ke hisaab se partner requests lein.|Territory list,Partner criteria,Interest form|available cities and partner requirements|dealership,distributor,franchise network
Online shopping|5000|Take shoppers from a product collection to a cart and order confirmation.|Customer collection se product chune aur cart se order kare.|Product filters,Cart,Order summary|catalogue and shipping rules|ecommerce,online store,shopping cart
Multi-vendor marketplace|25000|Organise independent seller listings and define how each seller receives orders.|Alag sellers ki listing aur unke orders ek jagah manage karein.|Seller onboarding,Listing moderation,Order routing|seller rules and commission model|multi seller,marketplace,vendor portal
Grocery delivery|8000|Show available pack sizes and check delivery areas before checkout.|Pack size aur delivery area check karke grocery order karein.|Weight variants,Pincode check,Delivery slots|stock list and delivery zones|kirana,supermarket,sabzi
Food ordering|7000|Let diners customise dishes and choose pickup or delivery.|Menu se dish customise karke pickup ya delivery chunein.|Digital menu,Meal add-ons,Kitchen tickets|menu and kitchen timings|restaurant,cafe,cloud kitchen
Clothing and fashion|5000|Guide shoppers through colour options, size charts and seasonal collections.|Size chart aur colours se sahi outfit chunna aasaan banayein.|Size guide,Colour swatches,Collection lookbook|size tables and garment photos|boutique,garment,apparel
Electronics shopping|6000|Compare device specifications, compatibility and warranty information side by side.|Devices ke specs, compatibility aur warranty compare karwayein.|Model comparison,Accessory matching,Warranty notes|model specifications and warranty terms|mobile shop,gadget store,computer shop
Jewellery|5000|Display collections by metal, occasion and design code for showroom enquiries.|Metal aur occasion ke hisaab se designs dikhakar showroom enquiry lein.|Zoom gallery,Metal filters,Design enquiry|design codes and metal details|jeweller,ornaments,gold shop
Wholesale B2B|8000|Collect trade enquiries with minimum quantities and volume-based price tiers.|Bulk buyers ko minimum quantity aur slab rates dikhayein.|Trade accounts,Quantity tiers,Bulk request|buyer categories and price slabs|wholesaler,bulk supplier,b2b trade
Dropshipping|7000|Connect supplier products to your storefront and clarify dispatch times.|Supplier products store par dikhayein aur dispatch timing batayein.|Supplier feed,Stock updates,Dispatch tracking|supplier feed format and returns process|reseller,supplier fulfilment,dropship
Digital product selling|5000|Sell downloadable resources with controlled access after payment.|Payment ke baad customer ko download access dein.|File previews,Download permissions,Purchase library|sample files and licence terms|ebook store,download store,template shop
School|4000|Keep parents informed about admissions, notices and the school calendar.|Parents ko admission, notices aur school calendar ki updates dein.|Admission guide,Notice board,Academic calendar|class list and admission dates|vidyalaya,public school,primary school
College|7000|Help applicants compare programmes, departments and admission deadlines.|Students course, department aur admission dates compare kar sakein.|Course directory,Faculty profiles,Prospectus downloads|department list and programme details|university,campus,degree college
Coaching institute|3000|Display batches and syllabus coverage so students can request a demo class.|Batch timing aur syllabus dikha kar demo class requests lein.|Batch schedule,Exam categories,Demo registration|subjects and batch timings|tuition,coaching centre,exam preparation
Online learning LMS|15000|Organise lessons into modules and track learner progress across courses.|Lessons ko modules mein rakhein aur students ki progress dekhein.|Course player,Lesson progress,Student dashboard|course outline and lesson formats|elearning,learning management,lms
Online examination|12000|Run timed tests using question banks and show results after submission.|Question bank se timed tests banayein aur submission ke baad result dikhayein.|Question bank,Timed attempts,Score reports|sample questions and marking scheme|mock test,online quiz,test series
Hospital|5000|Direct visitors to the correct department and publish outpatient timings.|Visitors ko sahi department aur OPD timing ki jaankari dein.|Department guide,OPD roster,Appointment requests|department contacts and OPD schedules|medical centre,multispeciality,healthcare
Doctor and clinic|3000|Show consultation hours and let patients request an appointment without submitting medical records.|Medical records maange bina patients se appointment request lein.|Doctor profile,Consultation hours,Callback requests|doctor details and clinic hours|doctor appointment,dental clinic,physician
Diagnostic lab|5000|Present test packages and collect requests for sample pickup by area.|Test packages dikhayein aur area ke hisaab se sample pickup request lein.|Test directory,Package comparison,Pickup scheduling|test catalogue and pickup areas|pathology,blood test,diagnostic centre
Online pharmacy|10000|Plan a pharmacy catalogue with pharmacist review before order fulfilment. Sales require separate compliance review.|Pharmacist review ke saath catalogue plan karein. Sale se pehle compliance check alag se hoga.|Product directory,Review queue,Pickup options|pharmacy credentials and review process|chemist,medical store,pharmacy shop
Gym and fitness|3000|Compare membership options and book trial classes with available trainers.|Membership plans compare karke trainer ke saath trial class book karein.|Membership plans,Trainer bios,Class timetable|membership fees and class schedule|fitness studio,yoga centre,health club
Personal portfolio|999|Show selected work, explain your role and invite project enquiries.|Apne best projects aur role dikhakar naye clients ki enquiry lein.|Work samples,Case studies,Hire me form|project links and a short bio|freelancer,designer portfolio,creative portfolio
Resume and CV|999|Give recruiters one link to your experience, skills and downloadable CV.|Recruiter ko ek link par experience, skills aur CV mile.|Career timeline,Skills list,CV download|latest CV and public contact details|online cv,resume builder,digital resume
Blogging|2000|Publish articles by topic and give readers an easy way to discover related posts.|Topic ke hisaab se articles publish karein aur related posts dikhayein.|Topic archive,Author pages,Related articles|sample posts and categories|personal blog,blogger,content writer
News portal|6000|Arrange stories by section and publish updates with bylines and timestamps.|Section ke hisaab se news, reporter ka naam aur update time dikhayein.|News desk,Author bylines,Update timestamps|editorial sections and publishing roles|local news,digital newspaper,hindi news
Photography|3000|Group shoots into albums and take date-specific booking requests.|Photos ko albums mein dikhakar date ke hisaab se booking request lein.|Photo albums,Full-screen previews,Shoot enquiry|compressed sample albums and booking areas|photographer,photo studio,wedding photography
Wedding invitation|999|Share a mobile invitation with event timings, venue directions and guest responses.|Mobile par shaadi ka card, venue aur timing bhejein aur RSVP lein.|Event schedule,Venue map,RSVP list|event dates and venue details|shaadi card,digital invitation,wedding rsvp
Matrimonial|15000|Design a member directory with visibility controls and moderated introductions.|Profile privacy aur moderation ke saath rishta requests manage karein.|Profile preferences,Contact consent,Report and block|membership criteria and moderation process|shaadi portal,matchmaking,rishta
Live chat and messaging|15000|Plan private conversations, message delivery indicators and controls for unwanted contact.|Private chat mein delivery status aur unwanted contact ke controls dein.|Conversation list,Delivery receipts,Block controls|chat roles and message retention needs|real time chat,messenger,chat app`.split('\n').map((row,i)=>{
 const [name,amount,en,hi,features,brief,aliases]=row.split('|');
 const id=name.toLowerCase().replace(/ +/g,'-'),group=i<10?0:i<20?1:i<25?2:i<30?3:i<37?4:5;
 const terms=[name,...aliases.split(',')].flatMap(a=>['website design','website development','website cost','ki website'].map(b=>a.toLowerCase()+' '+b));
 return {name,id,group,amount:+amount,en,hi,features:features.split(','),brief,terms,path:'/websites/'+id};
});
const designs=new Map(catalogue.map(d=>[d.id,d]));
const designPages=['/websites',...catalogue.map(d=>d.path)];
const normalize=v=>v.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function findDesigns(q){
 const words=normalize(q.slice(0,100)).split(' ').filter(x=>!['web','site','website','ki','ka','banwana','hai','design','development','cost','price'].includes(x));
 return catalogue.filter(d=>{const hay=normalize([d.name,d.en,d.hi,...d.terms,...d.features,designGroups[d.group]].join(' '));return words.every(w=>hay.includes(w))}).map(d=>d.id)
}
function gallery(t,link,home){
 return `<section id="websites"><small>GOAXIS STUDIO &nbsp; / &nbsp; 38</small><${home?'h2':'h1'}>${t('Choose your website','Apni website chunein')}</${home?'h2':'h1'}><p>${t('Explore 38 website types. Prices are starting estimates. Select a design to discuss features and get a written quote.','38 website types dekhein. Ye shuruaati rates hain. Features chunein aur final quote maangein.')}</p>
 <div class="filters"><label>${t('Search websites','Website khojein')}<input id="design-search" type="search" maxlength="100" placeholder="Kirana, LMS, real estate…"></label><label>${t('Category','Category')}<select id="design-filter"><option value="">${t('All categories','Sabhi categories')}</option>${designGroups.map((g,i)=>'<option value="'+i+'">'+g+'</option>').join('')}</select></label><button type="button" id="clear-design">${t('Reset','Reset')}</button></div><output id="matches" aria-live="polite">38 / 38</output>
 <div class="tiles">${catalogue.map((d,i)=>`<a class="tile" data-id="${d.id}" data-group="${d.group}" href="${link(d.path)}"><small>${designGroups[d.group]}</small><h3>${d.name} website</h3><span>${t('From','Shuru')} ${money(d.amount)} <i aria-hidden="true">↗</i></span></a>`).join('')}</div></section>`
}
function detail(d,t,link,form,hi){
 const name=d.name+' website',related=catalogue.filter(x=>x!==d&&x.group===d.group);
 if(!related.length)related.push(designs.get('online-learning-lms'),designs.get('consultancy'));
 return `<section class="studio"><a href="${link('/websites')}">← ${t('All websites','Saari websites')}</a>
 <div class="hero"><div><small>${designGroups[d.group]}</small><h1>${name} ${t('design','banwayein')}</h1><p>${hi?d.hi:d.en}</p><a class="btn" href="#brief">${t('Choose features','Features chunein')} ↓</a></div>
 <aside><small>${t('STARTING ESTIMATE','SHURUAATI RATE')}</small><strong>${money(d.amount)}</strong><p>${t('Confirm scope, hosting, renewals and third-party fees before ordering.','Order se pehle kaam, hosting, renewal aur external fees confirm karein.')}</p><a href="tel:+919934946176">+919934946176</a></aside></div></section>
 <section id="brief"><h2>${t('What do you need?','Aapko kya chahiye?')}</h2><p>${t('Select features to include in your enquiry. Optional features may cost extra.','Enquiry mein features jodein. Extra features ki alag cost ho sakti hai.')}</p>
 <div class="grid">${d.features.map(f=>`<label class="card"><input type="checkbox" value="${f}"> ${f}</label>`).join('')}</div>
 <p>${t('For an accurate quote, describe your '+d.brief+'.','Sahi quote ke liye '+d.brief+' ki details batayein.')} ${t('Send sample formats only, without personal records.','Sirf sample format dein, personal records share na karein.')}</p>
 <a class="btn" href="#contact">${t('Request a quote','Quote maangein')}</a> <a href="${link('/account')}?website=${d.id}">${t('Sign in to track','Tracking ke liye login')}</a></section>
 ${form}<section><h2>${t('Related websites','Aur options')}</h2><div class="grid">${related.slice(0,3).map(x=>'<a class="card" href="'+link(x.path)+'">'+x.name+' ↗</a>').join('')}</div></section>`
}
const pages=['/','/services','/tools','/quote',...keys.map(k=>'/services/'+k),...designPages];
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
  const b=await req.json();const web=typeof b.service==='string'&&b.service.startsWith('web-')&&designs.get(b.service.slice(4));if((!web&&!keys.includes(b.service))||b.service==='udyam'||!b.consent)return fail('Choose a valid service');
  const id=crypto.randomUUID();
  const response=await fetch(site+'/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json',Origin:site},body:JSON.stringify({name:b.name,phone:b.phone,message:b.message,consent:b.consent,email:user.email,service:web?web.name+' website':services[b.service][0],request_id:id})});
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

const css=`.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:12px}.tile{display:flex;flex-direction:column;background:white;border:1px solid #d6dfdb;border-top:4px solid #187767;border-radius:14px;padding:20px;text-decoration:none;transition:box-shadow .18s}.tile[data-group="1"]{border-top-color:#bd7137}.tile[data-group="2"]{border-top-color:#5471bd}.tile[data-group="3"]{border-top-color:#4c939e}.tile[data-group="4"]{border-top-color:#a36986}.tile[data-group="5"]{border-top-color:#625f99}.tile:hover,.tile:focus-visible{box-shadow:0 6px 18px #12352c20}.tile h3{color:#102e36;margin:14px 0 24px;font-size:21px;line-height:1.2}.tile span{margin-top:auto;display:flex;justify-content:space-between}.tile i{font-style:normal}.filters{display:grid;grid-template-columns:2fr 1fr auto;gap:16px;align-items:end}.filters label,.filters button{margin:0}.filters button{padding:11px 18px}.studio .hero>div{min-width:0;overflow-wrap:anywhere}.studio h1{font-size:clamp(36px,5vw,70px)}#brief label{cursor:pointer}#brief input{accent-color:#09655b}#brief label:has(:checked){background:#e4f5d8}@media(max-width:670px){.filters{grid-template-columns:minmax(0,1fr) auto;gap:10px}.filters label:first-child{grid-column:1/-1}.tiles{grid-template-columns:1fr 1fr;gap:8px}.tile{padding:12px;min-width:0;overflow-wrap:anywhere}.tile h3{font-size:17px}.tile small{font-size:11px}.tile span{font-size:14px}}.skip{position:absolute;left:-9999px}.skip:focus{left:0;background:white;padding:8px}*{box-sizing:border-box}body{margin:0;background:#f6f7f2;color:#102e36;font:17px/1.55 system-ui,sans-serif}main,nav,footer{width:min(1160px,91%);margin:auto}header,footer,section{border-bottom:1px solid #d6dfdb}nav,.row{display:flex;align-items:center;gap:clamp(10px,2vw,34px);flex-wrap:wrap;padding:18px 0}nav{font-size:15px}.logo{font-size:25px;letter-spacing:-1px;margin-right:auto;font-weight:900}a{color:#09655b;font-weight:650;text-underline-offset:5px}nav a,.card,.btn{text-decoration:none}a:hover{text-decoration:underline}section,footer{padding:clamp(32px,5vw,78px) 0}.hero{display:grid;grid-template-columns:1.5fr 1fr;align-items:center;gap:5vw}h1,h2,h3{line-height:1.08;letter-spacing:-.045em;margin:.55em 0}h1{font-size:clamp(38px,5.6vw,82px)}h2{font-size:clamp(30px,4vw,56px)}h3{font-size:24px}em,span,small{color:#10786c}small{font-weight:750;letter-spacing:.09em}p{max-width:62ch;color:#455e65}aside{border-radius:30px;padding:clamp(26px,4vw,62px);background:repeating-radial-gradient(circle at 110% -10%,transparent 0 24px,#ffffff14 25px 26px),#0c383c;color:white}aside p,aside a{color:white}aside small,aside strong{color:#c5f497}strong{display:block;font-size:38px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,285px),1fr));gap:16px;margin:24px 0}.card,form,#calc,#bill,#estimate,article{display:block;background:white;padding:clamp(18px,3vw,36px);border:1px solid #dce4df;border-radius:20px;margin:14px 0;overflow-wrap:anywhere}.card p{font-weight:400;font-size:16px}.card{margin:0;transition:transform .2s}.card:hover{transform:translateY(-4px);border-color:#15826e;text-decoration:none}.btn,button{display:inline-block;padding:14px 20px;margin:10px 12px 10px 0;border-radius:12px;border:none;font:inherit;font-weight:700;cursor:pointer;color:white;background:#09655b}button:disabled{opacity:.55}input,textarea,select{font:inherit;max-width:100%;padding:10px;border:1px solid #afc5be;border-radius:8px;background:white;color:inherit}input:not([type=checkbox]),textarea,select{display:block;width:100%}label,output{display:block;margin:14px 0}output{font-weight:bold}form,#calc,#bill,#estimate{max-width:800px}.row b{margin-left:auto}.item{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:6px}[hidden]{display:none!important}@media(max-width:720px){.hero{grid-template-columns:1fr}.logo{width:100%}nav{font-size:14px}.item{grid-template-columns:1fr 1fr}}@media(prefers-reduced-motion:reduce){.card:hover{transform:none}}@media print{header,footer,button,#contact,#calc,main>h1,#estimate a,.row:has(input:not(:checked)){display:none!important}body{background:white}input,textarea{border:0;padding:0}#bill,#estimate{border:0}}@media screen{
body{background:radial-gradient(ellipse 72% 580px at 90% 3%,#d6d5ff88,transparent),radial-gradient(ellipse 70% 620px at 7% 5%,#b6f6e49c,transparent),#f4f7fc;color:#122849}
header{background:#fff;border-bottom:1px solid #d9e4f1}header nav{padding:19px 0;gap:clamp(12px,2vw,32px)}nav a{color:#233657}nav .logo{color:#102243;letter-spacing:-1.5px}nav .logo span{color:#008675}nav a:last-child{background:#eef1ff;border-radius:30px;color:#4336a4;padding:7px 14px}
main{padding-bottom:28px}a,small,em,.tile span{color:#00695e}p{color:#435873}h1,h2,h3{font-weight:730;text-wrap:balance}#home{margin:28px 0 16px;padding:clamp(24px,4vw,60px);border-radius:30px;background:radial-gradient(ellipse at 100% 120%,#056767,transparent 58%),radial-gradient(ellipse at 72% -25%,#4d4aad,transparent 55%),#101e40;color:white;gap:4%;grid-template-columns:1.25fr 1fr;box-shadow:0 20px 42px #2734671a}
#home h1{font-size:clamp(38px,5vw,72px);letter-spacing:-.055em;line-height:1.04;margin:20px 0}#home em{color:#74efd2;font-style:normal}#home p{color:#dfe9fa;max-width:44ch}#home small{color:#8debdc;font-size:12px}#home a{color:white}#home .btn{background:#8df5d6;color:#102746}#home .btn:hover{background:white}#home aside{position:relative;isolation:isolate;overflow:hidden;padding:32px;border:1px solid #ffffff52;background:linear-gradient(125deg,#ffffff22,#ffffff09);border-radius:24px}#home aside:before{content:'';position:absolute;z-index:-1;width:280px;aspect-ratio:1;top:-64px;right:-105px;border-radius:50%;background:repeating-radial-gradient(closest-side,transparent 0 12px,#c6f8ff55 13px 14px);mask-image:linear-gradient(90deg,transparent,#000)}#home aside h2{font-size:clamp(32px,3.5vw,50px)}#home aside p{font-size:16px}#home strong{color:#ffe3a0}#home aside a{font-size:15px}#home a:not(.btn){display:inline-block;margin:8px 0;font-size:15px}
#websites{padding-top:38px}#websites h2{margin:10px 0;font-size:clamp(32px,3.7vw,48px)}#websites>p{max-width:76ch;margin:12px 0 24px}
.filters{background:white;border-radius:20px;padding:18px 22px;box-shadow:0 5px 24px #1a2f560b;border:1px solid #e0e5f1}.filters label{font-weight:650;font-size:15px}.filters input,.filters select{background:#f8faff;border-color:#cfd9ec;margin-top:6px;height:46px;font-size:16px;font-weight:400}.filters button{height:46px;padding:0 25px}#matches{font-size:14px;color:#51617c}
.tile{--tone:#176e68;--tint:#ddf9f3;border:1px solid #dde4f1;border-radius:18px;background:linear-gradient(145deg,var(--tint),white 74%);padding:22px;box-shadow:0 6px 15px #18295506}.tiles{gap:16px}.tiles .tile[data-group]{border-top-color:#dde4f1}.tile[data-group="1"]{--tone:#964212;--tint:#ffead8}.tile[data-group="2"]{--tone:#304dac;--tint:#ddeaff}.tile[data-group="3"]{--tone:#066080;--tint:#cef5ff}.tile[data-group="4"]{--tone:#883369;--tint:#fce3f4}.tile[data-group="5"]{--tone:#5b3caa;--tint:#e7e0ff}.tile small{color:var(--tone);font-size:12px;letter-spacing:.04em}.tile h3{color:#172b4c}.tile span{color:var(--tone);align-items:center}.tile i{background:white;display:grid;place-items:center;border:1px solid var(--tint);width:30px;height:30px;border-radius:50%}.tile:hover,.tile:focus-visible{border-color:var(--tone);box-shadow:0 8px 22px #142a5020;text-decoration:none}.tile:hover i{background:var(--tone);color:white}
.card,article,form,#calc,#bill,#estimate{border-color:#dce5f2;box-shadow:0 10px 36px #143d7009}.card{background:linear-gradient(145deg,#fff,#f6fcff)}.card:nth-child(3n+2){background:linear-gradient(155deg,#fff,#ecf9f5)}.card:nth-child(3n+3){background:linear-gradient(145deg,#fff,#f2edff)}
.btn,button{background:#1647af;color:white;transition:background .16s}.btn:hover,button:hover{background:#0a347d;text-decoration:none}aside{background:radial-gradient(ellipse at 110% 10%,#4d4dab,transparent 64%),linear-gradient(145deg,#132043,#08545e)}aside small,aside strong{color:#92efdf}aside p,aside a{color:white}footer{border-radius:24px 24px 0 0;padding:32px;background:#122442;color:#f3f8ff}footer a,footer p{color:#a9f4e7}footer p{max-width:none}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #e18d26;outline-offset:3px}
@media(max-width:850px){#home{grid-template-columns:1fr;gap:20px}#home aside{padding:20px}#home aside h2 br{display:none}#home aside h2{font-size:28px;margin:8px 0}#home aside p{margin:8px 0}#home strong{font-size:26px;display:inline;margin-right:15px}nav .logo{width:100%}header nav{gap:10px 16px;padding:14px 0}nav a:last-child{position:absolute;right:4.5%;top:16px}}
@media(max-width:670px){.tiles{gap:10px}.tile{padding:14px}.tile h3{font-size:17px;hyphens:auto}.tile small{letter-spacing:0}.tile span{font-size:13px}.tile i{width:21px;height:21px;flex-shrink:0}.filters{padding:14px}.filters button{padding:0 12px}#home{margin-top:16px;border-radius:22px;padding:21px}#home h1{font-size:clamp(31px,8.2vw,42px)}#home p{font-size:16px}#home small{letter-spacing:.04em}header nav{font-size:13px;gap:8px 12px}footer{padding:22px;font-size:15px}}
@media(max-width:380px){.tiles{grid-template-columns:1fr}.tile h3{margin:7px 0}.tile{padding:15px}#home .btn{font-size:15px}nav a:last-child{top:12px}}
}`;

function client(hi,stages){
 const $=s=>document.querySelector(s),t=(a,b)=>hi?b:a,fmt=n=>'₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2}),val=s=>Math.max(0,Number($(s).value)||0);
 const api=async (p,b)=>{const r=await fetch('/gx-api/'+p,b?{method:'POST',body:b instanceof File?b:JSON.stringify(b)}:{});const d=await r.json();if(!r.ok)throw Error(d.error);return d};
 const lead=$('#lead');let signed=false;
  const search=$('#design-search');
 if(search){
  const filter=$('#design-filter'),tiles=[...document.querySelectorAll('.tile')];let timer,seq=0;
  function update(){
   const ticket=++seq,q=search.value.trim();clearTimeout(timer);
   const show=ids=>{if(ticket!==seq)return;let n=0;for(const a of tiles){a.hidden=(filter.value!==''&&a.dataset.group!==filter.value)||!ids.includes(a.dataset.id);if(!a.hidden)n++}
    $('#matches').textContent=n?n+' / '+tiles.length:t('No matches. Try another term or reset.','Koi match nahi mila. Reset karke dekhein.')};
   if(!q)return show(tiles.map(a=>a.dataset.id));
   timer=setTimeout(async()=>{try{const r=await fetch('/website-search?q='+encodeURIComponent(q));show(await r.json())}catch{show(tiles.filter(a=>a.textContent.toLowerCase().includes(q.toLowerCase())).map(a=>a.dataset.id))}},180)
  }
  search.oninput=filter.onchange=update;$('#clear-design').onclick=()=>{search.value=filter.value='';update()};update()
 }
 if(lead){
  const chosen=new URLSearchParams(location.search).get('website');
  if($('#account')&&chosen)for(const option of lead.elements.service.options)if(option.value==='web-'+chosen)option.defaultSelected=option.selected=true;
  if($('#brief')){
   const controls=[...document.querySelectorAll('#brief input')],field=lead.elements.message;
   const refresh=()=>{const list=controls.filter(c=>c.checked).map(c=>c.value);const heading=t('Website quote','Website ka quote')+' · '+lead.elements.service.selectedOptions[0].textContent+(list.length?' · '+list.join(', '):'');
    field.value=heading+'\n'+field.value.replace(/^Website (quote|ka quote) · [^\n]*\n?/,'')};
   controls.forEach(c=>c.onchange=refresh);lead.elements.service.onchange=refresh;refresh()
  }
 }
 if(lead)lead.onsubmit=async e=>{
 e.preventDefault();const b=new FormData(lead),data={...Object.fromEntries(b),service:lead.elements.service.value,consent:b.has('consent')},out=lead.querySelector('output'),btn=lead.querySelector('button');btn.disabled=true;
 try{const r=signed?await api('apply',data):await (await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,service:lead.elements.service.selectedOptions[0].textContent})})).json();
 if(!r.reference)throw Error(r.error||'Please retry');out.textContent=t('Received · ','Request mili · ')+r.reference;lead.reset();if($('#brief'))document.querySelectorAll('#brief input').forEach(c=>c.checked=false);if(signed)await dashboard(0)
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
 const t=(a,b)=>hi?b:a, prefix=hi?'/hi':'', link=p=>prefix+(p==='/'&&hi?'':p), k=path.split('/')[2], design=path.startsWith('/websites/')?designs.get(k):null, svc=design?null:services[k];
 const nav=(p,label,c='')=>`<a class="${c}" href="${link(p)}">${label}</a>`;
 const price=k=>services[k][1]===null?t('By quote','Quote lein'):money(services[k][1]);
 const opt=(design?'<option value="web-'+design.id+'">'+design.name+' website</option>':'')+keys.filter(x=>x!=='udyam').map(x=>`<option value="${x}" ${!design&&x===k?'selected':''}>${services[x][0]}</option>`).join('');
 const cards=arr=>`<div class="grid">${arr.map((x,i)=>`<a class="card" href="${link('/services/'+x)}"><small>0${i+1} &nbsp; / &nbsp; ${price(x)}</small><h3>${services[x][0]} ↗</h3><p>${services[x][hi?3:2]}</p></a>`).join('')}</div>`;
 const steps=`<section id="how-it-works"><small>GOAXIS / 03</small><h2>${t('How it works','Kaise kaam hota hai')}</h2><div class="grid">${[t('01 · Choose a service','01 · Service chunein'),t('02 · Confirm scope & fees','02 · Kaam aur fees confirm karein'),t('03 · Track your application','03 · Application ka status dekhein')].map(x=>'<b class="card">'+x+'</b>').join('')}</div></section>`;
 const form=`<section id="contact"><h2>${t('Tell us what you need','Apni zaroorat batayein')}</h2><p>${nav('/account'+(design?'?website='+design.id:''),t('Sign in for application tracking','Tracking ke liye login karein'))}</p><form id="lead"><label>${t('Name','Naam')}<input name="name" required minlength="2" maxlength="100"></label><label>Email<input type="email" name="email" required></label><label>Phone<input name="phone" type="tel"></label><label>Service<select name="service" ${design?'disabled':''}>${design?opt.split('</option>')[0]+'</option>':opt+((path==='/account'||path==='/'||path==='/services')?'<optgroup label="Website design">'+catalogue.map(d=>'<option value="web-'+d.id+'">'+d.name+' website</option>').join('')+'</optgroup>':'')}</select></label><label>${t('Requirements · No passwords, OTPs or ID numbers','Kaam ka detail · Password, OTP ya ID number na dein')}<textarea name="message" required minlength="5" maxlength="2000"></textarea></label><label><input type="checkbox" name="consent" required> ${t('I agree to be contacted about this request.','Is request ke liye mujhe contact kar sakte hain.')} <a href="/privacy">Privacy</a></label><button>${t('Submit enquiry','Request bhejein')}</button><output></output></form></section>`;
 let title=t('Business services, GST & websites','Business services, GST aur websites'),desc=t('Compare GOAXIS services, estimate costs and request support for your business in India.','GOAXIS par business services compare karein, kharcha dekhein aur help lein.'),body='';
 
 if(design){title=design.name+' website '+t('design in India','banwayein')+' · '+money(design.amount);desc=(hi?design.hi:design.en)+' '+t('Starting at ','Shuruaat ')+money(design.amount)+'.';body=detail(design,t,link,form,hi)}
 else if(path==='/websites'){title=t('38 website designs and starting prices','38 website types aur rates');desc=t('Compare GOAXIS website development options for businesses, shops, education, healthcare, creators and live chat.','Business, shop, education, healthcare, portfolio aur live chat ke website rates compare karein.');body=gallery(t,link,false)}
 else if(path==='/')body=`<section class="hero" id="home"><div><small>GOAXIS &nbsp; / &nbsp; BUSINESS CONSULTANCY</small><h1>${t('Business services.<br><em>Websites that fit.</em>','Aapka business.<br><em>Aapki website.</em>')}</h1><p>${t('Compare 38 website options from ₹999, get help with GST, FSSAI or IEC, and create invoices for free.','₹999 se 38 website options dekhein, GST, FSSAI ya IEC mein help lein aur free invoice banayein.')}</p><a class="btn" href="#websites">${t("Explore 38 websites","38 website types dekhein")} ↓</a> <a href="#how-it-works">${t('How it works ↓','Kaise hota hai ↓')}</a></div><aside><small>01 / STARTER SUITE</small><h2>Website + <br>Billing</h2><p>${t('Sales & purchase invoices · Delivery challans · Admin controls','Sales aur purchase invoices · Delivery challan · Admin panel')}</p><strong>₹2,000</strong> ${nav('/services/website-ten-page',t('View package ↗','Package dekhein ↗'))}</aside></section>${gallery(t,link,true)}<section id="services"><h2>${t('GST, FSSAI & IEC services','GST, FSSAI aur IEC services')}</h2>${cards(['gst','fssai','iec'])}${nav('/services',t('Explore all services →','Saari services dekhein →'),'btn')}</section>${steps}<section id="about"><h2>GOAXIS Consultancy</h2><p>${desc}</p>${nav('/tools',t('Free invoice & calculators →','Free invoice aur calculators →'))}</section>${form}`;
 else if(path==='/services'){title=t('Services & pricing','Services aur rates');body=`<h1>${title}</h1>${cards(keys)}${form}`}
 else if(svc&&keys.includes(k)){title=svc[0]+(hi?' ki jaankari':' in India');desc=svc[hi?3:2];body=`<section>${nav('/services','← Services')}<h1>${title}</h1><p>${desc}</p>${k.startsWith('website-')?'<p>'+t('First-year domain and hosting included. Confirm renewals separately.','Pehle saal ka domain aur hosting included hai. Renewal ka charge alag se confirm karein.')+' <a href="/website-builder">Plans ↗</a></p>':''}${['iec','gst','fssai'].includes(k)?'<p>'+t('The displayed offer includes applicable fees within the agreed scope.','Tay kiye gaye kaam ki applicable fees offer mein included hain.')+'</p>':''}<h2>${price(k)}</h2>${k==='udyam'?'<a class="btn" href="'+official+'">Udyam · Official portal ↗</a>':`<p>${t('Confirm eligibility, deliverables and any government charges in writing before paying. Approval rests with the issuing authority.','Payment se pehle eligibility, kaam aur sarkari fees written mein confirm karein. Approval authority ke haath mein hai.')}</p><a class="btn" href="#contact">${t('Ask about this service','Is service ke baare mein poochhein')}</a> ${svc[1]?'<a href="/pay-now?package='+k+'">'+t('Pay after confirmation','Confirm karne ke baad pay karein')+' →</a>':''}`}</section>${k==='udyam'?'':steps+form}`}
 else if(path==='/quote'){title=t('Quotation calculator','Apna estimate banayein');body=`<h1>${title}</h1><p>${t('Select one website and one document package at most. The suite includes billing templates. Estimates only.','Ek website aur ek document package chunein. Suite mein billing included hai. Ye estimate hai.')}</p><section id="estimate">${keys.filter(x=>services[x][1]).map(x=>`<label class="row"><input type="checkbox" value="${x}" data-price="${services[x][1]}"> ${services[x][0]} <b>${price(x)}</b></label>`).join('')}<h2>Total <output>₹0</output></h2><button id="print">Print / PDF</button> <a href="#contact">${t('Request confirmation','Confirm karwayein')}</a></section>${form}`}
 else if(path==='/tools'){title=t('Free invoice & business calculators','Free invoice aur business ka hisaab');body=`<h1>${title}</h1><section id="calc"><h2>GST · Margin · EMI</h2><label>${t('Base amount / selling price / loan','Amount / bikri / loan')} ₹<input id="base" type="number" min="0" value="10000"></label><label>GST %<input id="tax" type="number" min="0" value="18"></label><label>Cost ₹<input id="cost" type="number" min="0" value="8000"></label><label>Annual interest %<input id="rate" type="number" min="0" value="12"></label><label>Months<input id="months" type="number" min="1" value="12"></label><output></output></section><section id="bill"><h2>Invoice</h2><p>${t('Basic invoice · Local only · Check tax details before use','Basic invoice · Data isi browser mein rahega · Tax details check karein')}</p><label>Invoice #<input></label><label>Date<input type="date"></label><label>From / Seller<textarea></textarea></label><label>To / Buyer<textarea></textarea></label><div id="items"></div><button id="add">+ Item</button><h3><output></output></h3><button id="print">Print / PDF</button></section>`}
 else {title=t('My applications','Meri applications');body=`<h1>${title}</h1><section id="account" data-client="${esc(env.GOOGLE_CLIENT_ID||'')}" data-nonce="${nonce}"><div id="signin"></div><div id="panel"></div></section><div id="signed" hidden>${form}</div>`}
 if(path==='/'){title=t('Website development & business services','Website aur business services');desc=t('Explore 38 website types from ₹999, compare development costs or request GST, FSSAI and IEC assistance from GOAXIS.','₹999 se 38 website types ke rates dekhein aur GST, FSSAI aur IEC ke liye help lein.')}
 if(path==='/quote')desc=t('Estimate GOAXIS service costs in rupees. Combine registrations and website packages, then print or request a quote.','Registration aur website ka estimate jodein, print karein aur final quote maangein.');
 if(path==='/tools')desc=t('Create printable invoices and calculate GST, profit margin and monthly instalments locally in your browser.','Browser mein invoice banayein aur GST, profit margin aur EMI calculate karein.');
 if(path==='/services')desc=t('Compare prices for GST, FSSAI, IEC, business websites and invoice templates from GOAXIS Consultancy.','GST, FSSAI, IEC, websites aur invoice templates ke GOAXIS rates dekhein.');
 const url=site+link(path);
 const brand={'@type':'Organization','@id':site+'/#organization',name:'GOAXIS Consultancy',url:site+'/',telephone:'+919934946176',email:'contact@goaxis.in'};
 const extra=path==='/'?[brand,{'@type':'WebSite',name:'GOAXIS',url:site+'/',publisher:{'@id':brand['@id']}}]:[{'@type':'BreadcrumbList',itemListElement:[[site+link('/'),'GOAXIS'],...(design?[[site+link('/websites'),'Websites']]:svc?[[site+link('/services'),'Services']]:[]),[url,title]].map(([item,name],i)=>({'@type':'ListItem',position:i+1,name,item}))}];
 return `<!doctype html><html lang="${hi?'hi-Latn':'en-IN'}"><head><meta charset="utf-8"><meta name="theme-color" content="#122442"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><meta property="og:site_name" content="GOAXIS Consultancy"><meta property="og:type" content="website"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | GOAXIS Consultancy</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="en-IN" href="${site+path}"><link rel="alternate" hreflang="hi-Latn" href="${site+'/hi'+(path==='/'?'':path)}"><link rel="alternate" hreflang="x-default" href="${site+path}"><meta property="og:title" content="${esc(title)}"><meta property="og:url" content="${url}"><meta property="og:description" content="${esc(desc)}"><style>${css}</style><script nonce="${nonce}" type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':design||svc&&k!=='udyam'?'Service':path==='/websites'?'CollectionPage':'WebPage',name:title,url,description:desc, ...(design?{serviceType:design.name+' website development',areaServed:'IN',offers:{'@type':'Offer',url,priceSpecification:{'@type':'PriceSpecification',minPrice:design.amount,priceCurrency:'INR'}}}:{}), ...(design||svc&&k!=='udyam'?{provider:{'@type':'Organization',name:'GOAXIS Consultancy'}}:{})})}</script><script nonce="${nonce}" type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':extra})}</script></head><body><a href="#main" class="skip">Skip to content</a><header><nav>${nav('/','GOAXIS<span>.</span>','logo')}${nav('/websites','Websites')}${nav('/services','Services')}${nav('/quote','Quote')}${nav('/tools','Tools')}${nav('/account',t('My account','Mera account'))}<a href="${hi?path:'/hi'+(path==='/'?'':path)}">${hi?'English':'Hinglish'}</a></nav></header><main id="main">${body}</main><footer><p><a href="/website-builder">Website plans</a> · <a href="/documents">Invoice templates</a> · <a href="/business-suite-demo">Live demo</a> · <a href="${link('/')}#contact">Contact</a></p>GOAXIS Consultancy · ${t('Independent business support','Private business support')}<p><a href="mailto:contact@goaxis.in">contact@goaxis.in</a> · <a href="tel:+919934946176">+919934946176</a></p><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/refunds-cancellations">Refunds</a> · <a href="/faq">FAQ</a> · <a href="/pay-now">Pay</a> · ${nav('/services/udyam','Udyam ₹0')}</footer><script nonce="${nonce}">(${client.toString()})(${hi},${JSON.stringify(statuses)})</script></body></html>`
}

export default {async fetch(request,env,ctx){
 const url=new URL(request.url),p=url.pathname,hi=p==='/hi'||p.startsWith('/hi/'),path=hi?p.slice(3)||'/':p;
 if(url.origin!==site)return fail('Unknown domain',404);
 if(p==='/website-search'){const r=json(findDesigns(url.searchParams.get('q')||''));r.headers.set('X-Robots-Tag','noindex');return r}
 if(p.startsWith('/gx-api/')){try{return await portal(request,env,url)}catch{return fail('Unable to process request',500)}}
 if(p==='/api/cashfree/create-order'&&request.method==='POST'){
  let b;try{b=await request.clone().json()}catch{return fail('Invalid order')}
  if(/udyam|msme/i.test(JSON.stringify([b?.package_ids,b?.package_id,b?.purpose])))return fail('Udyam registration is free. Visit '+official);
 }
 if(!['GET','HEAD'].includes(request.method))return fetch(request);
 const redirect=x=>Response.redirect(site+x,301);
 if(p==='/hi/')return redirect('/hi');
 const legacy=['/website-builder','/documents','/faq','/privacy','/terms','/refunds-cancellations','/business-suite-demo'];
 if(p.endsWith('.html')&&legacy.includes(p.slice(0,-5)))return redirect(p.slice(0,-5)+url.search);
 if(p.endsWith('/')&&legacy.includes(p.slice(0,-1)))return redirect(p.slice(0,-1)+url.search);
 if(['/index','/index.html','/home'].includes(p))return redirect('/');
 if(['/services.html','/service','/service.html'].includes(p)){const s=url.searchParams.get('service');return redirect('/services'+(keys.includes(s)?'/'+s:''))}
 if(/^\/pay-now(\.html)?$/.test(p)&&/udyam|msme/i.test(url.searchParams.get('package')||''))return redirect('/services/udyam');
 if(p==='/sitemap.xml'){
 const urls=[...pages,...pages.map(v=>'/hi'+(v==='/'?'':v)),'/website-builder','/documents','/faq','/privacy','/terms','/refunds-cancellations','/business-suite-demo'];
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(v=>'<url><loc>'+site+v+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}})}
 if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /website-search\nDisallow: /api/\nDisallow: /gx-api/\nDisallow: /account\nDisallow: /hi/account\nDisallow: /payment-return\nSitemap: '+site+'/sitemap.xml\n');
 if(pages.includes(path)||path==='/account'){
 const nonce=crypto.randomUUID(),account=path==='/account';
 if(!account&&request.method==='GET')ctx.waitUntil(env.DB.prepare("INSERT INTO gx_views(day,path) VALUES(date('now'),?) ON CONFLICT(day,path) DO UPDATE SET hits=hits+1").bind(p).run().catch(()=>{}));
 const headers=new Headers({'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'; script-src 'nonce-"+nonce+"' https://accounts.google.com/gsi/client; style-src 'self' 'unsafe-inline' https://accounts.google.com; frame-src https://accounts.google.com; connect-src 'self' https://accounts.google.com; img-src 'self' data: https://*.googleusercontent.com"});
 if(account){headers.set('X-Robots-Tag','noindex');headers.set('Set-Cookie',cookie('nonce',nonce,900))}
 return new Response(request.method==='HEAD'?null:render(path,hi,env,nonce),{headers});
 }
 if(p.endsWith('/')&&p!=='/'&&pages.includes(path.slice(0,-1)))return redirect(p.slice(0,-1));
 if(legacy.includes(p)||/^\/(pay-now|terms|privacy|refunds-cancellations)(\.html)?$/.test(p)||p==='/catalog.js'){
 const r=await fetch(request);if(!r.ok||r.status!==200||request.method==='HEAD')return r;
 const h=new Headers(r.headers);for(const v of ['content-length','content-encoding','etag','last-modified'])h.delete(v);
 h.set('Cache-Control','no-store');
 let s=(await r.text()).replace(/\+91[ -]?94719[ -]?90669/g,'+919934946176');
 if(p==='/catalog.js')s=s.replace(/"udyam":\s*\{[^}]*\},/g,'');
 else if(p.startsWith('/privacy'))s=s.replace(/<main[^>]*>/,'$&<p class="container">Google sign-in stores your Google account identifier and email to link new applications. Sessions expire after 8 hours. Uploaded PDFs are encrypted and accessible to you and the account owner. Delete them in your account or contact us for removal. Page counts are aggregated by day and path.</p>');
 else s=s.replace(/<option value="udyam">[^<]*<\/option>/gi,'').replace('For Udyam/MSME, GST','Udyam registration is free on the official government portal. GOAXIS does not provide Udyam registration. For GST');
 if(legacy.includes(p)){
 s=s.replace(/<link rel="canonical"[^>]*>/i,'<link rel="canonical" href="'+site+p+'">')
 .replace(/href="(index|services|privacy|terms|refunds-cancellations|faq|website-builder|business-suite-demo|documents)\.html/g,(_,x)=>'href="/'+(x==='index'?'':x))
 .replace('</head>','<style>@media screen{body{background:linear-gradient(132deg,#e8faf7,#f4f7ff 48%,#eeeaff);background-attachment:fixed}header{box-shadow:0 4px 24px #1224420e}}</style></head>');
 }
 return new Response(s,{headers:h})
 }
 return fetch(request)
}}