/* Studies002 application controller: navigation, reading progress, worksheet, PWA. */
(() => {
const sections=window.studySections||[],nav=document.getElementById('navigation'),article=document.getElementById('studyContent');
sections.forEach((section,i)=>{
 const link=document.createElement('a');link.className='nav-link';link.href='#'+section.id;
 link.innerHTML='<span class="nav-num">'+String(i+1).padStart(2,'0')+'</span><span>'+section.title+'</span>';nav.appendChild(link);
 const node=document.createElement('section');node.className='study-section';node.id=section.id;
 node.innerHTML='<div class="section-kicker">STUDY SECTION '+String(i+1).padStart(2,'0')+'</div><h2>'+section.title+'</h2>'+section.body;article.appendChild(node);
});
const sidebar=document.getElementById('sidebar');
document.getElementById('menuToggle').addEventListener('click',()=>sidebar.classList.toggle('open'));
nav.addEventListener('click',e=>{if(e.target.closest('a'))sidebar.classList.remove('open')});
document.getElementById('printBtn').addEventListener('click',()=>window.print());
const bar=document.getElementById('progressBar'),pctText=document.getElementById('readingProgress'),links=[...nav.querySelectorAll('a')];
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight,pct=max>0?Math.min(100,Math.round(scrollY/max*100)):100;bar.style.width=pct+'%';pctText.textContent=pct+'% page progress';let current=sections[0]?.id||'';sections.forEach(s=>{const el=document.getElementById(s.id);if(el&&el.getBoundingClientRect().top<150)current=s.id});links.forEach(a=>a.classList.toggle('active',a.hash==='#'+current))}
addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
const questionnaire=document.getElementById('questionnaire'),answersKey='studies002-reflection-answers';
let saved={};try{saved=JSON.parse(localStorage.getItem(answersKey)||'{}')}catch{}
(window.studyQuestions||[]).forEach((q,i)=>{const card=document.createElement('div');card.className='question-card';const label=document.createElement('label');label.htmlFor='answer-'+i;label.textContent=(i+1)+'. '+q.q;const hint=document.createElement('small');hint.textContent=q.hint;const area=document.createElement('textarea');area.id='answer-'+i;area.placeholder='Your biblical observation or answer...';area.value=saved[i]||'';area.addEventListener('input',()=>{saved[i]=area.value;try{localStorage.setItem(answersKey,JSON.stringify(saved))}catch{}});card.append(label,hint,area);questionnaire.appendChild(card)});
const output=document.getElementById('promptOutput'),prompt=document.getElementById('generatedPrompt');
document.getElementById('submitAnswers').addEventListener('click',()=>{prompt.value='Please evaluate my answers to this Bible study on sinless perfectionism. Examine my biblical reasoning, correct errors, distinguish facts from interpretations and inferences, and provide careful exegetical feedback.\n\n'+(window.studyQuestions||[]).map((q,i)=>(i+1)+'. '+q.q+'\nMy answer: '+(saved[i]||'(Not answered)')).join('\n\n');output.hidden=false;output.scrollIntoView({behavior:'smooth',block:'nearest'})});
document.getElementById('copyPromptBtn').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(prompt.value)}catch{prompt.select();document.execCommand('copy')}document.getElementById('copyPromptBtn').textContent='Copied'});
let installEvent;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;document.getElementById('installBtn').hidden=false});
document.getElementById('installBtn').addEventListener('click',async()=>{if(!installEvent)return;installEvent.prompt();await installEvent.userChoice;installEvent=null;document.getElementById('installBtn').hidden=true});
if('serviceWorker'in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(console.error));
})();