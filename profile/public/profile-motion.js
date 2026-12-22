(()=>{

const logos={"shevery": "/app-icons/shevery.svg", "chronics": "/app-icons/chronics.svg", "Obtainmond": "/app-icons/Obtainmond.svg", "BLE-Droid": "/app-icons/BLE-Droid.svg", "folio-reader": "/app-icons/folio-reader.svg"},root='https://github.com/HmnDev-Tech/',q=s=>document.querySelector(s),paths={
arrow:'M5 19 19 5M5 5h14v14',down:'M12 3v17m-7-7 7 7 7-7',tick:'m4 12 5 5L20 6',
moon:'M21 14A9.5 9.5 0 0 1 10 3 9.5 9.5 0 1 0 21 14Z',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
paint:'M12 2a10 10 0 1 0 0 20c3 0 3-3 1.7-4.3-1.3-1.3-.4-3.7 1.6-3.7H18c6 0 5-12-6-12ZM6.4 12h.2M9 7.6h.2M14 6.5h.2M18 10h.2'}
function svg(n){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'}
if(!q('#explore svg'))q('#explore').innerHTML+=svg('down')
if(!q('#github svg'))q('#github').insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 0 0-3.8 23.38c.6.1.82-.26.82-.58v-2.24c-3.34.72-4.04-1.42-4.04-1.42-.55-1.38-1.34-1.75-1.34-1.75-1.09-.74.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.48 1 .1-.77.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.53.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 0"/></svg>')
const body=document.body,themeBtn=q('#theme')
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function repaint(){themeBtn.innerHTML=svg(body.classList.contains('dark')?'sun':'moon');themeBtn.ariaPressed=String(body.classList.contains('dark'))}
try{body.classList.toggle('dark',(localStorage.hmnPreview||'').split(' ').includes('dark'))}catch{}repaint()
function switchTheme(){body.classList.toggle('dark');repaint();try{localStorage.hmnPreview=body.className}catch{}}
themeBtn.onclick=()=>{if(document.startViewTransition&&!reduced.matches){
 const r=themeBtn.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
 const tx=document.startViewTransition(switchTheme);tx.ready.then(()=>{const radius=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));document.documentElement.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+radius+'px at '+x+'px '+y+'px)']},{duration:500,easing:'cubic-bezier(.2,0,0,1)',pseudoElement:'::view-transition-new(root)'});}).catch(()=>{})
 }else switchTheme()}
const projects=[
['Shevery','shevery','Tools','#dedfff','Manage app permissions and run ADB modules on Android.','A Shizuku fork with an app authorization manager, a module manager and a built-in shell.'],
['Chronics','chronics','Apps','#e4f1b5','Search, filter and export your Android notification history.','Find a dismissed notification with full-text search. Your archive stays on your device.'],
['Obtainmond','Obtainmond','Tools','#eddcff','Get Android app updates straight from their original sources.','Track releases and check for updates across the apps you follow.'],
['Folio Reader','folio-reader','Apps','#ffdfc9','Read Markdown files on Android, including equations.','A Rust parser extracts headings and equations and sends them to Android through JNI.'],
['BLE-Droid','BLE-Droid','Tools','#c1edf0','Explore nearby Bluetooth Low Energy devices.','Browse Bluetooth Low Energy devices from an Android interface built with Jetpack Compose.'],
['ShizuConfigs','ShizuConfigs','Modules','#ffdfed','Create and monitor configuration files inside Shevery.','A Shevery module with a web interface and shell actions.'],
['Shevery API','Shevery-API','Modules','#e6e4dc','Connect Android apps to the Shevery service.','Explore the Java client library and its integration with the Shevery service.']]
const landingPages={shevery:'/shevery/',chronics:'/chronics/',Obtainmond:'/obtainmond/'}
const dialog=q('dialog')
function render(type){
q('.filters').replaceChildren()
for(let t of ['All','Apps','Tools','Modules']){let b=document.createElement('button');b.ariaPressed=String(type===t);b.innerHTML=(type===t?svg('tick'):'')+t;b.onclick=()=>{if(type===t)return;const update=()=>{render(t);q('[aria-pressed=true]').focus({preventScroll:true})};if(document.startViewTransition&&!reduced.matches){document.documentElement.classList.add('filtering');let tr=document.startViewTransition(update);tr.finished.finally(()=>document.documentElement.classList.remove('filtering'))}else update()};q('.filters').append(b)}
q('#grid').replaceChildren()
for(let [name,r,group,color,desc,more] of projects){
if(type!=='All'&&type!==group)continue
let b=document.createElement('button'),img=logos[r]?'<img class=logo alt="" src="'+logos[r]+'">':'<strong>'+(r==='Shevery-API'?'Java library':'Shevery module')+'</strong>'
b.style.setProperty('--tone',color);b.className='project';b.style.setProperty('--project-name','project-'+r);b.style.setProperty('--i',q('#grid').children.length);b.innerHTML='<div class=row>'+img+'<span class=round>'+svg('arrow')+'</span></div><h3>'+name+'</h3><p>'+desc+'</p>'
b.onclick=()=>{q('#icon').innerHTML=img;q('#title').textContent=name;q('dialog p').textContent=more;q('dialog .actions').innerHTML='<a class="pill primary" href="'+root+r+'">GitHub '+svg('arrow')+'</a>'+(landingPages[r]?'<a class=pill href="'+landingPages[r]+'">Visit '+name+'</a>':'')+(logos[r]?'<a class=pill href="'+root+r+'/blob/HEAD/'+(r==='shevery'?'manager':'app')+'/src/main/res/mipmap-anydpi-v26/ic_launcher.xml">Icon XML</a>':'');openProject(b)}
q('#grid').append(b);if(!document.documentElement.classList.contains('filtering'))watch(b)
}}
dialog.onclick=e=>{if(e.target===dialog&&(e.clientY<dialog.getBoundingClientRect().top||e.clientX<dialog.getBoundingClientRect().left||e.clientX>dialog.getBoundingClientRect().right||e.clientY>dialog.getBoundingClientRect().bottom))closeProject()}
if(!q('#stack details'))for(let [k,v,url] of [['Kotlin & Jetpack Compose','Android interfaces for Shevery, Chronics and BLE-Droid.','shevery/tree/main/manager'],['Java','The client library that connects apps to Shevery.','Shevery-API'],['Rust','Markdown parsing for Folio Reader through JNI.','folio-reader/tree/main/rust-core'],['TypeScript & React','The portfolio and the Shevery website run on Next.js.','HmnDev-Tech.github.io'],['JavaScript & Shell','Web interfaces and actions for Shevery modules.','ShizuConfigs'],['Go','GitHub issue triage for Shevery.','shevery/tree/main/.github/actions/ai-triage-bot']])q('#stack').innerHTML+='<details><summary>'+k+'</summary><p>'+v+' <a href="'+root+url+'">View source</a></p></details>'
if(!q('#contact .actions a'))for(let [k,v] of Object.entries({Telegram:'https://t.me/hmndevtech',GitHub:root,Reddit:'https://www.reddit.com/u/HamonTech_official',X:'https://x.com/hamon73507'}))q('#contact .actions').innerHTML+='<a class="pill '+(k==='Telegram'?'primary':'')+'" href="'+v+'">'+k+svg('arrow')+'</a>'
onscroll=()=>{let current='top';for(let el of document.querySelectorAll('section'))if(el.getBoundingClientRect().top<innerHeight*.45)current=el.id;document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+current))}
const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('entered');observer.unobserve(e.target)}}},{threshold:.10})
function watch(el){el.classList.add('reveal');observer.observe(el)}
render('All')
document.querySelectorAll('section h2, details,#contact,.filters,footer').forEach(watch)
let sourceCard=null,closing=false
function openProject(card){
 sourceCard=card;closing=false;dialog.classList.remove('closing');dialog.showModal();
 if(reduced.matches)return;
 const a=card.getBoundingClientRect(),d=dialog.getBoundingClientRect()
 const x=a.x+a.width/2-d.x-d.width/2,y=a.y+a.height/2-d.y-d.height/2;
 const start=innerWidth<=760?'translateY(100%) scale(.98)':`translate(${x}px,${y}px) scale(${Math.min(1,a.width/d.width)},${Math.min(1,a.height/d.height)})`;
 dialog.animate([{transform:start,opacity:.25,borderRadius:'28px'},{transform:'none',opacity:1}],{duration:620,easing:getComputedStyle(body).getPropertyValue('--default-spatial').trim()})
}
function closeProject(){
 if(closing||!dialog.open)return;closing=true
 if(reduced.matches){dialog.close();return}
 dialog.classList.add('closing')
 const a=sourceCard?.getBoundingClientRect(),d=dialog.getBoundingClientRect()
 const target=innerWidth<=760?'translateY(100%)':a?`translate(${a.x+a.width/2-d.x-d.width/2}px,${a.y+a.height/2-d.y-d.height/2}px) scale(${Math.min(1,a.width/d.width)},${Math.min(1,a.height/d.height)})`:'scale(.92)';
 dialog.animate([{transform:'none',opacity:1},{transform:target,opacity:0}],{duration:280,easing:'cubic-bezier(.3,0,.8,.15)',fill:'forwards'}).finished.then(()=>{dialog.close();dialog.classList.remove('closing');dialog.getAnimations().forEach(a=>a.cancel());sourceCard?.focus({preventScroll:true})})
}
q('#close-project').addEventListener('click',closeProject);dialog.addEventListener('cancel',e=>{e.preventDefault();closeProject()})
// Shape and size use spring motion. Opacity and color use monotonic effects.
for(const panel of document.querySelectorAll('details')){
 const summary=panel.querySelector('summary');let anim=null;
 summary.addEventListener('click',e=>{if(reduced.matches)return;e.preventDefault();const start=panel.getBoundingClientRect().height;const next=panel.dataset.target!=='open';panel.dataset.target=next?'open':'closed';anim?.cancel();panel.open=true;const end=next?panel.getBoundingClientRect().height:summary.getBoundingClientRect().height;panel.style.overflow='hidden';anim=panel.animate([{height:start+'px'},{height:end+'px'}],{duration:460,easing:getComputedStyle(body).getPropertyValue('--default-spatial').trim()});const current=anim;current.finished.then(()=>{if(anim!==current)return;panel.open=next;panel.style.overflow='';anim=null}).catch(()=>{})})
}

})();
