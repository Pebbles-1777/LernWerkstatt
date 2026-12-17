'use strict';
const $=id=>document.getElementById(id);
const state=Object.fromEntries(modules.map(m=>[m.id,{pos:0,results:m.cases.map(()=>null),done:false,answers:{}}]));
let active=null, checked=false, revealed=false;
const fmt=new Intl.NumberFormat('de-DE',{maximumFractionDigits:2});
const count=q=>q.type==='mapping'?q.items.length:1;
const maxFor=c=>c.questions.reduce((n,q)=>n+count(q),0);
const formatResult=(correct,total)=>total?Math.round(correct/total*100)+' %':'–';
function el(tag,cls='',text=''){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=='')e.textContent=text;return e}
function stats(m){const s=state[m.id];let done=0,right=0,total=0;for(const r of s.results){if(r){done++;right+=r.correct;total+=r.total}}return {done,right,total}}
function show(id){for(const x of ['overview','practice','finished'])$(x).hidden=x!==id;if(typeof window.scrollTo==='function')window.scrollTo(0,0)}
function goOverview(){
 active=null;show('overview');$('module-grid').replaceChildren();$('overview-progress').replaceChildren();
 const completed=modules.reduce((n,m)=>n+stats(m).done,0),all=modules.reduce((n,m)=>n+m.cases.length,0);
 $('overview-stat').replaceChildren(el('strong','',completed+' / '+all),el('span','','Fälle bearbeitet'));
 for(const m of modules){
  const s=state[m.id],r=stats(m);
  const card=el('button','module');card.type='button';
  card.append(el('h3','',m.title),el('p','',m.description));
  const bottom=el('div','module-bottom');bottom.append(el('span','module-action',s.done?'Auswertung ansehen →':r.done?'Weiter üben →':'Starten →'),el('span','pill',r.done+' / '+m.cases.length+' Fälle'));card.append(bottom);
  card.addEventListener('click',()=>openModule(m.id));$('module-grid').append(card);
  const line=el('div','result-line');line.append(el('span','',m.title),el('span','stat',r.total?r.right+' / '+r.total+' richtig':'Noch nicht geübt'));
  const track=el('div','mini-track'),bar=el('div');bar.style.width=(r.total?r.right/r.total*100:0)+'%';track.append(bar);line.append(track);$('overview-progress').append(line);
 }
 const link=el('a','module');link.href='rueckwaertskalkulation.html';link.append(el('h3','','Handelskalkulation'),el('p','','Vertiefe die Rechenwege der Rückwärtskalkulation im bestehenden Kalkulator.'),el('span','module-action','Kalkulator öffnen →'));$('module-grid').append(link);
}
function openModule(id){active=modules.find(m=>m.id===id);if(!active)return;if(state[id].done)finish();else renderCase()}
function makeAd(ad){
 const a=el('div','ad '+ad.theme);a.append(el('div','ad-kicker',ad.brand));
 ad.parts.forEach(([kind,copy],i)=>{const r=el('div','ad-part '+kind);r.append(el('span','ad-number',String(i+1)),el('strong','',copy));a.append(r)});
 $('case-visual').append(a,el('p','ad-caption','Fiktive Anzeige · selbst gestaltetes Textbeispiel'));
}
function makeFacts(facts){const d=el('div','fact-table');facts.forEach(([label,value])=>d.append(el('span','',label),el('strong','',value)));$('case-facts').append(d)}
function renderCase(){
 checked=false;revealed=false;show('practice');const s=state[active.id],c=active.cases[s.pos];
 $('module-name').textContent=active.title;$('case-count').textContent='Fall '+(s.pos+1)+' / '+active.cases.length;
 $('case-title').textContent=c.title;$('progress-fill').style.width=((s.pos+1)/active.cases.length*100)+'%';
 $('scenario').textContent=c.scenario;$('case-visual').replaceChildren();$('case-facts').replaceChildren();if(c.ad)makeAd(c.ad);if(c.facts)makeFacts(c.facts);
 $('questions').replaceChildren();$('feedback').replaceChildren();$('solution').hidden=true;$('next').hidden=true;$('check').disabled=false;
 c.questions.forEach((q,i)=>{
  const fs=el('fieldset','question');fs.append(el('legend','',(i+1)+'. '+q.prompt));
  if(q.type==='choice'){
   q.options.forEach((opt,j)=>{const wrap=el('label','option');const radio=el('input');radio.type='radio';radio.name='q'+i;radio.value=String(j);radio.required=true;radio.dataset.key='q'+i;radio.checked=s.answers['q'+i]===String(j);wrap.append(radio,el('span','',opt.text));fs.append(wrap)});
  }else if(q.type==='number'){
   fs.append(el('p','hint','Zahl ohne Tausendertrennzeichen eingeben ('+q.unit+'). Komma oder Punkt möglich.'));
   const input=el('input','num-input');input.id='q'+i;input.dataset.key='q'+i;input.inputMode=q.answer<0?'text':'decimal';input.required=true;input.placeholder=q.unit;input.setAttribute('aria-label',q.prompt+' '+q.unit);input.value=s.answers['q'+i]||'';fs.append(input);
  }else{
   q.items.forEach((item,j)=>{const r=el('div','mapping-row'),key='q'+i+'m'+j,lab=el('label','',item);lab.htmlFor=key;const sel=el('select','map-select');sel.id=key;sel.dataset.key=key;sel.required=true;const ph=el('option','','Bitte wählen');ph.value='';sel.append(ph);q.options.forEach(v=>{const o=el('option','',v);o.value=v;sel.append(o)});sel.value=s.answers[key]||'';r.append(lab,sel);fs.append(r)});
  }
  const f=el('div');f.id='feedback-'+i;fs.append(f);$('questions').append(fs);
 });
 $('case-title').focus({preventScroll:true});
}
function capture(){
 const s=state[active.id];const values={};for(const input of $('questions').querySelectorAll('[data-key]')){if(input.type==='radio'&&!input.checked)continue;values[input.dataset.key]=input.value;}s.answers=values;return values;
}
function numberValue(value){const str=String(value??'').trim().replace(',','.');return /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(str)?Number(str):NaN}
function grade(c,answers){
 const details=c.questions.map((q,i)=>{
  if(q.type==='choice'){const select=Number(answers['q'+i]);return {correct:select===q.correct?1:0,total:1,items:[select===q.correct],select};}
  if(q.type==='number'){const v=numberValue(answers['q'+i]);const correct=Number.isFinite(v)&&Math.abs(v-q.answer)<0.005;return {correct:correct?1:0,total:1,items:[correct],value:v};}
  const items=q.answers.map((v,j)=>answers['q'+i+'m'+j]===v);return {correct:items.filter(Boolean).length,total:items.length,items};
 });return {correct:details.reduce((n,d)=>n+d.correct,0),total:details.reduce((n,d)=>n+d.total,0),details};
}
function feedbackLine(target,correct,text){target.append(el('div','feedback-item '+(correct?'correct':'wrong'),(correct?'Richtig: ':'Hinweis: ')+text))}
function updateFeedback(c,answers,score,showSolution){
 c.questions.forEach((q,i)=>{
  const d=score.details[i],target=$('feedback-'+i);target.replaceChildren();const fs=$('questions').children[i];
  for(const n of fs.querySelectorAll('.correct,.wrong'))n.classList.remove('correct','wrong');
  if(q.type==='choice'){
   const opts=[...fs.querySelectorAll('.option')];if(opts[d.select])opts[d.select].classList.add(d.correct?'correct':'wrong');
   if(d.correct)feedbackLine(target,true,q.explanation);
   else{feedbackLine(target,false,q.options[d.select]?.hint||'Prüfe den Fall und die Zielsetzung erneut.');if(showSolution){opts[q.correct].classList.add('correct');target.append(el('div','feedback-item neutral','Musterlösung: '+q.options[q.correct].text+' — '+q.explanation))}}
  }else if(q.type==='number'){
   fs.querySelector('input').classList.add(d.correct?'correct':'wrong');
   feedbackLine(target,!!d.correct,d.correct?q.explanation:q.hint);
   if(!d.correct&&showSolution)target.append(el('div','feedback-item neutral','Musterlösung: '+fmt.format(q.answer)+' '+q.unit+' — '+q.explanation));
  }else{
   const selects=fs.querySelectorAll('select');d.items.forEach((correct,j)=>{selects[j].classList.add(correct?'correct':'wrong');if(!correct&&showSolution)target.append(el('div','feedback-item neutral',q.items[j]+': '+q.answers[j]))});
   feedbackLine(target,d.correct===d.total,d.correct===d.total?q.explanation:d.correct+' von '+d.total+' Zuordnungen stimmen. Überlege, ob ein Element Aufmerksamkeit, Information, Wunsch oder eine Handlung erzeugen soll.');
   if(showSolution&&d.correct!==d.total)target.append(el('div','feedback-item neutral',q.explanation));
  }
 });
}
$('case-form').addEventListener('submit',e=>{
 e.preventDefault();if(!active)return;const s=state[active.id],c=active.cases[s.pos],answers=capture(),result=grade(c,answers);
 if(!s.results[s.pos])s.results[s.pos]={correct:result.correct,total:result.total};
 checked=true;revealed=false;updateFeedback(c,answers,result,false);
 $('feedback').replaceChildren(el('p','overall',result.correct===result.total?'Sehr gut! Alle Teilentscheidungen sind richtig.':result.correct+' von '+result.total+' Teilentscheidungen richtig. Du kannst Deine Antworten überarbeiten und erneut prüfen.'));
 $('solution').hidden=result.correct===result.total;$('next').hidden=false;$('next').textContent=s.pos===active.cases.length-1?'Zur Auswertung →':'Nächster Fall →';
});
$('questions').addEventListener('input',()=>{
 if(!active)return;capture();if(checked||revealed){checked=false;revealed=false;$('feedback').replaceChildren();$('solution').hidden=true;$('next').hidden=true;
 for(const n of $('questions').querySelectorAll('.correct,.wrong'))n.classList.remove('correct','wrong');for(const n of $('questions').querySelectorAll('[id^="feedback-"]'))n.replaceChildren();}
});
$('solution').addEventListener('click',()=>{if(!active||!checked)return;const s=state[active.id],c=active.cases[s.pos],answers=capture();revealed=true;updateFeedback(c,answers,grade(c,answers),true);$('solution').hidden=true});
$('next').addEventListener('click',()=>{if(!active||!checked)return;const s=state[active.id];s.answers={};if(s.pos===active.cases.length-1){s.done=true;finish()}else{s.pos++;renderCase()}});
function finish(){
 const s=state[active.id],r=stats(active);show('finished');$('finish-module').textContent=active.title;$('finish-results').replaceChildren();
 $('finish-results').append(el('div','big-result',r.right+' / '+r.total+' richtig ('+formatResult(r.right,r.total)+')'));
 const attention=active.cases.filter((c,i)=>s.results[i]&&s.results[i].correct<s.results[i].total);
 if(attention.length){$('finish-results').append(el('h2','','Hier lohnt sich weiteres Üben'));const ul=el('ul','finish-list');attention.forEach(c=>ul.append(el('li','',c.title)));$('finish-results').append(ul)}else{$('finish-results').append(el('p','','Alle Teilentscheidungen wurden bereits im ersten Versuch richtig beantwortet.'))}
 $('finish-title').focus({preventScroll:true});
}
function restart(){if(!active)return;const id=active.id;if(state[id].results.some(Boolean)&&!window.confirm('Diesen Übungsbereich neu starten? Die bisherige Auswertung für diesen Bereich wird zurückgesetzt.'))return;state[id]={pos:0,results:active.cases.map(()=>null),done:false,answers:{}};renderCase()}
$('back-overview').addEventListener('click',()=>{if(active)capture();goOverview()});$('finish-back').addEventListener('click',goOverview);$('finish-overview').addEventListener('click',goOverview);$('restart').addEventListener('click',restart);$('finish-retry').addEventListener('click',restart);
goOverview();
