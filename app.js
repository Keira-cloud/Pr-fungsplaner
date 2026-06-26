let liste=JSON.parse(localStorage.getItem('pruefungen')||'[]');

function speichern(){localStorage.setItem('pruefungen',JSON.stringify(liste));}

function tageDiff(d){return Math.ceil((new Date(d)-new Date())/(1000*60*60*24));}

function anzeigen(){
const ul=document.getElementById('liste');
ul.innerHTML='';

liste.sort((a,b)=>new Date(a.datum)-new Date(b.datum));

liste.forEach((p,i)=>{
let tage=tageDiff(p.datum);
let prozent = Math.min(100, Math.max(0,(1 - tage/30)*100));

const li=document.createElement('li');
li.innerHTML=`
<strong>${p.fach}</strong> (${p.kategorie})<br>
Noch ${tage} Tage<br>
Status: ${p.status}
<div class='progress'><div class='bar' style='width:${prozent}%'></div></div>
<div class='actions'>
<button onclick='toggle(${i})'>✅</button>
<button onclick='exportICS(${i})'>📅</button>
<button class='del' onclick='loeschen(${i})'>🗑️</button>
</div>`;

ul.appendChild(li);
});
}

function hinzufuegen(){
const fach=document.getElementById('fach').value;
const datum=document.getElementById('datum').value;
const kategorie=document.getElementById('kategorie').value;
if(!fach||!datum)return;

liste.push({fach,datum,kategorie,status:'offen'});
speichern();anzeigen();}

function toggle(i){liste[i].status=liste[i].status==='gelernt'?'offen':'gelernt';speichern();anzeigen();}
function loeschen(i){liste.splice(i,1);speichern();anzeigen();}

function exportICS(i){
let p=liste[i];
let content=`BEGIN:VCALENDAR
BEGIN:VEVENT
SUMMARY:${p.fach}
DTSTART:${p.datum.replace(/-/g,'')}
END:VEVENT
END:VCALENDAR`;
let blob=new Blob([content],{type:'text/calendar'});
let a=document.createElement('a');
a.href=URL.createObjectURL(blob);
a.download=p.fach+'.ics';
a.click();
}

anzeigen();

if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js');}
