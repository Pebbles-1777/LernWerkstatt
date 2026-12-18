/* Schulstruktur zentral pflegen. Neue Angebote hier und in tools ergänzen. */
const tools = {
  typing:{title:'Typing Academy',text:'Lerne das 10-Finger-System in zwölf Modulen. Trainiere Genauigkeit, Tempo und berufliche Texte.',url:'typing.html',category:'Digitale Kompetenzen'},
  calc:{title:'Handelskalkulation',text:'Verändere Beträge und Zuschläge. Verfolge die Preisstufen Schritt für Schritt.',url:'rueckwaertskalkulation.html',category:'Wirtschaft'},
  marketing:{title:'Marketing',text:'Entscheide in betrieblichen Situationen, analysiere Anzeigen und beurteile Werbung.',url:'marketing.html',category:'Wirtschaft'},
  klr:{title:'Kosten- und Leistungsrechnung',text:'Übe Ergebnistabellen, kalkulatorische Kosten, den BAB und Handlungskostenzuschläge.',url:'klr.html',category:'Wirtschaft · LF 10'}
};
const forms={
  buea:{title:'BÜA',subtitle:'Berufsfachschule zum Übergang in Ausbildung',years:[['stufe1','Stufe I',['typing']],['stufe2','Stufe II',['typing']]]},
  fos:{title:'FOS',subtitle:'Fachoberschule',years:[['11','Jahrgang 11',['calc','marketing','typing']],['12','Jahrgang 12',['calc','marketing','klr','typing']]]},
  bg:{title:'BG',subtitle:'Berufliches Gymnasium',years:[['11','Jahrgang 11',['typing','marketing']],['12','Jahrgang 12',['typing','calc','marketing','klr']],['13','Jahrgang 13',['typing','calc','marketing','klr']]]},
  bs:{title:'Berufsschule',subtitle:'Duale Berufsausbildung',programs:{
    ga:{title:'Groß- und Außenhandelsmanagement',years:[['1','1. Ausbildungsjahr',['typing']],['2','2. Ausbildungsjahr',['calc','marketing','typing']],['3','3. Ausbildungsjahr',['klr','calc','marketing','typing']]]},
    it:{title:'IT-Berufe',years:[['1','1. Ausbildungsjahr',['typing']],['2','2. Ausbildungsjahr',['typing']],['3','3. Ausbildungsjahr',['typing']]]},
    mfa:{title:'Medizinische Fachangestellte',years:[['1','1. Ausbildungsjahr',['typing']],['2','2. Ausbildungsjahr',['typing']],['3','3. Ausbildungsjahr',['typing']]]}
  }},
  allgemein:{title:'Allgemeiner Bereich',subtitle:'Schulformübergreifende Lernangebote',modules:['typing']}
};
const el=document.getElementById('content'),bc=document.getElementById('breadcrumbs');
const home=()=>'<a href="#start">Startseite</a>';
const path=(a,t)=>'<a href="#'+a+'">'+t+'</a>';
function card(title,sub,href,action,cat=''){
 return '<a class="module" href="'+href+'">'+(cat?'<span class="category">'+cat+'</span>':'')+'<h3>'+title+'</h3><p>'+sub+'</p><span class="open">'+action+'</span></a>'
}
function heading(t,s){return '<section class="hero"><div><h1>'+t+'</h1><p>'+s+'</p></div></section>'}
function grid(html){return '<div class="modules">'+html+'</div>'}
function lesson(k){let m=tools[k];return card(m.title,m.text,m.url,'Öffnen',m.category)}
function render(){
 let parts=(location.hash.slice(1)||'start').split('/'),f=forms[parts[0]];
 if(!f){bc.innerHTML='';el.innerHTML=heading('Ausprobieren, lernen, verstehen.','Wähle deine Schulform oder entdecke Lernangebote, die für alle gedacht sind.')+'<h2 class="section">Deine Schulform</h2>'+grid(Object.entries(forms).map(([k,v])=>card(v.title,v.subtitle,'#'+k,'Auswählen')).join(''));return}
 let prefix=parts[0],links=[home(),path(prefix,f.title)];
 if(f.modules){bc.innerHTML=links.join(' / ');el.innerHTML=heading(f.title,f.subtitle)+'<h2 class="section">Lernangebote</h2>'+grid(f.modules.map(lesson).join(''));return}
 let years=f.years;
 if(f.programs){
  let p=f.programs[parts[1]];
  if(!p){bc.innerHTML=links.join(' / ');el.innerHTML=heading(f.title,'Wähle deinen Ausbildungsberuf.')+grid(Object.entries(f.programs).map(([k,v])=>card(v.title,'Ausbildungsjahr auswählen','#'+prefix+'/'+k,'Auswählen')).join(''));return}
  prefix+='/'+parts[1];links.push(path(prefix,p.title));years=p.years;
 }
 let y=years.find(x=>x[0]===parts[prefix.split('/').length]);
 if(!y){bc.innerHTML=links.join(' / ');el.innerHTML=heading(f.programs?f.programs[parts[1]].title:f.title,'Wähle deinen Jahrgang.')+grid(years.map(x=>card(x[1],x[2].length+' Lernangebote','#'+prefix+'/'+x[0],'Auswählen')).join(''));return}
 links.push(path(prefix+'/'+y[0],y[1]));bc.innerHTML=links.join(' / ');
 el.innerHTML=heading(y[1],f.programs?f.programs[parts[1]].title:f.title)+'<h2 class="section">Lernangebote</h2>'+grid(y[2].map(lesson).join(''))+'<p class="more"><a href="#allgemein">Weitere schulformübergreifende Lernangebote</a></p>';
}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});render();
