'use strict';
const $=id=>document.getElementById(id);
const fmt=(n,d=0)=>n.toLocaleString('de-DE',{minimumFractionDigits:d,maximumFractionDigits:d});
const money=n=>fmt(n,2)+' €';
const percent=n=>fmt(n,2)+' %';
const rnd=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
const pick=a=>a[rnd(0,a.length-1)];
const sum=a=>a.reduce((x,y)=>x+y,0);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fixed=(label,values,kind='')=>({label,values,inputs:values.map(()=>false),kind});
const row=(label,values,inputs,kind='',blankZero=false)=>({label,values,inputs,kind,blankZero});
const round=n=>Math.round((n+1e-9)*100)/100;
const contexts=[
{company:'Nordstern Bürobedarf',groups:['Schreibwaren','Bürotechnik']},
{company:'Rhein-Main Sporthandel',groups:['Sportbekleidung','Fitnesszubehör']},
{company:'Mainblick Gartenbedarf',groups:['Gartengeräte','Pflanzgefäße']},
{company:'WerkPro Handelskontor',groups:['Handwerkzeug','Schutzkleidung']},
{company:'Frischepunkt Großhandel',groups:['Getränke','Konserven']}
];
function makeResult(extended){
 const c=pick(contexts), sales=rnd(105,175)*1000, other=rnd(8,15)*1000, purchase=rnd(48,72)*1000, wages=rnd(15,24)*1000, rent=rnd(5,9)*1000, interest=rnd(4,18)*100, donation=rnd(3,10)*100, oldRepair=rnd(4,14)*100, dep=rnd(5,9)*1000, newDep=dep+pick([-1500,-1000,1500,2000,2500]), entrepreneur=rnd(3,7)*1000;
 let cols=['Aufwand','Ertrag','Neutraler Aufwand','Neutraler Ertrag',...(extended?['FB-Aufwand','KLR-Kosten']:[]),'Kosten','Leistungen'];
 const make=(a,e,nA,nE,ca,ck,k,l)=>extended?[a,e,nA,nE,ca,ck,k,l]:[a,e,nA,nE,k,l];
 const records=[
 ['Umsatzerlöse aus Warenverkauf',make(0,sales,0,0,0,0,0,sales)],
 ['Wareneinsatz',make(purchase,0,0,0,0,0,purchase,0)],
 ['Gehälter im Betrieb',make(wages,0,0,0,0,0,wages,0)],
 ['Miete für betriebliches Lager',make(rent,0,0,0,0,0,rent,0)],
 ['Erlöse aus regulärem Lieferservice',make(0,other,0,0,0,0,0,other)],
 ['Zinsertrag aus betriebsfremder Geldanlage',make(0,interest,0,interest,0,0,0,0)],
 ['Spende für gemeinnützigen Verein',make(donation,0,donation,0,0,0,0,0)],
 ['Nachzahlung für Reparatur aus Vorperiode (periodenfremd)',make(oldRepair,0,oldRepair,0,0,0,0,0)]
 ];
 if(extended){
 records.push(['Abschreibung (bilanziell: '+money(dep)+'; kalkulatorisch: '+money(newDep)+')',make(dep,0,0,0,dep,newDep,newDep,0)]);
 records.push(['Kalkulatorischer Unternehmerlohn (Einzelunternehmen: '+money(entrepreneur)+')',make(0,0,0,0,0,entrepreneur,entrepreneur,0)]);
 }
 // Die ersten beiden Spalten sind vorgegeben, alle Zuordnungen eigenständig.
 const rows=records.map(([label,vals])=>row(label,vals,vals.map((_,i)=>i>=2),'',true));
 const tot=cols.map((_,i)=>sum(rows.map(r=>r.values[i])));
 rows.push(row('Summen',tot,tot.map(()=>true),'total'));
 const ge=tot[1]-tot[0],neutral=tot[3]-tot[2],
 be=tot[tot.length-1]-tot[tot.length-2], correction=extended?tot[5]-tot[4]:0;
 const extras=[{label:'Gesamtergebnis (RK I) in €',value:ge},{label:extended?'Ergebnis unternehmensbezogene Abgrenzung in €':'Neutrales Ergebnis in €',value:neutral},...(extended?[{label:'Korrekturergebnis in €',value:correction}]:[]),{label:'Betriebsergebnis (RK II) in €',value:be},{label:'Abstimmprobe: Summe der Teilergebnisse in €',value:neutral+correction+be}];
 return {title:c.company,subtitle:extended?'Erweiterte Ergebnistabelle · Korrekturen':'Ergebnistabelle · Unternehmensbezogene Abgrenzung',
 situation:'Du arbeitest im Großhandel '+c.company+'. Der Lieferservice gehört zum regulären Leistungsangebot. Die Finanzbuchhaltung hat die folgenden Beträge ermittelt. '+(extended?'Der Betrieb ist ein Einzelunternehmen. Für die Kostenrechnung sollen die angegebenen kalkulatorischen Werte verwendet werden.':'Aufwandsgleiche betriebliche Kosten und Erträge werden unverändert in die KLR übernommen.'),
 facts:[],heading:'Ergebnistabelle',unit:'Alle Beträge in €',instructions:'Übertrage die Beträge in die passenden Spalten. Nicht benötigte Felder in den Einzelzeilen dürfen leer bleiben. Fülle alle Summen und Ergebnisse aus. Ein Verlust oder negatives Korrekturergebnis erhält ein Minuszeichen.',
 groups:[['Rechnungskreis I (FB)',2],['Unternehmensbezogene Abgrenzung',2],...(extended?[['Kostenrechnerische Korrekturen',2]]:[]),['Rechnungskreis II (KLR)',2]],
 cols,rows,extras,help:[
 'Betriebsbezogene, unveränderte Beträge sind Grundkosten bzw. Leistungen. Neutrale Posten gehören nur in die unternehmensbezogene Abgrenzung.',
 ...(extended?['Bei Anderskosten: den FB-Aufwand und den kalkulatorischen Kostenwert getrennt in die Korrekturspalten eintragen. Den kalkulatorischen Wert auch als Kosten in RK II erfassen. Bei Zusatzkosten steht nur der kalkulatorische Ansatz in den beiden Kostenspalten.','Korrekturergebnis = KLR-Kosten der Korrekturspalte − FB-Aufwand der Korrekturspalte.']:[]),
 'Gesamtergebnis = Erträge − Aufwendungen. Neutrales Ergebnis = neutrale Erträge − neutrale Aufwendungen. Betriebsergebnis = Leistungen − Kosten.',
 'Abstimmprobe: Betriebsergebnis + Ergebnis der unternehmensbezogenen Abgrenzung'+(extended?' + Korrekturergebnis':'')+' = Gesamtergebnis.'
 ],explain:[
 'Gesamtergebnis: '+money(tot[1])+' − '+money(tot[0])+' = '+money(ge),
 'Unternehmensbezogene Abgrenzung: '+money(tot[3])+' − '+money(tot[2])+' = '+money(neutral),
 ...(extended?['Korrekturergebnis: '+money(tot[5])+' − '+money(tot[4])+' = '+money(correction)]:[]),
 'Betriebsergebnis: '+money(tot[tot.length-1])+' − '+money(tot[tot.length-2])+' = '+money(be),
 'Abstimmung: '+money(be)+' + ('+money(neutral)+')'+(extended?' + ('+money(correction)+')':'')+' = '+money(ge)
 ],verify:ge===neutral+correction+be};
}
function makeBAB(multi){
 const c=pick(contexts), names=multi?['Fuhrpark','Lager',...c.groups]:['Lager',...c.groups], n=names.length;
 const rentKey=multi?[1,2,2,3]:[1,2,3], unitRent=rnd(4,12)*100, rent=unitRent*sum(rentKey), direct=names.map(()=>rnd(8,35)*600);
 const rentParts=rentKey.map(k=>unitRent*k), primary=direct.map((x,i)=>x+rentParts[i]);
 let rows=[fixed('Bereits zugeordnete Gemeinkosten',direct),row('Miete verteilen',rentParts,rentParts.map(()=>true)),row('Gemeinkosten vor Umlage',primary,primary.map(()=>true),'total')];
 let after=primary.slice(), facts=[{label:'Gemeinsame Miete',value:money(rent)+' · Schlüssel '+rentKey.join(' : ')+' (Spaltenreihenfolge)'}],explain=['Miete: '+money(rent)+' ÷ '+sum(rentKey)+' = '+money(unitRent)+' je Schlüsselanteil.'];
 if(multi){
 const key=[1,1,1], amount=after[0], share=round(amount/3), rest=round(amount-2*share);
 const transfer=[-amount,share,share,rest];
 rows.push(row('Umlage Fuhrpark',transfer,transfer.map(()=>true)));
 after=after.map((x,i)=>round(x+transfer[i]));rows.push(row('Zwischensumme nach Fuhrpark',after,after.map(()=>true),'total'));
 facts.push({label:'Fuhrparkumlage',value:'Lager : '+c.groups[0]+' : '+c.groups[1]+' = '+key.join(' : ')});
 explain.push('Fuhrpark: '+money(amount)+' ÷ 3 = '+money(share)+' je Anteil; die zweite Hauptkostenstelle erhält '+money(rest)+' einschließlich Rundungsrest. Fuhrpark gibt '+money(amount)+' vollständig ab.');
 }
 const idx=multi?1:0, amount=after[idx], key=pick([[1,2],[2,1],[1,1],[3,1],[1,3]]), denom=sum(key);
 // Umlage kaufmännisch auf Cent; Restbetrag an zweite Hauptkostenstelle.
 const p1=round(amount*key[0]/denom), p2=round(amount-p1);
 let transfer=multi?[0,-amount,p1,p2]:[-amount,p1,p2];
 rows.push(row('Umlage Lager',transfer,transfer.map((_,i)=>!(multi&&i===0)),'',true));after=after.map((x,i)=>round(x+transfer[i]));
 rows.push(row('Handlungskosten nach Umlage',after,after.map(()=>true),'total'));
 const war=[rnd(25,60)*1000,rnd(25,60)*1000], warVals=Array(n-2).fill(null).concat(war);
 rows.push(fixed('Wareneinsatz',warVals));
 let rates=after.map((x,i)=>i<n-2?null:round(x/war[i-(n-2)]*100));
 rows.push(row('Handlungskostenzuschlag (%)',rates,rates.map(v=>v!==null),'percent'));
 facts.push({label:'Lagerumlage',value:c.groups.join(' : ')+' = '+key.join(' : ')});
 facts.push({label:'Wareneinsatz',value:c.groups[0]+': '+money(war[0])+' · '+c.groups[1]+': '+money(war[1])});
 explain.push('Lager: '+money(amount)+' ÷ '+denom+' × '+key[0]+' = '+money(p1)+' an '+c.groups[0]+', Rest '+money(p2)+' an '+c.groups[1]+'.');
 c.groups.forEach((g,i)=>explain.push(g+': '+money(after[n-2+i])+' ÷ '+money(war[i])+' × 100 = '+percent(rates[n-2+i])));
 explain.push('Kontrolle: '+money(sum(primary))+' vor Umlage = '+money(sum(after))+' nach Umlage. Hilfskostenstellen sind vollständig entlastet.');
 let extras=[{label:'Gesamte Gemeinkosten vor Umlage in €',value:sum(primary)},{label:'Gesamte Gemeinkosten nach Umlage in €',value:round(sum(after))}];
 return {title:c.company,subtitle:multi?'Mehrstufiger BAB · allgemeine und Hilfskostenstelle':'Einstufiger BAB · Hilfskostenstelle',
 situation:'Der Großhandel '+c.company+' führt die Warengruppen '+c.groups.join(' und ')+'. Verteile zusätzliche gemeinsame Mietkosten nach dem angegebenen Schlüssel und lege anschließend die Kosten '+(multi?'des Fuhrparks auf alle empfangenden Kostenstellen und danach die Lagerkosten':'des Lagers')+' auf die Hauptkostenstellen um.',
 facts, heading:'Betriebsabrechnungsbogen (BAB)',unit:'€ · Zuschlagssätze in %',instructions:'Fülle die weißen Eingabefelder aus. Umlagen auf abgebende Kostenstellen werden mit Minuszeichen, empfangende Anteile positiv eingetragen. Runde auf zwei Nachkommastellen; einen Rundungsrest erhält die zweite Hauptkostenstelle. Die beiden Kontrollsummen müssen übereinstimmen.',
 groups:[],cols:names,rows,extras,
 help:['Mietanteil = gesamte Miete ÷ Summe der Schlüsselanteile × Anteil der jeweiligen Kostenstelle.','Vor der Umlage: zugeordnete Gemeinkosten + Mietanteil.',
 ...(multi?['Zuerst Fuhrpark vollständig umlegen, dann Zwischensummen bilden. Das Lager erhält dabei auch Fuhrparkkosten.']:[]),
 'Lagerkosten vollständig nach dem Lagerschlüssel umlegen. Abgebende Kostenstelle negativ, empfangende Kostenstellen positiv.',
 'Handlungskostenzuschlag = Handlungskosten je Warengruppe ÷ Wareneinsatz derselben Warengruppe × 100.',
 'Die Gesamtkosten bleiben unverändert. Fuhrpark und Lager müssen am Ende 0 € aufweisen.'],
 explain,verify:Math.abs(sum(primary)-sum(after))<0.005&&after.slice(0,n-2).every(e=>e===0)};
}
let mode='simple',current,checked=false,revealed=false,history=[];
function buildCase(){
 current=mode==='simple'?makeResult(false):mode==='extended'?makeResult(true):makeBAB(mode==='multi');checked=false;revealed=false;render();
}
function render(){
 document.querySelectorAll('.tab').forEach(b=>{b.classList.toggle('active',b.dataset.mode===mode);b.setAttribute('aria-pressed',String(b.dataset.mode===mode))});
 $('level').textContent=current.subtitle;$('case-title').textContent=current.title;$('situation').textContent=current.situation;
 $('facts').innerHTML=current.facts.length?'<div class="facts">'+current.facts.map(f=>'<div class="fact"><b>'+esc(f.label)+'</b>'+esc(f.value)+'</div>').join('')+'</div>':'';
 $('help-text').innerHTML='<ol>'+current.help.map(h=>'<li>'+esc(h)+'</li>').join('')+'</ol>';$('help').open=false;$('help').hidden=$('difficulty').value==='exam';
 $('table-title').textContent=current.heading;$('unit').textContent=current.unit;$('instructions').textContent=current.instructions;
 let table='<table class="'+(current.cols.length>5?'wide':'medium')+'"><thead>';
 if(current.groups.length)table+='<tr><th rowspan="2" scope="col">Posten / Beträge</th>'+current.groups.map(([l,n])=>'<th colspan="'+n+'" scope="colgroup">'+esc(l)+'</th>').join('')+'</tr><tr>';
 else table+='<tr><th scope="col">Kostenposition</th>';
 table+=current.cols.map(l=>'<th scope="col">'+esc(l)+'</th>').join('')+'</tr></thead><tbody>';
 current.rows.forEach((r,ri)=>{table+='<tr class="'+r.kind+'"><th scope="row">'+esc(r.label)+'</th>';r.values.forEach((v,ci)=>{
 if(r.inputs[ci])table+='<td><input data-row="'+ri+'" data-col="'+ci+'" data-value="'+v+'" data-blank="'+(r.blankZero&&v===0?'yes':'no')+'" inputmode="decimal" aria-label="'+esc(r.label+' – '+current.cols[ci])+'" autocomplete="off"></td>';
 else table+='<td class="'+(v===null||v===0?'na':'given')+'">'+(v===null||v===0?'—':fmt(v,r.kind==='percent'?2:0))+'</td>';
 });table+='</tr>'});
 $('table').innerHTML=table+'</tbody></table>';
 $('extra').innerHTML='<div class="extras">'+current.extras.map((x,i)=>'<div class="extra-field"><label for="extra'+i+'">'+esc(x.label)+'</label><input id="extra'+i+'" data-value="'+x.value+'" data-blank="no" inputmode="decimal" autocomplete="off"></div>').join('')+'</div>';
 $('feedback').innerHTML='';$('feedback').className='';$('explanation').hidden=true;$('explanation').innerHTML='';$('check').disabled=false;
 document.querySelectorAll('[data-value]').forEach(x=>x.oninput=()=>{x.classList.remove('ok','bad');x.removeAttribute('aria-invalid')});
 updateStats();
}
function parse(v){
 let s=v.trim().replace(/\s/g,'').replace(/€|%/g,'').replace(/−/g,'-');
 if(!s)return null;
 if(/^[+-]?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,'').replace(',','.');
 else if(/^[+-]?\d+(,\d+)?$/.test(s))s=s.replace(',','.');
 else if(!/^[+-]?\d+(\.\d+)?$/.test(s))return NaN;
 return Number(s)
}
function check(){
 if(revealed)return;
 let correct=0,all=document.querySelectorAll('[data-value]');let wrongRows=new Set(),extraWrong=false;
 all.forEach(e=>{
 let n=parse(e.value),v=+e.dataset.value,ok=(n===null&&e.dataset.blank==='yes')||(n!==null&&Number.isFinite(n)&&Math.abs(n-v)<.005);
 e.classList.toggle('ok',ok);e.classList.toggle('bad',!ok);e.setAttribute('aria-invalid',String(!ok));
 if(ok)correct++;else if(e.dataset.row!==undefined)wrongRows.add(+e.dataset.row);else extraWrong=true;
 });
 if(!checked){history.push({mode,correct,total:all.length});checked=true;updateStats()}
 let success=correct===all.length;
 $('feedback').className='feedback'+(success?'':' error');$('feedback').textContent=correct+' von '+all.length+' Feldern richtig. '+(success?'Sehr gut! Alle Zuordnungen und Berechnungen stimmen.':$('difficulty').value==='guided'?'Prüfe die markierten Felder. '+(wrongRows.size?'Kontrolliere die betroffenen Zeilen und die Summen. ':'')+(extraWrong?'Überprüfe auch die Ergebnis- bzw. Kontrollfelder.':''):'Überarbeite deine markierten Eingaben oder beginne eine neue Aufgabe.');
 if(success){explain();$('explanation').hidden=false}
}
function explain(){$('explanation').className='explain';$('explanation').innerHTML='<h3>Rechenweg und Abstimmung</h3>'+current.explain.map(t=>'<p>'+esc(t)+'</p>').join('')}
function solution(){
 if(!confirm('Musterlösung aufdecken? Der nächste Prüfdurchgang ist dann nicht mehr möglich.'))return;
 revealed=true;$('check').disabled=true;
 document.querySelectorAll('[data-value]').forEach(e=>{e.value=fmt(+e.dataset.value,Number.isInteger(+e.dataset.value)?0:2);e.className='reveal';e.readOnly=true;e.removeAttribute('aria-invalid')});
 $('feedback').className='feedback info';$('feedback').textContent='Musterlösung angezeigt. Wähle eine neue Aufgabe, um dich erneut selbst zu prüfen.';explain();$('explanation').hidden=false;
}
function updateStats(){
 let titles={simple:'Ergebnistabelle Basis',extended:'Ergebnistabelle Erweitert',bab:'BAB Einstufig',multi:'BAB Mehrstufig'};
 $('stats').innerHTML=Object.entries(titles).map(([m,t])=>{let h=history.filter(r=>r.mode===m);let acc=h.length?Math.round(sum(h.map(r=>r.correct))/sum(h.map(r=>r.total))*100)+' %':'–';return '<div class="stat"><strong>'+acc+'</strong><span>'+t+' · '+h.length+' geprüft</span></div>'}).join('')
}
function init(){
 document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;buildCase()});
 $('new-case').onclick=buildCase;$('check').onclick=check;$('solution').onclick=solution;
 $('reset').onclick=()=>{if(revealed){buildCase();return}document.querySelectorAll('[data-value]').forEach(e=>{e.value='';e.classList.remove('ok','bad');e.removeAttribute('aria-invalid')});$('feedback').innerHTML='';$('feedback').className='';$('explanation').hidden=true};
 $('difficulty').onchange=()=>{$('help').hidden=$('difficulty').value==='exam';if($('help').hidden)$('help').open=false};
 buildCase()
}
if(typeof document!=='undefined')init();
