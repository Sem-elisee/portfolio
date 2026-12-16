(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[`SQL> STARTUP;`,`ORACLE instance started.`,`Database mounted. Database opened.`,`SQL> SELECT name, open_mode FROM v$pdbs;`,`PDB_PROD     READ WRITE`,`RMAN> BACKUP DATABASE PLUS ARCHIVELOG;`,`channel ORA_DISK_1: backup set complete`,`RMAN> RESTORE VALIDATE DATABASE;  -- OK`,`SQL> ALTER TABLESPACE users ADD DATAFILE SIZE 2G;`,`[OK] audit policy enabled`,`$ systemctl status postgresql   active (running)`,`SELECT COUNT(*) FROM sales WHERE status = 'PAID';`,`Power BI > dataset refresh completed`,`GET /api/v1/reports 200 OK  12ms`,`npm run build  ✓ built in 1.2s`,`mongosh> db.stats()  { ok: 1 }`],t=1200,n=2900,r=`cubic-bezier(0.22, 1, 0.36, 1)`,i=`cubic-bezier(0.55, 0, 1, 0.45)`;function a(e,t,n){let r=Math.min(window.devicePixelRatio||1,2),i=window.innerWidth,a=window.innerHeight,o=document.createElement(`canvas`);o.width=i*r,o.height=a*r,o.className=`pointer-events-none absolute inset-0 h-full w-full`,e.querySelector(`#intro-bg`).after(o);let s=o.getContext(`2d`);s.scale(r,r);let c=t.getBoundingClientRect(),l=c.width/400,u=document.createElement(`canvas`);u.width=i,u.height=a;let d=u.getContext(`2d`,{willReadFrequently:!0});d.font=`600 ${210*l}px Geist, Inter, Arial, sans-serif`,d.textAlign=`center`,d.textBaseline=`alphabetic`,d.fillStyle=`#fff`,d.fillText(`S`,c.left+112*l,c.top+185*l),d.fillText(`G`,c.left+290*l,c.top+185*l);let f=d.getImageData(0,0,i,a).data,p=Math.max(2.2,l*2.4),m=[];for(let e=Math.max(c.top,0);e<Math.min(c.bottom,a);e+=p){let t=Math.floor(e);for(let e=Math.max(c.left,0);e<Math.min(c.right,i);e+=p){let r=Math.floor(e);if(f[(t*i+r)*4+3]<128)continue;let o=Math.random()*Math.PI*2,s=Math.max(i,a)*(.45+Math.random()*.6);m.push({tx:r,ty:t,sx:i/2+Math.cos(o)*s,sy:a/2+Math.sin(o)*s,delay:Math.random()*n*.28,dur:n*(.42+Math.random()*.12),size:1.3+Math.random()*1.5,hue:(r-c.left)/c.width})}}let h=(e,t)=>`rgba(${Math.round(56+111*e)},${Math.round(189+-50*e)},${Math.round(248+2*e)},${t})`,g=e=>1-(1-e)**4,_=0,v=performance.now(),y=e=>{let t=e-v;s.clearRect(0,0,i,a),s.globalCompositeOperation=`lighter`;for(let e of m){let n=Math.min(Math.max((t-e.delay)/e.dur,0),1);if(n<=0)continue;let r=g(n),i=(1-r)*120,a=e.sx+(e.tx-e.sx)*r+Math.sin(n*Math.PI)*i*Math.cos(e.hue*6),o=e.sy+(e.ty-e.sy)*r+Math.sin(n*Math.PI)*i*Math.sin(e.hue*6),c=Math.min(n*2.5,1);n<.95&&(s.strokeStyle=h(e.hue,c*.35),s.lineWidth=e.size,s.beginPath(),s.moveTo(a,o),s.lineTo(a-(e.tx-e.sx)*.04*(1-r),o-(e.ty-e.sy)*.04*(1-r)),s.stroke()),s.fillStyle=h(e.hue,c),s.fillRect(a-e.size/2,o-e.size/2,e.size,e.size)}_=requestAnimationFrame(y)};_=requestAnimationFrame(y);let b=o.animate([{opacity:1},{opacity:0}],{duration:700,delay:n+150,fill:`forwards`}),x=()=>{cancelAnimationFrame(_),o.remove()};return b.finished.then(x).catch(x),x}var o=e=>[{transform:`skewX(0) scale(1, 1)`},{transform:`skewX(${-16*e}deg) scale(1.12, 0.9)`},{transform:`skewX(${12*e}deg) scale(0.92, 1.1)`},{transform:`skewX(${-7*e}deg) scale(1.05, 0.96)`},{transform:`skewX(${3*e}deg) scale(0.98, 1.02)`},{transform:`skewX(0) scale(1, 1)`}],s=()=>[{transform:`translateY(0) scale(1, 1) rotate(0)`},{transform:`translateY(0) scale(1.25, 0.72) rotate(0)`,offset:.15,easing:r},{transform:`translateY(-150px) scale(0.85, 1.2) rotate(180deg)`,offset:.5,easing:i},{transform:`translateY(0) scale(1.3, 0.7) rotate(360deg)`,offset:.78,easing:r},{transform:`translateY(0) scale(0.96, 1.04) rotate(360deg)`,offset:.9},{transform:`translateY(0) scale(1, 1) rotate(360deg)`}];function c(){let i=document.getElementById(`intro`);if(!i)return Promise.resolve();if(document.documentElement.classList.contains(`no-intro`))return i.remove(),Promise.resolve();try{sessionStorage.setItem(`sg-intro`,`1`)}catch{}let c=document.getElementById(`intro-logo`),l=document.getElementById(`intro-bg`),u=document.getElementById(`intro-meta`),d=document.getElementById(`intro-log`),f=document.getElementById(`intro-bar`),p=document.getElementById(`intro-role`),m=document.getElementById(`brand-mark`),[h,g]=[...i.querySelectorAll(`.sg-letter`)];for(let e of[h,g])e.style.transformBox=`fill-box`,e.style.transformOrigin=`50% 100%`;document.documentElement.style.overflow=`hidden`,m&&(m.style.opacity=`0`);let _=!1,v=()=>{},y=[],b=(e,t)=>y.push(window.setTimeout(t,e)),x=()=>new Promise(e=>{if(_)return;_=!0,y.forEach(clearTimeout),v(),i.getAnimations({subtree:!0}).forEach(e=>e.finish());for(let e of[h,g])e.setAttribute(`opacity`,`1`);i.style.pointerEvents=`none`;let t=c.getBoundingClientRect(),n=m?.getBoundingClientRect(),a;if(n&&n.width){let e=n.height/(t.height*.62),i=n.left+n.width/2-(t.left+t.width/2),o=n.top+n.height/2-(t.top+t.height*.52);a=[{transform:`translate(0, 0) scale(1)`},{transform:`translate(0, 0) scale(1.12, 0.88)`,offset:.15,easing:r},{transform:`translate(${i}px, ${o}px) scale(${e})`}]}else a=[{transform:`scale(1)`,opacity:1},{transform:`scale(0.2)`,opacity:0}];c.style.transformOrigin=`50% 52%`,c.animate(a,{duration:1e3,easing:`cubic-bezier(0.65, 0, 0.35, 1)`,fill:`forwards`}),u.animate([{opacity:1},{opacity:0}],{duration:300,fill:`forwards`}),l.animate([{opacity:1},{opacity:0}],{duration:800,delay:250,easing:`ease-in-out`,fill:`forwards`}),setTimeout(()=>{document.documentElement.style.overflow=``,e()},450),setTimeout(()=>{m&&(m.style.opacity=`1`,m.parentElement.animate([{transform:`scale(1.35, 0.75)`},{transform:`scale(0.9, 1.12)`},{transform:`scale(1.04, 0.97)`},{transform:`scale(1)`}],{duration:550,easing:`ease-out`})),i.remove()},1e3)});if(window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){for(let e of[h,g])e.setAttribute(`opacity`,`1`);return p.style.opacity=`1`,new Promise(e=>setTimeout(e,600)).then(()=>{i.remove(),m&&(m.style.opacity=`1`),document.documentElement.style.overflow=``})}let S=t=>Array.from({length:120},(n,r)=>`<div class="whitespace-nowrap">${e[(r*7+t)%e.length]}</div>`).join(``);d.innerHTML=`<div class="grid h-full grid-cols-1 gap-8 md:grid-cols-3">
    ${[0,5,11].map((e,t)=>`<div class="overflow-hidden ${t?`hidden md:block`:``}"><div data-track>${S(e)}</div></div>`).join(``)}
  </div>`,d.querySelectorAll(`[data-track]`).forEach((e,t)=>{e.animate([{transform:`translateY(0)`},{transform:`translateY(-${e.scrollHeight-window.innerHeight}px)`}],{duration:n*[1.3,1.6,1.1][t],easing:`linear`,fill:`forwards`})}),f.animate([{width:`0%`},{width:`100%`}],{duration:n,easing:`cubic-bezier(0.3, 0, 0.2, 1)`,fill:`forwards`});let C=Promise.race([document.fonts.load(`600 100px Geist`).then(()=>void 0),new Promise(e=>setTimeout(e,700))]);return new Promise(e=>{let r=()=>{window.removeEventListener(`keydown`,r),x().then(e)};i.addEventListener(`click`,r,{once:!0}),window.addEventListener(`keydown`,r),C.then(()=>{_||(v=a(i,c,t),b(1050,()=>{[h,g].forEach((e,t)=>{e.setAttribute(`opacity`,`1`),e.animate([{opacity:0,transform:`scale(1)`,filter:`brightness(2.2)`},{opacity:1,transform:`scale(1.08, 0.94)`,filter:`brightness(1.6)`,offset:.5},{opacity:1,transform:`scale(1)`,filter:`brightness(1)`}],{duration:650,delay:t*80,easing:`ease-out`,fill:`backwards`})})}),b(1550,()=>{h.animate(o(1),{duration:800,easing:`ease-out`}),g.animate(o(-1),{duration:800,delay:90,easing:`ease-out`})}),b(1700,()=>p.style.opacity=`1`),b(2100,()=>{g.animate(s(),{duration:750}),h.animate(o(-1),{duration:450,delay:480,easing:`ease-out`})}),b(n,r))})})}var l={name:`Sem Elisée Guibe`,firstName:`Sem Elisée`,lastName:`Guibe`,initials:`SG`,title:`Data & Software Engineer`,roles:[`Data Engineer`,`Software Engineer`,`Database Administrator`,`BI Developer`],location:`Abidjan, Côte d'Ivoire`,available:!0,availability:{badge:`À l'écoute de nouvelles opportunités`,short:`À l'écoute d'opportunités`},experience:{value:`+2 ans`,label:`d'expérience professionnelle`},photo:`photo.jpg`,tagline:`Je conçois des systèmes de données fiables et les applications qui les exploitent — de la base Oracle en production jusqu'à l'API, au pipeline et au tableau de bord.`,about:[`Ingénieur Data & Software basé à Abidjan, titulaire d'une Licence en informatique (Génie logiciel) de l'Université de Technologie d'Abidjan. Mon terrain : la donnée en production — sa fiabilité, sa sécurité, sa performance et sa valorisation.`,`Aujourd'hui consultant développement chez Marabu, je conçois des applications métier — Orbit pour le pilotage des plans stratégiques, une application de rapprochement bancaire — et des sites institutionnels comme ceux de GUCE CI et de Moulin Sako.`,`Chez SATI, j'ai accompagné l'administration des bases Oracle de TotalEnergies Côte d'Ivoire, TotalEnergies Guinée et PetroIvoire, préparé les données pour le reporting et développé des API REST qui intègrent ces bases aux applications. À la SOTRA, j'ai mis en place un audit de sécurité des bases et automatisé les sauvegardes RMAN.`,`Côté software, je construis des API et des applications web & mobiles en Node.js, TypeScript et React. Je couvre toute la chaîne : stocker, sécuriser, transformer, exposer et visualiser la donnée.`],email:`guibesem@gmail.com`,phone:`+225 05 03 53 29 67`,linkedin:`https://www.linkedin.com/in/sem-elisee-guibe-994443270/`,github:`https://github.com/Sem-elisee`,cvs:[{label:`Télécharger mon CV`,url:`cv-developpeur.pdf`}]},u={oracle:{name:`Oracle`,logo:`oracle.svg`},sqlserver:{name:`SQL Server`,logo:`sqlserver.svg`},mysql:{name:`MySQL`,logo:`mysql.svg`},postgresql:{name:`PostgreSQL`,logo:`postgresql.svg`},mongodb:{name:`MongoDB`,logo:`mongodb.svg`},powerbi:{name:`Power BI`,logo:`powerbi.svg`},excel:{name:`Excel`,logo:`excel.svg`},tableau:{name:`Tableau`,logo:`tableau.svg`},nodejs:{name:`Node.js`,logo:`nodejs.svg`},express:{name:`Express.js`,logo:`express.svg`,invert:!0},typescript:{name:`TypeScript`,logo:`typescript.svg`},javascript:{name:`JavaScript`,logo:`javascript.svg`},react:{name:`React`,logo:`react.svg`},reactnative:{name:`React Native`,logo:`reactnative.svg`},vite:{name:`Vite`,logo:`vite.svg`},python:{name:`Python`,logo:`python.svg`},html:{name:`HTML5`,logo:`html.svg`},css:{name:`CSS3`,logo:`css.svg`},linux:{name:`Linux`,logo:`linux.svg`},redhat:{name:`Red Hat`,logo:`redhat.png`},ubuntu:{name:`Ubuntu Server`,logo:`ubuntu.svg`},debian:{name:`Debian`,logo:`debian.svg`},windows:{name:`Windows`,logo:`windows.svg`},git:{name:`Git`,logo:`git.svg`},github:{name:`GitHub`,logo:`github.svg`,invert:!0},vscode:{name:`VS Code`,logo:`vscode.svg`}},d=[`oracle`,`sqlserver`,`postgresql`,`mysql`,`mongodb`,`powerbi`,`excel`,`python`,`redhat`,`linux`],f=[{category:`Databases & Reliability`,description:`Installation, administration, sécurité et haute disponibilité.`,techs:[`oracle`,`sqlserver`,`postgresql`,`mysql`,`mongodb`],expertise:[`RMAN`,`Multitenant CDB/PDB`,`Sauvegarde & restauration`,`Audit & sécurité`,`Gestion des accès`,`Supervision`]},{category:`Data & Analytics`,description:`Transformer les données en indicateurs et en décisions.`,techs:[`powerbi`,`excel`,`tableau`],expertise:[`SQL`,`Tableaux de bord KPI`,`Modélisation de rapports`,`DAX`]},{category:`Software Engineering`,description:`API REST et applications web & mobiles.`,techs:[`nodejs`,`express`,`typescript`,`react`,`reactnative`,`vite`,`html`,`css`],expertise:[`REST API`,`Requêtes SQL optimisées`]},{category:`Systems & Tooling`,description:`Environnements serveurs et outils du quotidien.`,techs:[`redhat`,`linux`,`ubuntu`,`debian`,`windows`,`git`,`github`,`vscode`],expertise:[`Oracle Linux`,`Documentation technique`]}],p={sati:{name:`SATI`,fullName:`Société Africaine de Technologie de l'Information`,logo:`sati.png`,url:`https://sati.ci`},sotra:{name:`SOTRA`,fullName:`Société des Transports Abidjanais`,logo:`sotra.png`,url:``},totalenergies:{name:`TotalEnergies`,fullName:`TotalEnergies Côte d'Ivoire & Guinée`,logo:`totalenergies.svg`,url:`https://totalenergies.ci`},petroivoire:{name:`PetroIvoire`,fullName:`PetroIvoire`,logo:`petroivoire.png`,url:`https://petroivoire.com`},marabu:{name:`Marabu`,fullName:`Conseils, Services & Intermédiations`,logo:`marabu.webp`,url:`https://marabu.services`}},m=[{icon:`pipeline`,title:`Data Engineering`,description:`Faire circuler une donnée propre, fiable et exploitable.`,points:[`Extraction & préparation des données (SQL)`,`Nettoyage, contrôle qualité & intégrité`,`Automatisation de traitements techniques`,`Modélisation & conception de schémas`]},{icon:`db`,title:`Database Reliability`,description:`Des bases sécurisées, performantes et toujours disponibles.`,points:[`Oracle Multitenant, SQL Server, PostgreSQL`,`Sauvegarde & restauration RMAN`,`Supervision, performance & incidents`,`Audit, rôles, privilèges & sécurité`]},{icon:`code`,title:`Software Engineering`,description:`Des applications solides, branchées sur des données solides.`,points:[`API REST Node.js / Express / TypeScript`,`Applications web React & Vite`,`Applications mobiles React Native`,`Requêtes SQL optimisées`]},{icon:`chart`,title:`Analytics & BI`,description:`Transformer les données en décisions.`,points:[`Tableaux de bord KPI Power BI`,`Modélisation de rapports & DAX`,`Indicateurs de suivi opérationnel`,`Rapports décisionnels`]}],h=[{company:`marabu`,title:`Consultant développement`,type:`Consultant`,period:`Nov. 2026 — Aujourd'hui`,location:`Abidjan`,bullets:[`Développement d'une application de rapprochement bancaire : comparaison des relevés bancaires et des écritures comptables, identification des écarts.`,`Développement d'Orbit, application de pilotage des plans stratégiques : suivi de l'activité et des indicateurs clés pour l'aide à la décision.`,`Réalisation de sites institutionnels : GUCE CI (avec CMS) et Moulin Sako.`,`Conseil et accompagnement sur les solutions digitales, du recueil du besoin à la mise en œuvre.`],techs:[`react`,`typescript`,`nodejs`,`express`,`mysql`,`vite`]},{company:`sati`,title:`Support Base de données`,type:`CDD`,period:`Déc. 2024 — Nov. 2026`,location:`Abidjan · Sur site`,clients:[`totalenergies`,`petroivoire`],bullets:[`Assistance à l'administration et au support des bases Oracle de TotalEnergies Côte d'Ivoire, TotalEnergies Guinée et PetroIvoire.`,`Installation et configuration de bases Oracle Multitenant (CDB/PDB) : tablespaces, datafiles, utilisateurs, rôles et privilèges.`,`Contrôle quotidien de l'intégrité, de la disponibilité et du bon fonctionnement des bases des différentes applications.`,`Diagnostic d'incidents (alertes Oracle, SQL, RMAN) et résolution des incidents techniques sur les stations.`,`Optimisation des performances et amélioration de la disponibilité des systèmes.`,`Extraction, nettoyage et préparation des données ; production de rapports décisionnels et d'indicateurs de suivi.`,`Développement d'API REST, intégration des bases aux applications et automatisation de tâches techniques.`],techs:[`oracle`,`mysql`,`powerbi`,`nodejs`,`typescript`]},{company:`sotra`,title:`Assistant DBA & Développeur`,type:`Stage`,period:`Févr. 2024 — Juil. 2024`,location:`Siège, Abidjan`,bullets:[`Installation, configuration et administration des SGBD : Oracle, MySQL, SQL Server, PostgreSQL et MongoDB.`,`Mise en place d'un audit des bases de données : utilisateurs, rôles, privilèges et contrôle des accès.`,`Automatisation des sauvegardes et restaurations (Oracle RMAN).`,`Supervision : performances, disponibilité, espace disque et ressources système sous Linux Red Hat et Windows.`,`Développement d'applications web et mobiles et d'API REST (Node.js, Express, TypeScript, React, React Native, Vite).`,`Analyse des données avec SQL et Power BI : rapports et tableaux de bord.`],techs:[`oracle`,`sqlserver`,`postgresql`,`mongodb`,`redhat`,`nodejs`,`react`,`powerbi`]}],g=[{title:`Orbit`,description:`Plateforme de gestion et de pilotage des plans stratégiques : des axes aux activités, saisies validées en circuit et tableaux de bord consolidés. Accès sur compte.`,techs:[`react`,`typescript`,`nodejs`,`express`,`mysql`],tags:[`Pilotage`,`Full-stack`,`Tableaux de bord`],company:`marabu`,demo:`https://orbit.marabu.services/`,image:`projets/orbit.webp`},{title:`Site GUCE CI`,description:`Site du Guichet Unique du Commerce Extérieur de Côte d'Ivoire, bilingue français / anglais, avec un espace d'administration des contenus (CMS). Version de test en ligne.`,techs:[`react`,`typescript`,`vite`,`nodejs`,`express`],tags:[`Site institutionnel`,`CMS`,`Bilingue`],company:`marabu`,demo:`https://sem-elisee.github.io/guce-site-test/`,image:`projets/guce.webp`},{title:`Site Moulin Sako`,description:`Site institutionnel de Moulin Sako Côte d'Ivoire, acteur de l'industrie meunière : page animée au défilement, adaptée au mobile.`,techs:[`react`,`typescript`,`vite`],tags:[`Site institutionnel`,`Animations`],company:`marabu`,demo:`https://moulinsako.com/`,image:`projets/moulin-sako.webp`},{title:`Rapprochement bancaire`,description:`Application qui compare les relevés bancaires et les écritures comptables pour identifier les écarts.`,techs:[],tags:[`Finance`,`Application métier`],company:`marabu`},{title:`Support Oracle multi-pays`,description:`Administration et support quotidien des bases Oracle de TotalEnergies CI, TotalEnergies Guinée et PetroIvoire.`,techs:[`oracle`],tags:[`Multitenant`,`Production`,`Incidents`],company:`sati`},{title:`Audit de sécurité des bases`,description:`Traçabilité des accès et des modifications sensibles, gestion des rôles et privilèges.`,techs:[`oracle`,`sqlserver`],tags:[`Audit`,`Sécurité`],company:`sotra`},{title:`Automatisation des sauvegardes`,description:`Sauvegardes et restaurations automatisées avec RMAN pour garantir la continuité de service.`,techs:[`oracle`,`redhat`],tags:[`RMAN`,`Backup & Recovery`],company:`sotra`},{title:`Supervision & monitoring`,description:`Surveillance des performances, de la disponibilité et des ressources des SGBD sous Linux et Windows.`,techs:[`redhat`,`windows`,`postgresql`],tags:[`Monitoring`,`Performance`],company:`sotra`},{title:`Rapports décisionnels Power BI`,description:`Extraction, nettoyage et modélisation des données pour des tableaux de bord KPI d'aide à la décision.`,techs:[`powerbi`,`excel`],tags:[`SQL`,`DAX`,`KPI`],company:`sati`},{title:`Applications & API REST`,description:`Applications web et mobiles et API REST, avec conception des bases et requêtes SQL optimisées.`,techs:[`nodejs`,`express`,`typescript`,`react`,`reactnative`],tags:[`Full-stack`],company:`sotra`}],_=[{degree:`Licence en informatique — Génie logiciel`,school:`Université de Technologie d'Abidjan`,period:`2020 — 2023`,note:`Algorithmique, structures de données, développement logiciel et systèmes.`},{degree:`Baccalauréat`,school:`Lycée Municipal d'Abobo`,period:`2019 — 2020`,note:``}],v=[{name:`Français`,level:`Langue maternelle`,percent:100},{name:`Anglais`,level:`Niveau B1 / B2`,percent:65}],y=`modulepreload`,b=function(e,t){return new URL(e,t).href},x={},S=function(e){return e.pathname.endsWith(`.css`)},C=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},w=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=b(t,n);let r=s(t),i=S(r);return C(x,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:y,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},T=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,ee=window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,E=(e,t=`size-5`)=>`<svg viewBox="0 0 24 24" class="${t}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,D={linkedin:`<svg viewBox="0 0 24 24" class="size-[18px]" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>`,github:`<svg viewBox="0 0 24 24" class="size-[18px]" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3"/></svg>`,mail:E(`<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>`,`size-[18px]`),phone:E(`<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>`,`size-[18px]`),arrow:E(`<path d="M5 12h14m-6-6 6 6-6 6"/>`,`size-4`),arrowUpRight:E(`<path d="M7 17 17 7M7 7h10v10"/>`,`size-5`),download:E(`<path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>`,`size-4`),copy:E(`<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`,`size-4`),pin:E(`<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>`,`size-4`),menu:E(`<path d="M4 8h16M4 16h16"/>`,`size-6`),close:E(`<path d="M6 6l12 12M18 6 6 18"/>`,`size-6`),pipeline:E(`<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7.5 6h9M6.3 8.2l4.4 7.6M17.7 8.2l-4.4 7.6"/>`,`size-6`),db:E(`<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>`,`size-6`),chart:E(`<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V8M17 16v-3"/>`,`size-6`),code:E(`<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>`,`size-6`),grad:E(`<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>`),lang:E(`<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>`)},O=(e,t=`size-6`)=>`<img src="logos/tech/${u[e].logo}" alt="${u[e].name}" title="${u[e].name}" loading="lazy" class="${t} object-contain" />`,k=(e,t=`size-9`,n=`p-1.5`,r=``)=>`<span class="${t} ${n} ${r} grid shrink-0 place-items-center rounded-[10px] bg-white shadow-lg shadow-black/30">${O(e,`h-full w-full`)}</span>`,A=(e,t=`h-14 w-24`,n=`p-2`)=>`<div class="${t} ${n} flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-lg shadow-black/30">
    <img src="logos/companies/${p[e].logo}" alt="Logo ${p[e].name}" loading="lazy" class="h-full w-full object-contain" />
  </div>`,j=(e,t,n,r=``)=>`
  <div class="section-head relative mb-10 grid gap-6 sm:mb-14 lg:grid-cols-[1.3fr_1fr] lg:items-end">
    <span class="ghost-word" aria-hidden="true">${t}</span>
    <div class="relative">
      <p class="eyebrow reveal flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-dim">
        <span class="text-sky">${e}</span><span class="h-px w-8 bg-line-2"></span><span>${t}</span>
      </p>
      <h2 class="reveal mt-6 font-display text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-fg sm:text-6xl">
        ${n.map((e,t)=>`<span class="line"><span class="line-inner" style="--ld:${t*110}ms">${e}</span></span>`).join(``)}
      </h2>
    </div>
    ${r?`<p class="subtitle reveal relative max-w-md text-base leading-relaxed text-muted lg:justify-self-end lg:pb-2">${r}</p>`:``}
  </div>`,M=4,N=(e,t)=>`<ul class="${t} space-y-3.5 text-muted">
    ${e.map(e=>`<li class="flex gap-4 leading-relaxed"><span class="mt-[0.7em] h-px w-3 shrink-0 bg-sky/70"></span>${e}</li>`).join(``)}
  </ul>`,P=e=>`<span class="rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-xs text-muted">${e}</span>`,F=(e,t,n=``)=>`<a href="${e}" class="magnetic group inline-flex items-center gap-2.5 rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-white ${n}">${t}<span class="transition-transform group-hover:translate-x-0.5">${D.arrow}</span></a>`,I=(e,t,n=``,r=``)=>`<a href="${e}" ${r} class="magnetic inline-flex items-center gap-2.5 rounded-full border border-line-2 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-fg backdrop-blur transition hover:border-white/30 hover:bg-white/[0.07]">${n}${t}</a>`,L=[{id:`about`,label:`Profil`},{id:`expertise`,label:`Expertise`},{id:`stack`,label:`Stack`},{id:`experience`,label:`Parcours`},{id:`projects`,label:`Réalisations`},{id:`education`,label:`Formation`}],R=`tel:${l.phone.replace(/\s/g,``)}`,te=[{href:l.linkedin,icon:D.linkedin,label:`LinkedIn`},{href:l.github,icon:D.github,label:`GitHub`},{href:`mailto:${l.email}`,icon:D.mail,label:`Email`},{href:R,icon:D.phone,label:`Téléphone`}].filter(e=>e.href).map(e=>`<a href="${e.href}" ${e.href.startsWith(`http`)?`target="_blank" rel="noopener"`:``} aria-label="${e.label}" title="${e.label}" class="grid size-11 place-items-center rounded-full border border-line bg-white/[0.03] text-muted transition hover:-translate-y-0.5 hover:border-white/25 hover:text-fg">${e.icon}</a>`).join(``),z=l.cvs.map(e=>I(e.url,e.label,D.download,`download`)).join(``),B=(e=>e.map(e=>`<div class="flex shrink-0 items-center gap-3.5 px-8">
      ${k(e,`size-10`,`p-2`)}<span class="whitespace-nowrap font-display text-xl font-medium tracking-tight text-fg/70">${u[e].name}</span>
    </div>`).join(``))(d),V=g.filter(e=>e.image),ne=g.filter(e=>!e.image);document.querySelector(`#app`).innerHTML=`
<div id="bg-3d" aria-hidden="true"></div>
<div class="bg-aura" aria-hidden="true"></div>
<div class="bg-vignette" aria-hidden="true"></div>
<div class="grain" aria-hidden="true"></div>

<a href="#about" class="skip-link">Aller au contenu</a>

<header class="fixed inset-x-0 top-0 z-50 px-3 sm:px-6">
  <div id="top-bar" class="mx-auto mt-4 flex h-16 max-w-7xl items-center justify-between gap-4 rounded-full border border-transparent pl-3 pr-2.5 transition-all duration-500 sm:pl-4">
    <a href="#top" aria-label="${l.name} — retour à l'accueil" class="flex items-center gap-3">
      <span class="relative grid size-9 place-items-center rounded-xl border border-line-2 bg-white/[0.04] font-display text-sm font-semibold backdrop-blur"><span id="brand-mark" class="text-gradient">${l.initials}</span></span>
      <span class="hidden leading-tight sm:block">
        <span class="block text-sm font-medium text-fg">${l.name}</span>
        <span class="block font-mono text-[10px] uppercase tracking-[0.2em] text-dim">${l.title}</span>
      </span>
    </a>
    <nav aria-label="Navigation principale" class="glass hidden items-center gap-1 rounded-full p-1 lg:flex">
      ${L.map(e=>`<a href="#${e.id}" data-nav="${e.id}" class="rounded-full px-4 py-2 text-[13px] text-muted transition hover:text-fg">${e.label}</a>`).join(``)}
    </nav>
    <div class="flex items-center gap-2 sm:gap-4">
      <span class="hidden whitespace-nowrap font-mono text-[11px] text-dim 2xl:inline">Abidjan · <span id="clock">--:--</span> GMT</span>
      <a href="#contact" class="magnetic inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-fg px-5 text-[13px] font-medium text-ink transition hover:bg-white">Me contacter</a>
      <button id="menu-btn" class="glass grid size-11 place-items-center rounded-full text-fg lg:hidden" aria-label="Menu" aria-controls="mobile-menu" aria-expanded="false">${D.menu}</button>
    </div>
  </div>
  <nav id="mobile-menu" aria-label="Navigation mobile" class="menu-panel mx-auto mt-2 hidden max-h-[calc(100svh-6.5rem)] max-w-5xl overflow-y-auto rounded-3xl p-3 lg:hidden">
    ${[...L,{id:`contact`,label:`Contact`}].map(e=>`<a href="#${e.id}" data-nav="${e.id}" class="block rounded-2xl px-4 py-3 text-muted hover:bg-white/5 hover:text-fg">${e.label}</a>`).join(``)}
  </nav>
</header>

<main class="relative z-10">
  <!-- HERO -->
  <section id="top" data-shape="0" class="relative flex min-h-[100svh] flex-col justify-center pb-10 pt-28">
    <div id="hero-inner" class="mx-auto w-full max-w-7xl px-5 sm:px-8">
      <div class="reveal flex flex-wrap items-center gap-4">
        <img src="${l.photo}" alt="" class="size-12 rounded-full object-cover ring-1 ring-white/20" />
        <div class="leading-tight">
          <p class="font-medium text-fg">${l.name}</p>
          <p class="mt-0.5 flex items-center gap-1.5 text-sm text-dim">${D.pin}${l.location}</p>
        </div>
        ${l.available?`<span class="glass ml-1 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-fg/90">
                <span class="relative flex size-2"><span class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex size-2 rounded-full bg-emerald-400"></span></span>
                ${l.availability.badge}
              </span>`:``}
      </div>

      <h1 class="mt-8 font-display text-[clamp(3.2rem,min(10vw,12svh),9rem)] font-semibold leading-[0.9] tracking-[-0.06em] text-fg" aria-label="${l.title}">
        <span class="line"><span class="line-inner">Data &amp;</span></span>
        <span class="line"><span class="line-inner" style="--ld:110ms">Software</span></span>
        <span class="line"><span class="line-inner serif-accent text-gradient pb-[0.14em] pr-[0.12em] text-[1.08em]" style="--ld:220ms">Engineer.</span></span>
      </h1>

      <div class="mt-5 max-w-2xl">
        <p class="reveal text-lg leading-relaxed text-muted sm:text-xl">${l.tagline}</p>
        <p class="reveal mt-5 font-mono text-[13px] text-dim">
          <span class="text-teal">sem@abidjan</span>:<span class="text-sky">~</span>$ whoami --role
          <span class="mt-1 block text-fg sm:mt-0 sm:inline"><span class="text-dim sm:hidden">→ </span><span id="typed" class="cursor">${l.roles[0]}</span></span>
        </p>
        <div class="reveal mt-7 flex flex-wrap items-center gap-3">
          ${F(`#contact`,`Me contacter`)}
          ${I(`#projects`,`Voir mes réalisations`)}
          ${z}
        </div>
      </div>
    </div>

  </section>

  <!-- MARQUEE -->
  <section class="border-y border-line bg-ink/40 py-8 backdrop-blur-sm" aria-label="Technologies">
    <div class="marquee overflow-hidden">
      <div class="marquee-track flex w-max">${B}${B}</div>
    </div>
  </section>

  <!-- ABOUT -->
  <section id="about" data-shape="1" class="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
    ${j(`01`,`Profil`,[`De la base de données`,`à la <span class="serif-accent text-gradient">décision.</span>`])}
    <div class="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <div class="reveal [perspective:1200px]">
        <div id="photo-card" class="glass relative overflow-hidden rounded-[2rem] p-3 transition-transform duration-300 ease-out will-change-transform">
          <span class="block overflow-hidden rounded-[1.5rem]"><img src="${l.photo}" alt="Photo de ${l.name}" width="800" height="800" class="aspect-[4/5] w-full object-cover" /></span>
          <div class="absolute right-6 top-6 rounded-2xl border border-white/10 bg-ink/75 px-4 py-3 text-left backdrop-blur-md">
            <p class="font-display text-3xl font-semibold leading-none tracking-[-0.04em] text-gradient">${l.experience.value}</p>
            <p class="mt-1.5 text-xs leading-tight text-muted">${l.experience.label}</p>
          </div>
          <div class="absolute inset-x-6 bottom-6 flex items-center justify-between rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 backdrop-blur-md">
            <div>
              <p class="font-medium text-fg">${l.name}</p>
              <p class="font-mono text-[11px] text-dim">${l.title}</p>
            </div>
            <div class="flex -space-x-2">
              ${[`oracle`,`powerbi`,`typescript`].map(e=>k(e,`size-8`,`p-1.5`,`rounded-full ring-2 ring-ink`)).join(``)}
            </div>
          </div>
        </div>
      </div>
      <div class="flex flex-col justify-between gap-12">
        <div id="about-text" class="space-y-6 text-lg leading-relaxed text-muted">
          ${l.about.map((e,t)=>`<p class="reveal ${t===0?`text-xl text-fg/90 sm:text-2xl sm:leading-snug`:``}">${e}</p>`).join(``)}
        </div>
        <dl class="reveal grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          ${[[`Rôle`,l.title],[`Expérience`,`${l.experience.value} en production`],[`Localisation`,l.location],[`Langues`,v.map(e=>e.name).join(` · `)],[`Email`,`<a href="mailto:${l.email}" class="hover:text-sky">${l.email}</a>`],[`Disponibilité`,l.available?`<span class="text-emerald-400">${l.availability.short}</span>`:`Sur demande`]].map(([e,t])=>`<div class="bg-ink-2/90 px-5 py-4"><dt class="font-mono text-[11px] uppercase tracking-widest text-dim">${e}</dt><dd class="mt-1.5 text-sm text-fg">${t}</dd></div>`).join(``)}
        </dl>
      </div>
    </div>
  </section>

  <!-- EXPERTISE -->
  <section id="expertise" data-shape="1" class="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
    ${j(`02`,`Expertise`,[`Quatre disciplines,`,`<span class="serif-accent text-gradient">une seule</span> chaîne de valeur.`],`Je relie l'infrastructure de données, le développement logiciel et l'analyse — pour que la donnée soit fiable à la source et utile à l'arrivée.`)}
    <div id="services-pin">
    <div id="services-track" class="grid gap-5 md:grid-cols-2">
      ${m.map((e,t)=>`<article class="reveal glass card-glow group rounded-3xl p-8 sm:p-10 hover:-translate-y-1">
            <div class="flex items-start justify-between">
              <span class="grid size-14 place-items-center rounded-2xl border border-line-2 bg-gradient-to-br from-sky/15 to-violet/15 text-sky transition group-hover:text-fg">${D[e.icon]}</span>
              <span class="font-mono text-xs text-dim">0${t+1}</span>
            </div>
            <h3 class="mt-10 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">${e.title}</h3>
            <p class="mt-2 text-muted">${e.description}</p>
            <ul class="mt-8 grid gap-3 border-t border-line pt-6 text-sm text-fg/80">
              ${e.points.map(e=>`<li class="flex items-center gap-3"><span class="h-px w-4 shrink-0 bg-sky/70"></span>${e}</li>`).join(``)}
            </ul>
          </article>`).join(``)}
    </div>
    <div class="services-bar" aria-hidden="true"><div id="services-progress" class="bg-gradient-accent h-full origin-left"></div></div>
    </div>
  </section>

  <!-- STACK -->
  <section id="stack" data-shape="2" class="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
    ${j(`03`,`Stack technique`,[`Les outils de`,`la <span class="serif-accent text-gradient">production.</span>`],`Les technologies que j'utilise au quotidien, en environnement réel, chez des clients exigeants.`)}
    <div class="glass overflow-hidden rounded-3xl">
      ${f.map((e,t)=>`<div class="stack-row reveal grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] ${t?`border-t border-line`:``}">
            <div>
              <p class="font-mono text-xs text-dim">0${t+1}</p>
              <h3 class="mt-3 font-display text-2xl font-semibold tracking-tight text-fg">${e.category}</h3>
              <p class="mt-2 text-sm text-muted">${e.description}</p>
              <div class="mt-5 flex flex-wrap gap-2">${e.expertise.map(P).join(``)}</div>
            </div>
            <div class="grid grid-cols-2 gap-3 self-center sm:grid-cols-4">
              ${e.techs.map(e=>`<div class="group flex items-center gap-3 rounded-2xl border border-line bg-white/[0.02] p-3 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05]">
                    ${k(e,`size-10`,`p-2`,`transition group-hover:scale-105`)}
                    <span class="text-sm text-fg/85">${u[e].name}</span>
                  </div>`).join(``)}
            </div>
          </div>`).join(``)}
    </div>
  </section>

  <!-- EXPERIENCE -->
  <section id="experience" data-shape="2" class="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
    ${j(`04`,`Parcours`,[`Expérience`,`<span class="serif-accent text-gradient">professionnelle.</span>`])}
    <div id="timeline" class="relative pl-8 sm:pl-14">
      <div class="absolute bottom-0 left-0 top-0 w-px bg-line"></div>
      <div id="timeline-fill" class="timeline-fill absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-sky via-violet to-transparent"></div>
      <div class="space-y-10">
        ${h.map(e=>{let t=p[e.company];return`<article class="reveal relative grid gap-8 lg:grid-cols-[260px_1fr]">
              <span class="absolute -left-8 top-2 size-3 -translate-x-1/2 rounded-full bg-sky shadow-[0_0_0_6px_rgb(56_189_248/0.15),0_0_24px_rgb(56_189_248/0.8)] sm:-left-14"></span>
              <div class="lg:sticky lg:top-28 lg:self-start">
                <p class="font-mono text-xs uppercase tracking-widest text-sky">${e.period}</p>
                <div class="mt-5">${A(e.company,`h-16 w-32`,`p-2.5`)}</div>
                <p class="mt-5 font-display text-xl font-semibold text-fg">${t.url?`<a href="${t.url}" target="_blank" rel="noopener" class="transition-colors hover:text-sky">${t.name}</a>`:t.name}</p>
                <p class="mt-1 text-sm leading-relaxed text-dim">${t.fullName}</p>
                <p class="mt-4 flex flex-wrap gap-2">${P(e.type)}${P(e.location)}</p>
              </div>
              <div class="glass card-glow rounded-3xl p-7 sm:p-10">
                <h3 class="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">${e.title}</h3>
                ${e.clients?`<div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl border border-line bg-white/[0.02] p-4">
                        <p class="w-full font-mono text-[11px] uppercase tracking-widest text-dim">Clients accompagnés</p>
                        ${e.clients.map(e=>`<div class="flex items-center gap-3">${A(e,`h-11 w-20`,`p-1.5`)}<span class="text-sm text-fg/85">${p[e].fullName}</span></div>`).join(``)}
                      </div>`:``}
                ${N(e.bullets.slice(0,M),`mt-7`)}
                ${e.bullets.length>M?`<details class="more mt-4">
                        <summary class="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium text-sky hover:text-fg"><span class="more-open">Voir les ${e.bullets.length-M} autres missions</span><span class="more-close">Réduire</span></summary>
                        ${N(e.bullets.slice(M),`mt-3`)}
                      </details>`:``}
                ${e.techs.length?`<div class="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
                  ${e.techs.map(e=>`<span class="flex items-center gap-2 rounded-full border border-line bg-white/[0.03] py-1 pl-1 pr-3.5 text-xs text-fg/80">${k(e,`size-6`,`p-1`,`rounded-full`)}${u[e].name}</span>`).join(``)}
                </div>`:``}
              </div>
            </article>`}).join(``)}
      </div>
    </div>
  </section>

  <!-- PROJECTS -->
  <section id="projects" data-shape="2" class="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
    ${j(`05`,`Réalisations`,[`Projets &amp;`,`<span class="serif-accent text-gradient">missions clés.</span>`],`Applications métier, sites web et missions sur les bases de données.`)}
    <div class="mb-14 space-y-14 sm:mb-20 sm:space-y-20">
      ${V.map((e,t)=>`<article class="feature reveal grid items-center gap-7 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
            <a href="${e.demo}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true" class="feature-shot glass group block rounded-3xl p-2 sm:p-3 ${t%2?`lg:order-2`:``}">
              <span class="block aspect-[16/10] overflow-hidden rounded-2xl"><img src="${e.image}" alt="" width="1440" height="900" loading="lazy" class="h-full w-full object-cover object-top" /></span>
            </a>
            <div class="feature-text">
              <p class="font-mono text-sm text-dim">${String(t+1).padStart(2,`0`)}</p>
              <h3 class="mt-3 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">${e.title}</h3>
              ${e.company?`<p class="mt-2 text-sm text-dim">Réalisé chez <span class="text-fg/80">${p[e.company].name}</span></p>`:``}
              <p class="mt-4 leading-relaxed text-muted">${e.description}</p>
              <div class="mt-5 flex flex-wrap gap-2">${e.tags.map(P).join(``)}</div>
              <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
                <div class="flex -space-x-2">${e.techs.map(e=>k(e,`size-10`,`p-2`,`rounded-full ring-2 ring-ink-2`)).join(``)}</div>
                <a href="${e.demo}" target="_blank" rel="noopener" aria-label="Voir le site : ${e.title}" class="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-sky transition hover:text-fg">Voir le site${D.arrowUpRight}</a>
              </div>
            </div>
          </article>`).join(``)}
    </div>
    <div class="glass rounded-3xl px-2 py-2 sm:px-4">
      ${ne.map((e,t)=>{let n=e.demo||e.repo,r=n?`a`:`div`;return`<${r} ${n?`href="${n}" target="_blank" rel="noopener"`:``} class="reveal project-row relative grid gap-5 px-4 py-8 sm:px-6 md:grid-cols-[64px_1.1fr_1.2fr_auto] md:items-center md:gap-8 ${t?`border-t border-line`:``}">
            <span class="font-mono text-sm text-dim">${String(V.length+t+1).padStart(2,`0`)}</span>
            <div>
              <h3 class="font-display text-2xl font-semibold tracking-tight text-fg">${e.title}</h3>
              ${e.company?`<p class="mt-1.5 text-sm text-dim">Réalisé chez <span class="text-fg/80">${p[e.company].name}</span></p>`:``}
            </div>
            <div>
              <p class="text-sm leading-relaxed text-muted">${e.description}</p>
              <div class="mt-4 flex flex-wrap gap-2">${e.tags.map(P).join(``)}</div>
            </div>
            <div class="flex items-center gap-4 md:justify-end">
              <div class="flex -space-x-2">${e.techs.map(e=>k(e,`size-10`,`p-2`,`rounded-full ring-2 ring-ink-2`)).join(``)}</div>
              ${n?`<span class="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-sky">Voir le site${D.arrowUpRight}</span>`:``}
            </div>
          </${r}>`}).join(``)}
    </div>
  </section>

  <!-- EDUCATION -->
  <section id="education" data-shape="2" class="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
    ${j(`06`,`Formation`,[`Formation`,`& <span class="serif-accent text-gradient">langues.</span>`])}
    <div class="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <div class="space-y-5">
        ${_.map(e=>`<div class="edu-card reveal glass card-glow flex gap-6 rounded-3xl p-7 sm:p-9">
              <span class="grid size-12 shrink-0 place-items-center rounded-2xl border border-line-2 bg-gradient-to-br from-sky/15 to-violet/15 text-sky">${D.grad}</span>
              <div>
                <p class="font-mono text-xs text-sky">${e.period}</p>
                <p class="mt-2 font-display text-xl font-semibold tracking-tight text-fg">${e.degree}</p>
                <p class="mt-1 text-fg/70">${e.school}</p>
                ${e.note?`<p class="mt-3 text-sm text-muted">${e.note}</p>`:``}
              </div>
            </div>`).join(``)}
      </div>
      <div class="edu-card edu-lang reveal glass rounded-3xl p-7 sm:p-9">
        <div class="flex items-center gap-4">
          <span class="grid size-12 place-items-center rounded-2xl border border-line-2 bg-gradient-to-br from-sky/15 to-violet/15 text-sky">${D.lang}</span>
          <h3 class="font-display text-xl font-semibold text-fg">Langues</h3>
        </div>
        <div class="mt-9 space-y-8">
          ${v.map(e=>`<div>
                <div class="mb-3 flex items-baseline justify-between"><span class="text-fg">${e.name}</span><span class="font-mono text-xs text-dim">${e.level}</span></div>
                <div class="h-1 rounded-full bg-white/[0.06]"><div class="lang-bar bg-gradient-accent h-full rounded-full shadow-[0_0_16px_rgb(56_189_248/0.6)]" style="--w:${e.percent}%"></div></div>
              </div>`).join(``)}
        </div>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact" data-shape="3" class="relative scroll-mt-24 px-5 pb-16 pt-20 sm:px-8 sm:pt-28">
    <div id="contact-inner" class="mx-auto max-w-5xl text-center">
      <p class="reveal flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-dim">
        <span class="text-sky">07</span><span class="h-px w-8 bg-line-2"></span>Contact
      </p>
      <h2 class="reveal mt-8 font-display text-[clamp(2.6rem,7.5vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-fg">
        <span class="line"><span class="line-inner">Parlons de votre</span></span>
        <span class="line"><span class="line-inner" style="--ld:110ms">prochain projet <span class="serif-accent text-gradient pr-[0.1em]">data.</span></span></span>
      </h2>
      <p class="reveal mx-auto mt-8 max-w-xl text-lg text-muted">Un poste de Data / Software Engineer, une base critique à fiabiliser ou une application à construire ? Je vous réponds rapidement.</p>

      <div class="reveal mt-12 flex flex-col items-center gap-4">
        <div class="flex items-center gap-2">
          <a href="mailto:${l.email}" class="group relative font-display text-2xl font-medium tracking-tight text-fg sm:text-4xl">
            ${l.email}
            <span class="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gradient-accent transition-transform duration-500 group-hover:scale-x-100"></span>
          </a>
          <button id="copy-email" class="glass grid size-11 place-items-center rounded-full text-muted transition hover:text-fg" aria-label="Copier l'adresse email" title="Copier">${D.copy}</button>
        </div>
        <p id="copy-feedback" class="h-4 font-mono text-xs text-emerald-400 opacity-0 transition-opacity" aria-live="polite">Adresse copiée ✓</p>
      </div>

      <div class="reveal mt-8 flex flex-wrap justify-center gap-3">
        ${F(`mailto:${l.email}`,`M'écrire`)}
        ${I(R,l.phone,D.phone)}
        ${I(l.linkedin,`LinkedIn`,D.linkedin,`target="_blank" rel="noopener"`)}
      </div>
      <div class="reveal mt-3 flex flex-wrap justify-center gap-3">${z}</div>
    </div>

    <footer class="mx-auto mt-24 flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-line pt-8 sm:flex-row">
      <div class="text-center sm:text-left">
        <p class="text-sm text-fg">${l.name} <span class="text-dim">— ${l.title}</span></p>
        <p class="mt-1 font-mono text-[11px] text-dim">© ${new Date().getFullYear()} · ${l.location}</p>
      </div>
      <div class="flex gap-2.5">${te}</div>
    </footer>
  </section>
</main>

<a href="#top" id="to-top" aria-label="Retour en haut" class="glass pointer-events-none fixed bottom-6 right-6 z-40 grid size-12 place-items-center rounded-full text-fg opacity-0 transition">${E(`<path d="m18 15-6-6-6 6"/>`)}</a>
`;var H=document.getElementById(`bg-3d`);w(()=>import(`./three-scenes-BACXFRxA.js`).then(e=>e.backgroundScene(H)),[],import.meta.url).catch(()=>H.remove());var U=document.getElementById(`top-bar`),W=document.getElementById(`to-top`),G=document.createElement(`div`);G.id=`scroll-progress`,document.body.appendChild(G);var K=()=>{let e=window.scrollY,t=e>30;U.classList.toggle(`bar-solid`,t),U.classList.toggle(`rounded-full`,t);let n=e>900;W.classList.toggle(`opacity-0`,!n),W.classList.toggle(`pointer-events-none`,!n);let r=document.documentElement.scrollHeight-window.innerHeight;G.style.transform=`scaleX(${r>0?e/r:0})`,ae()},re=document.getElementById(`timeline`),ie=document.getElementById(`timeline-fill`);function ae(){let e=re.getBoundingClientRect(),t=(window.innerHeight*.6-e.top)/e.height;ie.style.setProperty(`--p`,String(Math.min(Math.max(t,0),1)))}window.addEventListener(`scroll`,K,{passive:!0}),K();var q=document.getElementById(`menu-btn`),J=document.getElementById(`mobile-menu`),Y=e=>{J.classList.toggle(`hidden`,!e),q.setAttribute(`aria-expanded`,String(e)),q.setAttribute(`aria-label`,e?`Fermer le menu`:`Menu`),q.innerHTML=e?D.close:D.menu};q.addEventListener(`click`,()=>Y(J.classList.contains(`hidden`))),J.querySelectorAll(`a`).forEach(e=>e.addEventListener(`click`,()=>Y(!1))),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&!J.classList.contains(`hidden`)&&(Y(!1),q.focus())}),document.addEventListener(`click`,e=>{!J.classList.contains(`hidden`)&&!e.target.closest(`header`)&&Y(!1)});var oe=document.getElementById(`clock`),se=new Intl.DateTimeFormat(`fr-FR`,{hour:`2-digit`,minute:`2-digit`,timeZone:`Africa/Abidjan`}),X=()=>oe.textContent=se.format(new Date);X(),setInterval(X,2e4);var Z=document.getElementById(`copy-feedback`);document.getElementById(`copy-email`).addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(l.email),Z.classList.remove(`opacity-0`),setTimeout(()=>Z.classList.add(`opacity-0`),1800)}catch{window.location.href=`mailto:${l.email}`}});var ce=document.getElementById(`typed`);if(!T&&l.roles.length>1){let e=0,t=l.roles[0].length,n=!0,r=()=>{let i=l.roles[e];t+=n?-1:1,ce.textContent=i.slice(0,t);let a=n?28:60;!n&&t===i.length?(n=!0,a=2200):n&&t===0&&(n=!1,e=(e+1)%l.roles.length,a=280),setTimeout(r,a)};setTimeout(r,3800)}var Q=new IntersectionObserver(e=>e.forEach(e=>{if(!e.isIntersecting)return;let t=e.target;t.classList.add(`visible`),Q.unobserve(t),setTimeout(()=>t.classList.remove(`reveal`),800+parseInt(t.style.getPropertyValue(`--d`)||`0`))}),{threshold:.12,rootMargin:`0px 0px -40px 0px`}),$=new Map;document.querySelectorAll(`.reveal`).forEach(e=>{let t=e.parentElement;$.set(t,[...$.get(t)??[],e])}),$.forEach(e=>e.forEach((e,t)=>e.style.setProperty(`--d`,`${Math.min(t,6)*90}ms`)));var le=T?null:w(()=>import(`./scroll-Dvq-cL2W.js`),[],import.meta.url).catch(()=>null);if(c().then(async()=>{document.body.classList.add(`hero-ready`),document.querySelectorAll(`#top .reveal`).forEach(e=>e.classList.add(`visible`));let e=await le;e?e.initScroll():document.querySelectorAll(`.reveal:not(.visible)`).forEach(e=>Q.observe(e)),location.hash.length>1&&document.getElementById(location.hash.slice(1))?.scrollIntoView()}),ee&&!T){document.querySelectorAll(`.card-glow`).forEach(e=>{e.addEventListener(`pointermove`,t=>{let n=e.getBoundingClientRect();e.style.setProperty(`--mx`,`${t.clientX-n.left}px`),e.style.setProperty(`--my`,`${t.clientY-n.top}px`)})});let e=document.getElementById(`photo-card`),t=e?.parentElement;e&&t&&(t.addEventListener(`pointermove`,n=>{let r=t.getBoundingClientRect(),i=(n.clientX-r.left)/r.width-.5,a=(n.clientY-r.top)/r.height-.5;e.style.transform=`rotateY(${i*10}deg) rotateX(${-a*10}deg)`}),t.addEventListener(`pointerleave`,()=>e.style.transform=``)),document.querySelectorAll(`.magnetic`).forEach(e=>{e.style.transition=`transform 0.3s cubic-bezier(0.2, 0.7, 0.2, 1), background-color 0.2s, border-color 0.2s`,e.addEventListener(`pointermove`,t=>{let n=e.getBoundingClientRect();e.style.transform=`translate(${(t.clientX-n.left-n.width/2)*.2}px, ${(t.clientY-n.top-n.height/2)*.3}px)`}),e.addEventListener(`pointerleave`,()=>e.style.transform=``)})}var ue=document.querySelectorAll(`[data-nav]`),de=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&ue.forEach(t=>{let n=t.dataset.nav===e.target.id;t.classList.toggle(`bg-white/10`,n),t.classList.toggle(`text-fg`,n),t.classList.toggle(`text-muted`,!n),n?t.setAttribute(`aria-current`,`true`):t.removeAttribute(`aria-current`)})}),{rootMargin:`-45% 0px -50% 0px`});[`top`,...L.map(e=>e.id),`contact`].forEach(e=>de.observe(document.getElementById(e)));