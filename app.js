const play = 'https://play.google.com/store/apps/details?id=';
const rows = [
 ['Fresh In A Box','E-commerce','Shoppers can sign in with a social account, fill a basket, pay at checkout and track their order.','Flutter, Firebase, Node.js',play+'com.fiab'],
 ['Friendzone Space','Accommodation','A locally hosted accommodation booking platform with Zonepay integration.','Flutter, APIs'],
 ['Integrity Link','Civic technology','An anonymous reporting app that lets people report corruption and supports public-sector accountability.','Flutter, Firebase',play+'com.integrity.link.tuwajibike'],
 ['Joina Online','Retail & property','A single app for shopping at Joina City, accessing smart parking and managing tenant services.','Android Studio, Spring Boot',play+'com.joina.joinaonline'],
 ['Tumai','Payments','Users can send money locally and pay for utilities, school fees, airtime and vouchers.','Flutter, REST API, Paynow',play+'com.intelliafricasolutions.tumai'],
 ['Impaired Aide','Assistive technology','An assistive application that combines object detection, facial recognition and natural language processing. Recognised with the LADS Africa Best Design & Innovation Project award.','Android Studio, Computer vision, NLP'],
 ['Munch Zimbabwe','Food delivery','Customers can sign in with a social account, order food, pay at checkout and follow delivery progress with tracking and notifications.','Flutter, Firebase, Node.js'],
 ['ZivAi','AI chat','A chat application with response tools and text-to-image generation.','Flutter, Firebase Auth, OpenAI'],
 ['Asambe','Mobility','Ride-hailing and carpooling with ride booking, verified drivers, in-app chat, a wallet, reviews and notifications.','Flutter, Dart, Spring Boot, PostgreSQL, Redis'],
 ['Pfuma POS','Point of sale','A mobile checkout for retailers. Select products, total a sale, calculate cash and change, print receipts and record transactions offline.','', 'https://pfuma.dangwe.net'],
 ['CoreSign Africa','Document workflows','An electronic signature platform for routing documents through approval workflows and collecting signatures.','PHP, REST APIs, PostgreSQL','https://coresign.africa/'],
 ['Airline Booking System','Travel','A flight booking system covering search, reservations, payments and administrator operations.','Django, Python, PostgreSQL'],
 ['School Management System','Education','A student dashboard and administration system that brings attendance records and performance information together.','PHP, SQLite, REST APIs'],
 ['Tenant Management System','Property management','A commercial property system for managing tenants, tracking rent, coordinating maintenance and producing reports.','PHP, PostgreSQL, REST APIs'],
 ['Mwatipedza Village','Community','A community website with an online donation flow powered by Paynow.','WordPress, Paynow','https://mwatipedzavillage.co.zw/']
];
const colors=['#e0e9cf','#e8deed','#deece9','#f5dfcb','#dae8ef','#e8e3f3','#f4e2cf','#e2dcef','#def0e3','#e4eed8','#e4dff4','#e1e9f4','#dcebef','#ede3d9','#e2e8d6'];
const projects=rows.map(([name,category,description,stack,url],index)=>({name,category,description,stack,url,index,slug:name.toLowerCase().replaceAll(' ','-'),platform:index<10?'Mobile':'Web',color:colors[index]}));
const main=document.querySelector('main');
const email='shawntakudzwakanyemba99@gmail.com';
let filter='All';
function card(p,featured=false){
 return `<a class="${featured?'feature':'project'}" href="#work/${p.slug}" style="--tint:${p.color}"><span class="thumb ${p.platform==='Web'?'wide':''}"><img src="assets/p${p.index}.webp" alt=""></span><span><strong>${p.name}</strong><span class="category">${p.category}</span></span></a>`;
}
function home(){return `<div class="page-home"><section class="home"><div><div class="kicker">Software engineer</div><h1>Shawn<br><i>Kanyemba.</i></h1><p class="intro">I build mobile apps and the systems behind them. Based in Harare, my work spans payments, commerce and assistive technology.</p><div class="actions"><a class="btn primary" href="#work">Explore my work</a><a class="btn" href="#contact">Get in touch</a></div></div><button class="portrait" type="button" data-film aria-haspopup="dialog" aria-label="Watch Shawn public speaking."><img src="assets/shawn-portrait.jpg" alt="Shawn Kanyemba standing beside his laptop" fetchpriority="high"><span class="film-caption"><span class="play-disc" aria-hidden="true"></span><span class="watch">Watch Shawn public speaking.</span><span class="runtime">0:13</span></span></button></section><section><div class="sectionline"><h2>Selected work</h2><a class="textlink" href="#work">All 15 projects</a></div><div class="features">${[0,4,10].map(i=>card(projects[i],true)).join('')}</div></section></div>`;}
function work(){return `<section class="page"><div class="kicker">Project index</div><h1>My <i>work.</i></h1><div class="filters" role="group" aria-label="Project type">${[['All',15],['Mobile',10],['Web',5]].map(([f,n])=>`<button data-filter="${f}" aria-pressed="${filter===f}">${f} (${n})</button>`).join('')}</div><div class="grid">${projects.filter(p=>filter==='All'||p.platform===filter).map(p=>card(p)).join('')}</div></section>`;}
function detail(p){return `<section class="page"><a class="textlink" href="#work">Project index</a><div class="detail"><div><p class="kicker" style="margin-top:25px">${p.platform} application · ${p.category}</p><h1>${p.name}</h1><p class="intro">${p.description}</p>${p.stack?`<h2>Technology</h2><div class="tags">${p.stack.split(', ').map(t=>`<span>${t}</span>`).join('')}</div>`:''}<div class="actions">${p.url?`<a class="btn primary" href="${p.url}" target="_blank" rel="noopener">${p.url.startsWith(play)?'View on Google Play':'Visit website'}</a>`:''}<a class="btn" href="#work/${projects[(p.index+1)%projects.length].slug}">Next project</a></div></div><figure style="--tint:${p.color}"><img src="assets/p${p.index}.webp" alt="${p.name} application screenshot"></figure></div></section>`;}
function about(){return `<section class="page"><div class="kicker">Profile & experience</div><h1>About <i>me.</i></h1><div class="bio"><div><p class="intro">I’m Shawn Takudzwa Kanyemba, a Flutter and full-stack developer in Harare. I take applications from the first API integration through testing, store release and production support.</p><h2>Engineering toolkit</h2><p>Flutter and Dart for mobile, Django, Spring Boot and PHP for REST APIs, and Firebase, PostgreSQL and SQLite for data. My payment integrations include EcoCash, Paynow, Stripe and EFT.</p><h2>Application security</h2><p>Secure coding, vulnerability assessment, penetration testing, production hardening and incident response with LogRhythm SIEM.</p><div class="actions"><a class="btn primary" href="assets/cv.pdf" download>Download CV</a><a class="btn" href="assets/portfolio.pdf" download>Portfolio PDF</a></div></div><div><article><div class="micro">2024 – present</div><h2>Cimetrix Solutions</h2><p>Software Developer, Mobile & Backend. Cross-platform apps, payment gateways, offline-first features, REST APIs, store releases and production monitoring.</p></article><article><div class="micro">Aug 2021 – Aug 2023</div><h2>Cicosy / JoinaCity</h2><p>Software Developer Attaché. Contributed to e-commerce, smart parking and property management apps, payment integration, testing and deployment.</p></article><article><div class="micro">Education & recognition</div><h2>Harare Institute of Technology</h2><p>BTech Honours in Software Engineering (2.1) and Certificate in Higher and Tertiary Education (Merit), 2024. LADS Africa Best Design & Innovation Project award.</p><p>National Foundation Certificate in Computer Operations and Packages, 2016.</p></article></div></div></section>`;}
function contact(){return `<section class="page contact"><div><div class="kicker">Contact</div><h1>Get in <i>touch.</i></h1><p class="intro">Have a mobile app, a payment integration or a business system in mind? Tell me what you’re building.</p></div><aside><span class="micro">Email</span><a href="mailto:${email}">${email}</a><span class="micro">Phone</span><a href="tel:+263785984235">+263 785 984 235</a><span class="micro">WhatsApp</span><a href="https://wa.me/263785984235">Message me on WhatsApp</a><span class="micro">Based in</span><p>Harare, Zimbabwe</p></aside></section>`;}
const filmDialog=document.querySelector('#film-dialog');
const filmPlayer=filmDialog.querySelector('video');
main.addEventListener('click',event=>{
 if(!event.target.closest('[data-film]'))return;
 if(!filmPlayer.hasAttribute('src'))filmPlayer.src='assets/shawn-film.mp4';
 filmDialog.showModal();
 filmPlayer.currentTime=0;
 filmPlayer.play().catch(()=>{ /* Native controls remain available. */ });
});
filmDialog.addEventListener('close',()=>filmPlayer.pause());
filmDialog.addEventListener('click',event=>{
 if(event.target===filmDialog)filmDialog.close();
});
function render(focus=false){
 const [route,slug]=location.hash.slice(1).split('/');
 const section=['home','work','about','contact'].includes(route)?route:'home';
 const project=section==='work'&&projects.find(p=>p.slug===slug);
 if(filmDialog.open)filmDialog.close();
 main.innerHTML=project?detail(project):({home,work,about,contact})[section]();
 document.title=(project?.name||section[0].toUpperCase()+section.slice(1))+' · Shawn Kanyemba';
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 if(focus){main.focus({preventScroll:true});window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
 if(route!=='content') showPageIntro(section, focus);
}
main.addEventListener('click',event=>{const b=event.target.closest('[data-filter]');if(!b)return;filter=b.dataset.filter;main.innerHTML=work();main.querySelector('[aria-pressed="true"]').focus({preventScroll:true});});
const intro = document.getElementById('intro-screen');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let introTimer;

function showPageIntro(section, navigating) {
 clearTimeout(introTimer);
 if (intro.open) intro.close();
 if (motionPreference.matches || !intro.showModal) return;
 const initialHome = section === 'home' && !navigating;
 if (initialHome) {
   try {
     if (sessionStorage.getItem('shawn-intro-seen')) return;
     sessionStorage.setItem('shawn-intro-seen', 'yes');
   } catch { /* Storage can be unavailable in private browsing. */ }
 }
 intro.classList.toggle('glass-intro', !initialHome);
 intro.showModal();
 // Restart the artwork if browser history changes during a transition.
 for (const animation of intro.getAnimations({subtree:true})) {
   animation.currentTime = 0;
 }
 introTimer = setTimeout(() => { if (intro.open) intro.close(); }, 2900);
}

motionPreference.addEventListener('change', () => {
 if (motionPreference.matches && intro.open) intro.close();
});
window.addEventListener('hashchange',()=>render(true));
render();
