{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>document.querySelector(s);
const ini=n=>n.replace(/^(Dra?\.|Psic\.)\s*/,'').split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const LOCK='<svg class="lk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
const USER='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';

const IP={users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.8c1.6.7 2.6 2.4 3 5.2"/>',
clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="m9 13 2 2 4-4"/>',
doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M8.5 17c1.3-1.6 2.3-1.6 3 0s1.7 1.4 3.5-.5"/>',
brush:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="10" r="1.2"/><circle cx="12" cy="7.5" r="1.2"/><circle cx="16" cy="10" r="1.2"/><path d="M12 21c-1.5 0-2-1-2-2s1-1.6 2-2.5 1-2.5 3-2.5h3.5"/>',
plus:'<path d="M12 5v14M5 12h14"/>',send:'<path d="M21 3 10 14"/><path d="M21 3 14.5 21l-4.5-7-7-4.5z"/>',
down:'<path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',more:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
chev:'<path d="m9 6 6 6-6 6"/>',back:'<path d="m15 6-6 6 6 6"/>',note:'<path d="M5 4h14v12l-5 5H5z"/><path d="M14 21v-5h5"/><path d="M8.5 9h7M8.5 12.5h4"/>',
grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
bubble:'<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4A8 8 0 1 1 20 12z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>',
thermo:'<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/><path d="M12 9v7"/>',
cal:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IP[n]}</svg>`;
const GIC={ac:'sun',dc:'bubble',ex:'thermo'};
const AVC=['#dcebe5','#e9e2f1','#f4e4d7','#dde7f4','#f1e0e7','#e6ebd8'];
const avs=(id)=>{let h=0;for(const c of id)h+=c.charCodeAt(0);return `background:${AVC[h%AVC.length]};color:#1b2420`};
const TH=[
 {id:'ac',n:'Activación conductual',t:[['mon','Monitoreo diario'],['ide','Identificación'],['jer','Jerarquía'],['pro','Programación']]},
 {id:'dc',n:'Defusión cognitiva',t:[['reg','Registro de pensamientos'],['dia','Diálogo con mi mente']]},
 {id:'ex',n:'Exposición',t:[['tem','Jerarquía de temores'],['gra','Gráfica de exposición']]}
];
const TASK={};TH.forEach(g=>g.t.forEach(([id,n])=>TASK[id]={n,g:g.n,gi:g.id}));
const INS={
 'DASS-21':{n:'DASS-21',d:'Depresión, ansiedad y estrés',items:21,subs:['Depresión','Ansiedad','Estrés'],cal:true},
 'AAQ-II':{n:'AAQ-II',d:'Flexibilidad y evitación experiencial',items:7,subs:['Puntaje total'],cal:true},
 'SOGS Colombia':{n:'SOGS Colombia',d:'Tamizaje de juego',items:20,subs:['Respuestas por ítem'],cal:false}
};
const COLORS=['#1f4fa8','#0e7490','#2c5cc5','#3b4f8f','#2f7a6b','#a3366b'];

const DEF={
 view:'inicio',me:null,psy:'a',pid:'a0',sec:'resumen',authTab:'in',regRole:'psy',regCode:'',regColor:'#2c5cc5',
 tests:'res',docTab:'pend',week:2,menu:false,prq:null,pforms:{},
 brand:{
  a:{name:'Dra. Laura Méndez',prof:'Psicóloga clínica',color:'#1f4fa8',code:'LM-4821'},
  b:{name:'Andrés Rojas',prof:'Psicólogo, terapias contextuales',color:'#0e7490',code:'AR-1937'}
 },
 pats:{
  a:[
   {id:'a0',name:'Prueba',age:30,since:'2 dic 2026',last:'Hoy'},
   {id:'a1',name:'Mariana Torres',age:27,since:'14 oct 2026',last:'Ayer'},
   {id:'a2',name:'Julián Castro',age:34,since:'3 nov 2026',last:'Hace 3 días'},
   {id:'a3',name:'Sofía Herrera',age:22,since:'20 nov 2026',last:'Hace 1 semana'},
   {id:'a4',name:'Camilo Ortiz',age:41,since:'8 sep 2026',last:'Hoy'}],
  b:[
   {id:'b1',name:'Valentina Díaz',age:29,since:'1 nov 2026',last:'Hoy'},
   {id:'b2',name:'Daniel Peña',age:38,since:'12 oct 2026',last:'Hace 2 días'},
   {id:'b3',name:'Natalia Gómez',age:25,since:'5 dic 2026',last:'Ayer'}]
 },
 as:{a0:{mon:1,pro:1,reg:1,tem:1},a1:{mon:1,ide:1,pro:1},a2:{reg:1,dia:1},a3:{tem:1,gra:1},a4:{mon:1,jer:1},b1:{reg:1,dia:1},b2:{mon:1,pro:1},b3:{tem:1}},
 sent:{a0:{},a1:{mon:1},a2:{reg:1},a3:{tem:1},a4:{mon:1},b1:{reg:1},b2:{},b3:{}},
 prog:{a0:[{act:'Caminar 20 minutos en el parque',when:'Martes y jueves, 7:00 a. m.',need:'Tenis y audífonos listos la noche anterior',obs:'Pereza al despertar. Plan: dejar la ropa a la vista'}],a1:[],a2:[],a3:[],a4:[],b1:[],b2:[],b3:[]},
 notes:{a0:[{d:'19 dic 2026',t:'Sesión 3. Revisamos el monitoreo de la semana 1. Se acuerda empezar programación de actividades.'},{d:'12 dic 2026',t:'Sesión 2. Explicación del modelo de activación conductual.'}]},
 obs:{a0:'El ánimo sube los días con actividad física. Revisar los domingos, que salen más bajos.'},
 weeks:{},
 tlist:[
  {id:'t1',pid:'a0',ins:'DASS-21',from:'2026-12-20',to:'2027-01-19',st:'resp',sc:{'Depresión':10,'Ansiedad':8,'Estrés':14},seen:false,when:'26 dic, 6:12 p. m.'},
  {id:'t2',pid:'a0',ins:'AAQ-II',from:'2026-12-26',to:'2027-01-25',st:'pend'},
  {id:'t8',pid:'a0',ins:'SOGS Colombia',from:'2027-01-03',to:'2027-02-02',st:'prog'},
  {id:'t3',pid:'a1',ins:'AAQ-II',from:'2026-12-15',to:'2027-01-14',st:'resp',sc:{'Puntaje total':24},seen:true,when:'18 dic, 9:40 a. m.'},
  {id:'t4',pid:'a2',ins:'DASS-21',from:'2026-12-22',to:'2027-01-21',st:'pend'},
  {id:'t5',pid:'a4',ins:'SOGS Colombia',from:'2026-12-10',to:'2027-01-09',st:'resp',sc:{'Respuestas por ítem':'Sin calificación'},seen:false,when:'23 dic, 4:05 p. m.'},
  {id:'t6',pid:'b1',ins:'DASS-21',from:'2026-12-18',to:'2027-01-17',st:'resp',sc:{'Depresión':6,'Ansiedad':12,'Estrés':10},seen:false,when:'24 dic, 11:20 a. m.'},
  {id:'t7',pid:'b3',ins:'AAQ-II',from:'2026-12-26',to:'2027-01-25',st:'pend'}],
 docs:[
  {pid:'a0',n:'Consentimiento informado',st:'psy'},
  {pid:'a1',n:'Consentimiento informado',st:'closed'},
  {pid:'a2',n:'Consentimiento informado',st:'pat'},
  {pid:'a3',n:'Consentimiento informado',st:'closed'},
  {pid:'a4',n:'Consentimiento informado',st:'psy'},
  {pid:'b1',n:'Consentimiento informado',st:'closed'},
  {pid:'b2',n:'Consentimiento informado',st:'psy'},
  {pid:'b3',n:'Consentimiento informado',st:'pat'}],
 signed:{a:false,b:false},
 acc:[
  {mail:'laura.mendez@correo.com',pass:'demo1234',role:'psy',psy:'a'},
  {mail:'andres.rojas@correo.com',pass:'demo1234',role:'psy',psy:'b'},
  {mail:'prueba@correo.com',pass:'demo1234',role:'pat',pid:'a0'}]
};
let S=JSON.parse(JSON.stringify(DEF));
const H=self.claude?.hot;const LS='nombre-app-prototipo-v2';
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem(LS)||'null')}catch(e){return null}}
H?.snapshot(()=>S);

const B=()=>S.brand[S.psy];
const pats=()=>S.pats[S.psy];
const P=id=>Object.values(S.pats).flat().find(p=>p.id===id);
const psyOf=pid=>Object.keys(S.pats).find(k=>S.pats[k].some(p=>p.id===pid));
const myTests=()=>S.tlist.filter(t=>pats().some(p=>p.id===t.pid));
const fmt=d=>{const [y,m,dd]=d.split('-').map(Number);return new Date(y,m-1,dd).toLocaleDateString('es-CO',{day:'numeric',month:'short',year:'numeric'})};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const addDays=(d,n)=>{const [y,m,dd]=d.split('-').map(Number);const x=new Date(y,m-1,dd+n);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const wk=pid=>S.weeks[pid]||(S.weeks[pid]=[{n:1,st:'cerrada',r:'7–13 dic'},{n:2,st:'cerrada',r:'14–20 dic'},{n:3,st:'abierta',r:'21–27 dic'},{n:4,st:'bloqueada',r:'28 dic–3 ene'}]);
const stTag=t=>t.st==='resp'?(t.seen?'<span class="tag ok">Revisada</span>':'<span class="tag b">Sin revisar</span>'):t.st==='pend'?'<span class="tag w">Esperando respuesta</span>':'<span class="tag">Programada</span>';

const DN=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];const HRS=['7:00','9:00','11:00','13:00','15:00','17:00','19:00','21:00'];
function seed(str){let h=7;for(const c of str)h=(h*31+c.charCodeAt(0))%9973;return()=>(h=(h*1103+12345)%9973)/9973}
function mood(pid){const R=seed(pid);return HRS.map((h,hi)=>DN.map((d,di)=>{let v=5+R()*3.2-(di===6?2.4:0)+(hi===3?1.6:0)-(hi===5?1.2:0)+(pid.length%3===0?.4:0);return Math.max(1,Math.min(9,Math.round(v)))}))}
const dayAvg=pid=>{const g=mood(pid);return DN.map((d,di)=>Math.round(g.reduce((a,r)=>a+r[di],0)/g.length*10)/10)};
const shade=v=>`color-mix(in srgb,var(--brand) ${Math.round(6+v*6.5)}%,var(--bg))`;
function heat(pid){const g=mood(pid);const avg=dayAvg(pid);const lo=avg.indexOf(Math.min(...avg));
 return `<div class="hm" role="table" aria-label="Ánimo por hora y día, de 0 a 10"><span></span>${DN.map((d,i)=>`<span class="dh">${d}</span>`).join('')}${g.map((row,hi)=>`<span>${HRS[hi]}</span>${row.map((v,di)=>`<i class="${di===lo?'lo':''}" style="background:${shade(v)}" title="${DN[di]} ${HRS[hi]}: ánimo ${v}" aria-label="${DN[di]} ${HRS[hi]}, ánimo ${v}">${v}</i>`).join('')}`).join('')}<span class="avl">Prom.</span>${avg.map(v=>`<span class="avg">${n1(v)}</span>`).join('')}</div>
 <div class="scale"><span>Ánimo 1</span><span class="sc">${[1,3,5,7,9].map(v=>`<i style="background:${shade(v)}"></i>`).join('')}</span><span>9</span><span style="margin-left:12px;display:inline-flex;align-items:center;gap:6px"><i style="width:14px;height:14px;outline:2px solid var(--hl);outline-offset:-2px;border-radius:2px;display:inline-block"></i>Día más bajo: ${DN[lo]}</span></div>`}
const strip=pid=>P(pid)?.fresh?'<span class="sm mut">Sin registros todavía</span>':`<span class="strip" aria-label="Ánimo de los últimos 7 días">${dayAvg(pid).map((v,i)=>`<i style="background:${shade(v)}" title="${DN[i]}: ${String(v).replace('.',',')}"></i>`).join('')}</span>`;
const n1=v=>String(v).replace('.',',');
function fieldErr(id,m){const i=$('#'+id);i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',id+'e');$('#'+id+'e')?.remove();i.insertAdjacentHTML('afterend',`<div class="err" id="${id}e">${esc(m)}</div>`);i.focus()}
function toast(m){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.innerHTML=ic('check');t.append(m);document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
let lastFocus=null;
function modal(html){close();lastFocus=document.activeElement;const o=document.createElement('div');o.className='ov';o.id='ov';o.innerHTML='<div class="mod" role="dialog" aria-modal="true">'+html+'</div>';document.body.appendChild(o);o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-close]'))close()});o.querySelector('input,select,button')?.focus()}
function close(){if(!$('#ov'))return;$('#ov').remove();if(lastFocus&&document.contains(lastFocus))lastFocus.focus()}
addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#ov'))close();else if(S.menu){S.menu=false;render(true)}}});

const PRODUCT='#2c5cc5';
function setBrand(){document.documentElement.style.setProperty('--brand',(S.view==='inicio'||S.view==='login')?PRODUCT:(S.view==='portal'?S.brand[psyOf(S.pid)]:B()).color)}
function go(v){if(location.hash==='#'+v)render();else location.hash=v}

function header(){return ''}
function rail(){
 const unseen=myTests().filter(t=>t.st==='resp'&&!t.seen).length;
 const pend=S.docs.filter(d=>pats().some(p=>p.id===d.pid)&&d.st==='psy').length;
 const cur=S.view==='ficha'?'pacientes':S.view;
 const L=[['pacientes','Pacientes','users',0],['pruebas','Pruebas','clip',unseen],['documentos','Documentos','doc',pend],['perfil','Mi perfil y marca','brush',0]];
 const nav=L.map(([h,n,i,c])=>`<a href="#${h}" ${cur===h?'aria-current="page"':''} title="${n}" aria-label="${n}${c?', '+c+' pendientes':''}">${ic(i)}<span class="lb" aria-hidden="true">${n==='Mi perfil y marca'?'Perfil':n}</span>${c?`<span class="cnt" aria-hidden="true">${c}</span>`:''}</a>`);
 nav.splice(2,0,`<button class="fab" type="button" data-newpat aria-label="Registrar paciente" title="Registrar paciente">${ic('plus')}</button>`);
 return `<aside class="rail" aria-label="Menú principal"><span class="rlogo" title="Nombre de la app">Logo</span>
 <nav class="rnav">${nav.join('')}</nav>
 <a href="#inicio" class="out" data-logout title="Cerrar sesión" aria-label="Cerrar sesión">${ic('back')}</a></aside>`;
}
function panel(){
 const b=B();let v=S.view;if(v==='ficha'&&!P(S.pid))v='pacientes';const open=S.pnl?'open':'';
 const head=(t,extra='')=>`<div class="pn-h"><div class="pn-who"><span class="mark">${esc(ini(b.name))}</span><div><b>${esc(b.name)}</b><span>${esc(b.prof)}</span></div></div>${extra}</div>
 <button class="pn-tg" type="button" data-pnl aria-expanded="${!!S.pnl}">${esc(t)}${ic('chev','s')}</button>`;
 const code=`<div class="pn-card"><p>Código para tus pacientes</p><div class="row"><b>${esc(b.code)}</b><button class="btn sq" data-share aria-label="Copiar mensaje con tu código">${ic('copy')}</button></div><span>Lo escriben al crear su cuenta y quedan vinculados solo a ti.</span></div>`;
 const it=(attr,label,on,icn,cnt,cls='')=>`<li><button ${attr} aria-current="${on}" class="${cls}">${icn||''}<span>${label}</span>${cnt?`<span class="pc">${cnt}</span>`:''}</button></li>`;
 let body='';
 if(v==='pacientes'){const list=pats();body=`<h4 class="pn-t">Tus pacientes <span class="pc">${list.length}</span></h4><ul class="pn-l">${list.map(p=>{const s=Object.keys(S.sent[p.id]||{}).length;return `<li><button data-open="${p.id}"><span class="av" style="${avs(p.id)}">${esc(ini(p.name))}</span><span>${esc(p.name)}</span>${s?`<span class="pc hl" aria-label="${s} por revisar">${s}</span>`:''}</button></li>`}).join('')}</ul><button class="pn-new" data-newpat>${ic('plus','s')}Registrar paciente</button>`}
 else if(v==='ficha'){const p=P(S.pid);const as=S.as[p.id]||{};const sent=S.sent[p.id]||{};const nt=(S.notes[p.id]||[]).length;const tp=S.tlist.filter(t=>t.pid===p.id).length;const dc=S.docs.filter(d=>d.pid===p.id).length;
  body=`<a href="#pacientes" class="pn-back">${ic('back','s')}Todos los pacientes</a><div class="pn-pat"><span class="av" style="${avs(p.id)}">${esc(ini(p.name))}</span><b>${esc(p.name)}</b></div>
  <ul class="pn-l">${it('data-sec="resumen"','Resumen',S.sec==='resumen',ic('grid','s'))}</ul>
  ${TH.map(g=>{const n=g.t.filter(([id])=>as[id]).length;return `<h4 class="pn-g">${ic(GIC[g.id],'s')}<span>${g.n}</span><span class="pc">${n}/${g.t.length}</span></h4><ul class="pn-tree">${g.t.map(([id,n])=>it(`data-sec="${id}"`,n,S.sec===id,`<span class="dot ${as[id]?'on':''}" aria-hidden="true"></span>`,sent[id]?'Nuevo':'',sent[id]?'new':'')).join('')}</ul>`}).join('')}
  <h4 class="pn-g">${ic('heart','s')}<span>Seguimiento</span></h4><ul class="pn-tree">${it('data-sec="notas"','Notas y reflexiones',S.sec==='notas','',nt)}${it('data-sec="pruebasp"','Pruebas psicométricas',S.sec==='pruebasp','',tp)}${it('data-sec="docsp"','Documentos',S.sec==='docsp','',dc)}</ul>
  <p class="pn-leg"><span><i class="dot on"></i>Asignada</span><span><i class="dot"></i>Sin asignar</span></p>`}
 else if(v==='pruebas'){const T=myTests();body=`<h4 class="pn-t">Pruebas</h4><ul class="pn-l">${it('data-tt="res"','Respuestas',S.tests==='res',ic('check','s'),T.filter(t=>t.st==='resp'&&!t.seen).length)}${it('data-tt="env"','Enviadas',S.tests==='env',ic('send','s'),T.filter(t=>t.st!=='resp').length)}${it('data-tt="ins"','Instrumentos',S.tests==='ins',ic('clip','s'))}</ul>
  <h4 class="pn-g"><span>Instrumentos</span></h4><ul class="pn-tree">${Object.values(INS).map(i=>`<li><button data-tt="ins" aria-current="false"><span>${i.n}</span><span class="pc">${T.filter(t=>t.ins===i.n).length}</span></button></li>`).join('')}</ul><button class="pn-new" data-send="">${ic('send','s')}Enviar prueba</button>`}
 else if(v==='documentos'){const D=S.docs.filter(d=>pats().some(p=>p.id===d.pid));body=`<h4 class="pn-t">Documentos</h4><ul class="pn-l">${it('data-dt="pend"','Por firmar',S.docTab==='pend',ic('pen','s'),D.filter(d=>d.st==='psy').length)}${it('data-dt="pat"','En el paciente',S.docTab==='pat',ic('clock','s'),D.filter(d=>d.st==='pat').length)}${it('data-dt="closed"','Cerrados',S.docTab==='closed',ic('lock','s'),D.filter(d=>d.st==='closed').length)}</ul><button class="pn-new" data-newdoc>${ic('send','s')}Enviar documento</button>`}
 else if(v==='perfil'){body=`<h4 class="pn-t">Así te ven tus pacientes</h4><div class="pn-prev" style="--brand:${b.color}"><div class="bt"><span class="mark">${esc(ini(b.name))}</span><div><b>${esc(b.name)}</b><span>${esc(b.prof)}</span></div></div><p>Hola, Prueba. Esto es lo que te dejaron para esta semana.</p></div><button class="pn-new" data-asp>${ic('eye','s')}Abrir el portal de ejemplo</button>`}
 const tg={pacientes:'Tus pacientes',ficha:'Secciones de la ficha',pruebas:'Secciones de pruebas',documentos:'Listas de documentos',perfil:'Vista del paciente'}[v]||'Menú';
 return `<aside class="pnl ${open}" aria-label="${tg}">${head(tg)}<div class="pn-b">${body}</div>${code}</aside>`;
}
function crumbs(){const v=S.view;const N={pacientes:'Pacientes',pruebas:'Pruebas psicométricas',documentos:'Documentos',perfil:'Mi perfil y marca'};
 const c=v==='ficha'&&P(S.pid)?[['pacientes','Pacientes'],[null,P(S.pid)?.name||'Ficha'],[null,S.sec==='resumen'?'Resumen':(TASK[S.sec]?.n||{notas:'Notas y reflexiones',pruebasp:'Pruebas psicométricas',docsp:'Documentos'}[S.sec])]]:[[null,N[v]]];
 return `<nav class="crumbs" aria-label="Ruta">${[[ 'pacientes','Inicio del panel'],...c].map(([h,n],i,a)=>i===a.length-1?`<span aria-current="page">${esc(n)}</span>`:h?`<a href="#${h}">${esc(n)}</a>`:`<span>${esc(n)}</span>`).join('<span class="sep" aria-hidden="true">/</span>')}</nav>`}
/* ---------- LOGIN ---------- */
function vLogin(){
 const b=B();const reg=S.authTab==='up';
 const linked=Object.entries(S.brand).find(([k,v])=>v.code.toUpperCase()===S.regCode.trim().toUpperCase());
 return `<div class="authtop"><a href="#inicio" class="appmark" style="color:inherit;text-decoration:none"><i>Logo</i>Nombre de la app</a><a href="#inicio" class="btn q">${ic('back','s')}Volver al inicio</a></div><div class="auth" id="main"><section class="art"><div class="appmark"><i>Logo</i>Nombre de la app</div>
 <div><h1>Tu consulta y el proceso de tus pacientes, en un solo lugar</h1><p style="margin-top:14px">Cada psicólogo tiene su propio espacio con su marca. Sus pacientes entran con su cuenta y solo ven lo que su psicólogo les habilita.</p></div>
 <div><div class="artmap" aria-hidden="true">${mood('arte').flat().slice(0,42).map(v=>`<i style="opacity:${(.12+v*.095).toFixed(2)}"></i>`).join('')}</div><p class="artcap">Así se ve una semana de ánimo de un paciente, hora a hora</p></div>
 <div class="codechip">Cada psicólogo tiene su código, por ejemplo <b>${esc(S.brand.a.code)}</b></div></section>
 <section class="form"><h2>${reg?'Crear cuenta':'Entrar a tu cuenta'}</h2>
 <div class="tabs" role="tablist"><button role="tab" data-at="in" aria-selected="${!reg}">Iniciar sesión</button><button role="tab" data-at="up" aria-selected="${reg}">Crear cuenta</button></div>
 ${reg?regForm(linked):`<form id="flog">
  <div class="f"><label for="luser">Usuario o correo</label><input id="luser" type="text" autocomplete="username" spellcheck="false" autocapitalize="none" value="laura.mendez@correo.com"></div>
  <div class="f"><label for="lpass">Contraseña</label><input id="lpass" type="password" autocomplete="current-password" value="demo1234"></div>
  <div class="row" style="justify-content:flex-end;margin-bottom:14px"><a href="#login" class="sm" data-forgot>Olvidé mi contraseña</a></div>
  <p class="demoacc">Cuentas de ejemplo, todas con la contraseña <b>demo1234</b>: <b>laura.mendez@correo.com</b> y <b>andres.rojas@correo.com</b> (psicólogos), <b>prueba@correo.com</b> (paciente).</p>
  <button class="btn p" type="submit" style="width:100%">Entrar</button>
 </form>`}
 </section></div>`;
}
function regForm(linked){
 const psy=S.regRole==='psy';
 return `<div class="pick"><button type="button" data-role="psy" aria-pressed="${psy}"><b>Soy psicólogo</b><span>Creo mi espacio y mi marca</span></button><button type="button" data-role="pat" aria-pressed="${!psy}"><b>Soy paciente</b><span>Me uno con el código de mi psicólogo</span></button></div>
 <form id="freg">${psy?`
  <div class="g2"><div class="f"><label for="rname">Nombre como quieres que aparezca</label><input id="rname" type="text" autocomplete="name" placeholder="Ej.: Dra. Ana Ruiz"></div>
  <div class="f"><label for="rprof">Profesión o enfoque</label><input id="rprof" type="text" autocomplete="organization-title" placeholder="Ej.: Psicóloga clínica"></div></div>
  <div class="f"><label for="rmail">Correo</label><input id="rmail" type="email" autocomplete="email" spellcheck="false" placeholder="tu@correo.com"></div>
  <div class="f"><label for="rpass">Contraseña</label><input id="rpass" type="password" autocomplete="new-password"></div>
  <div class="f"><label for="rlogo">Logo</label><div class="upl"><div class="mark" style="background:${S.regColor}">Aa</div><div style="flex:1"><input id="rlogo" type="file" accept="image/*" style="font-size:14px"><div class="sm mut">Si no subes logo usamos tus iniciales</div></div></div></div>
  <div class="f"><label>Color de tu marca</label><div class="swatches">${COLORS.map(c=>`<button type="button" data-rc="${c}" aria-label="Color ${c}" aria-pressed="${S.regColor===c}" style="background:${c}"></button>`).join('')}</div></div>
  <button class="btn p" type="submit" style="width:100%">Crear mi espacio</button>
  <p class="sample">Al crear tu espacio recibes un código para que tus pacientes se registren contigo.</p>`:`
  <div class="f"><label for="rcode">Código de tu psicólogo</label><input id="rcode" type="text" placeholder="Ej.: LM-4821" value="${esc(S.regCode)}" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-describedby="rcodeh"><div class="sm mut" id="rcodeh" style="margin-top:6px">Códigos de ejemplo: ${Object.values(S.brand).map(v=>esc(v.code)).join(' o ')}</div></div>
  ${linked?`<div class="link" style="--brand:${linked[1].color}"><div class="mark" style="background:${linked[1].color}">${esc(ini(linked[1].name))}</div><div><b>Te vas a unir a ${esc(linked[1].name)}</b><div class="sm mut">${esc(linked[1].prof)}. Solo esta persona verá tu proceso.</div></div></div>`:S.regCode.trim()?`<div class="link"><div class="sm">No encontramos ese código. Revísalo con tu psicólogo.</div></div>`:''}
  <div class="g2"><div class="f"><label for="pname">Nombre completo</label><input id="pname" type="text" autocomplete="name"></div><div class="f"><label for="pdoc">Documento</label><input id="pdoc" type="text" inputmode="numeric"></div></div>
  <div class="f"><label for="pmail">Correo</label><input id="pmail" type="email" autocomplete="email" spellcheck="false"></div>
  <div class="f"><label for="ppass">Contraseña</label><input id="ppass" type="password" autocomplete="new-password"></div>
  <button class="btn p" type="submit" style="width:100%">Crear mi cuenta</button>`}
 </form>`;
}


/* ---------- LANDING ---------- */
const PEX=[['7579312','Un psicólogo conversa con su paciente en el consultorio'],['3958422','Una terapeuta toma notas durante la sesión'],['33359322','Una mujer escribe en su cuaderno sentada en casa']];
function pexImg(n,w,h,cls,lazy){const [id,alt]=PEX[n];const u=x=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${x}`;
 return `<figure class="hw-ph ${cls||''}"><img src="${u(1200)}" srcset="${u(640)} 640w, ${u(1200)} 1200w, ${u(1800)} 1800w" sizes="${cls==='bg'?'100vw':'(max-width:900px) 100vw, 50vw'}" width="${w}" height="${h}" alt="${alt}" ${lazy?'loading="lazy"':'fetchpriority="high"'} decoding="async" onerror="this.parentNode.classList.add('off')"></figure>`}
function siteHead(){return `<header class="hw-top"><div class="hw-in"><a href="#inicio" class="appmark"><i>Logo</i>Nombre de la app</a>
 <nav aria-label="Secciones"><button data-goto="como">Cómo funciona</button><button data-goto="psi">La ficha</button><button data-goto="pac">El portal</button><button data-goto="marca">Tu marca</button></nav>
 <div class="acts"><a href="#login" class="hw-btn q" data-at="in">Entrar</a><a href="#login" class="hw-btn p" data-at="up" data-role="psy">Crear cuenta</a></div></div></header>`}
function homeShot(){
 const m=mood('a0');const avg=DN.map((_,di)=>m.reduce((a,r)=>a+r[di],0)/m.length);const lo=avg.indexOf(Math.min(...avg));
 const hm=`<div class="hs-hm"><span></span>${DN.map((d,i)=>`<span class="${i===lo?'lo':''}">${d}</span>`).join('')}${m.map((row,hi)=>`<span>${HRS[hi]}</span>`+row.map(v=>`<i style="background:${shade(v)}"></i>`).join('')).join('')}</div>`;
 const tree=(g,n,items)=>`<p class="hs-g">${g}<span>${n}</span></p><ul>${items.map(([t,on,nw])=>`<li class="${on?'on':''}"><i></i>${t}${nw?'<b>Nuevo</b>':''}</li>`).join('')}</ul>`;
 return `<div class="hs" role="img" aria-label="Captura del sistema: ficha de un paciente con las terapias a la izquierda y su mapa de ánimo de la semana">
 <div class="hs-rail"><span class="hs-logo">Logo</span>${['users','clip','doc','brush'].map((i,k)=>`<span class="${k===0?'on':''}">${ic(i)}</span>`).join('')}</div>
 <div class="hs-pn"><div class="hs-who"><span>P</span><div><b>Prueba</b><small>30 años</small></div></div>
 <p class="hs-res">Resumen</p>
 ${tree('Activación Conductual','2 de 4',[['Monitoreo diario',1,1],['Identificación',1],['Jerarquía',0],['Programación',0]])}
 ${tree('Defusión Cognitiva','1 de 2',[['Registro de pensamientos',1],['Diálogo con mi mente',0]])}
 ${tree('Exposición','0 de 2',[['Jerarquía de temores',0],['Gráfica de exposición',0]])}</div>
 <div class="hs-main"><p class="hs-cr">Pacientes / Prueba / Resumen</p><p class="hs-k">Semana 3, del 21 al 27 de diciembre</p><p class="hs-h">El ánimo baja los domingos</p>
 <div class="hs-grid"><div class="hs-card">${hm}</div><div class="hs-nums"><p><b>6,6</b>disfrute</p><p><b>6,4</b>importancia</p><p><b>${n1(Math.round(avg.reduce((a,b)=>a+b,0)/7*10)/10)}</b>ánimo</p></div></div></div></div>`;
}
function vInicio(){
 const ba=S.brand.a,bb=S.brand.b;
 return `<div class="hw">${siteHead()}<main id="main">
 <section class="hw-hero"><div class="hw-in">
  <div class="hw-intro"><h1>Lo que pasa entre una sesión y la otra</h1><p>Le asignas tareas a tu paciente, las llena en casa y llegas a la siguiente sesión sabiendo cómo le fue. Con tu nombre y tu logo.</p>
  <div class="hw-row"><a href="#login" class="hw-btn p" data-at="up" data-role="psy">Crear mi espacio de psicólogo</a><a href="#login" class="hw-btn" data-at="up" data-role="pat">Tengo un código</a></div>
  <p class="hw-alt">¿Ya tienes cuenta? <a href="#login" data-at="in">Entra aquí</a></p></div>
  <div class="hw-shot">${homeShot()}</div></div></section>

 <section class="hw-sec hw-como hw-pho" id="como">${pexImg(0,1800,1200,'bg',1)}<div class="hw-in">
  <div class="hw-txt"><h2>Tu paciente se une con tu código y no ve a nadie más</h2>
  <ol class="hw-steps"><li><span>1</span><div><h3>Creas tu espacio</h3><p>Escribes tu nombre y tu profesión, subes tu logo y eliges tu color.</p></div></li>
  <li><span>2</span><div><h3>Le pasas tu código</h3><p>Por WhatsApp, en la sesión o por correo. Cada psicólogo tiene uno propio.</p><p class="hw-code">Tu código se ve así: <b>${esc(S.brand.a.code)}</b></p></div></li>
  <li><span>3</span><div><h3>Trabaja entre sesiones</h3><p>Ve solo las tareas que le habilitas, te las envía y lo enviado queda bloqueado.</p></div></li></ol></div></div></section>

 <section class="hw-sec hw-psi hw-pho" id="psi">${pexImg(1,1800,1200,'bg',1)}<div class="hw-in">
  <div class="hw-txt"><h2>Una ficha ordenada por terapia, no una página eterna</h2>
  <p>Cada terapia trae sus tareas. Las prendes o apagas con un interruptor y los promedios salen solos.</p>
  <dl class="hw-dl"><div><dt>Activación Conductual</dt><dd>Monitoreo diario, identificación, jerarquía y programación de actividades</dd></div>
  <div><dt>Defusión Cognitiva</dt><dd>Registro de pensamientos y diálogo con mi mente</dd></div>
  <div><dt>Exposición</dt><dd>Jerarquía de temores con escala USA de 0 a 100 y su gráfica</dd></div>
  <div><dt>Seguimiento</dt><dd>Notas privadas, DASS-21, AAQ-II, SOGS Colombia y consentimientos con tu firma</dd></div></dl></div>
  <div class="hw-jer" aria-hidden="true"><p class="t">Jerarquía de temores</p>${[['Hablar en una reunión',85],['Llamar a un desconocido',60],['Pedir un favor',40],['Saludar en el ascensor',20]].map(([t,v])=>`<div><span>${t}<i style="--v:${v}%"></i></span><b>${v}</b></div>`).join('')}</div></div></section>

 <section class="hw-sec hw-pac hw-pho rev" id="pac">${pexImg(2,1800,1200,'bg',1)}<div class="hw-in">
  <div class="hw-portal" aria-hidden="true" style="--brand:${S.brand.a.color}"><div class="pt"><small>${esc(S.brand.a.name)}</small><b>Hola, Prueba</b><span>1 de 4 tareas enviadas</span></div>
  ${[['Monitoreo diario','Para hoy'],['Programación de actividades','Por hacer'],['Registro de pensamientos','Enviada']].map(([t,st])=>`<p><span>${t}</span><em class="${st==='Enviada'?'ok':''}">${st}</em></p>`).join('')}</div>
  <div class="hw-txt"><h2>Tu paciente ve solo lo que toca esta semana</h2>
  <p>Entra con su cuenta desde el celular. Ve sus tareas, las pruebas que le habilitaste y los documentos por firmar. Puede guardar un borrador y seguir después.</p>
  <ul class="hw-ul"><li>Cada tarea le explica qué anotar</li><li>Las pruebas le aparecen el día que elijas y vencen solas</li><li>Lee el consentimiento con calma y lo firma ahí mismo</li></ul></div></div></section>

 <section class="hw-sec hw-marca" id="marca"><div class="hw-in">
  <div class="hw-txt"><h2>Tus pacientes ven tu marca, no la nuestra</h2><p>Nombre, profesión, logo y color los pones tú. Así se ve el portal de dos psicólogos de ejemplo.</p></div>
  <div class="hw-brands">${[ba,bb].map(b=>`<div style="--c:${b.color}"><div class="bt"><span class="mark">${esc(ini(b.name))}</span><div><b>${esc(b.name)}</b><span>${esc(b.prof)}</span></div></div><p>Código para sus pacientes <b>${esc(b.code)}</b></p></div>`).join('')}</div></div></section>

 <section class="hw-cta"><div class="hw-in"><h2>Arma tu espacio y comparte tu código con tu primer paciente</h2>
  <div class="hw-row"><a href="#login" class="hw-btn w" data-at="up" data-role="psy">Crear mi espacio</a><a href="#login" class="hw-btn o" data-at="in">Ya tengo cuenta</a></div></div></section>
 </main><footer class="hw-foot"><div class="hw-in"><span class="appmark"><i>Logo</i>Nombre de la app</span><span>Prototipo. Todos los nombres y datos son de ejemplo.</span>
 <span>Fotos de Pexels: ${PEX.map(([id],i)=>`<a href="https://www.pexels.com/photo/${id}/">${i+1}</a>`).join(', ')}</span></div></footer></div>`;
}
/* ---------- PACIENTES ---------- */
function vPacientes(){
 const b=B();const list=pats();const q=(S.q||'').toLowerCase();const fl=S.fl||'all';
 const sentN=p=>Object.keys(S.sent[p.id]||{}).length;const recent=p=>/Hoy|Ayer/.test(p.last);
 const F={all:()=>true,rev:p=>sentN(p)>0,quiet:p=>!recent(p)};
 const rows=list.filter(p=>p.name.toLowerCase().includes(q)&&F[fl](p));
 const unseen=myTests().filter(t=>t.st==='resp'&&!t.seen).length;
 const toReview=list.reduce((a,p)=>a+sentN(p),0);
 if(!list.length)return `<main class="wrap"><div class="ph1"><div><h1>Pacientes</h1><p>Todavía no tienes pacientes vinculados</p></div><div class="row"><button class="btn p" data-newpat>${ic('plus')}Registrar paciente</button></div></div>
 <div class="empty" style="margin-top:24px">${ic('users')}<b>Comparte tu código ${esc(b.code)} con tu primer paciente</b><span class="mut">Cuando se registre con ese código, aparece aquí y puedes asignarle tareas. También puedes registrarlo tú.</span><div class="row"><button class="btn p" data-share>${ic('copy','s')}Copiar mensaje con tu código</button><button class="btn" data-newpat>${ic('plus','s')}Registrar paciente</button></div></div></main>`;
 const chip=(k,n,c)=>`<button data-fl="${k}" aria-pressed="${fl===k}">${n} <span>${c}</span></button>`;
 return `<main class="wrap"><div class="ph1"><div><h1>Pacientes</h1><p>${list.length} personas vinculadas a tu cuenta con el código ${esc(b.code)}</p></div>
 <div class="row"><button class="btn p" data-newpat>${ic('plus')}Registrar paciente</button></div></div>
 <div class="facts"><p class="hlf"><b>${toReview}</b>tareas enviadas por revisar</p><p><b>${unseen}</b>pruebas sin revisar</p><p><b>${list.filter(recent).length}</b>activos en los últimos 2 días</p></div>
 <div class="tools"><div class="srch">${ic('search')}<label for="psearch" class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Buscar paciente</label><input id="psearch" type="search" placeholder="Buscar por nombre" value="${esc(S.q||'')}"></div>
 <div class="seg2" role="group" aria-label="Filtrar pacientes">${chip('all','Todos',list.length)}${chip('rev','Por revisar',list.filter(F.rev).length)}${chip('quiet','Sin actividad reciente',list.filter(F.quiet).length)}</div></div>
 <div class="tbl"><table class="stack"><thead><tr><th>Paciente</th><th>Ánimo, 7 días</th><th>Tareas</th><th>Por revisar</th><th>Última actividad</th><th><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Abrir</span></th></tr></thead><tbody>
 ${rows.map(p=>{const a=Object.keys(S.as[p.id]||{});const s=sentN(p);const pc=a.length?Math.round(a.filter(id=>(S.sent[p.id]||{})[id]).length/a.length*100):0;return `<tr class="click" data-open="${p.id}"><td><span class="pn"><span class="av" style="${avs(p.id)}">${esc(ini(p.name))}</span><span>${esc(p.name)}<span class="sub">${esc(p.age)} años, desde ${esc(p.since)}</span></span></span></td><td>${strip(p.id)}</td><td><span class="prog"><span class="bar"><i style="width:${pc}%"></i></span>${a.length} ${a.length===1?'activa':'activas'}</span></td><td>${s?`<span class="tag b">${s} enviada${s>1?'s':''}</span>`:'<span class="tag nb mut">Al día</span>'}</td><td>${esc(p.last)}</td><td style="text-align:right"><button class="btn q" data-open="${p.id}" aria-label="Abrir ficha de ${esc(p.name)}"><span class="sm">Abrir ficha</span>${ic('chev','s chev')}</button></td></tr>`}).join('')||`<tr><td colspan="6"><div class="empty" style="border:0">${ic('search')}<b>Nadie coincide con esa búsqueda</b><span class="mut">Revisa el nombre o cambia el filtro.</span></div></td></tr>`}
 </tbody></table></div><p class="sample">Pacientes y datos inventados para el prototipo. Cambia de profesional en la barra de arriba para ver que cada uno tiene sus propios pacientes.</p></main>`;
}
/* ---------- FICHA ---------- */
function vFicha(){
 let p=P(S.pid);if(!p||psyOf(p.id)!==S.psy){p=pats()[0];if(!p)return vPacientes();S.pid=p.id}
 const as=S.as[p.id]||(S.as[p.id]={});const sent=S.sent[p.id]||{};
 const item=(id,n,dot)=>`<li><button data-sec="${id}" aria-current="${S.sec===id}">${dot===undefined?ic(id==='resumen'?'grid':id==='notas'?'note':id==='pruebasp'?'clip':'doc','s'):`<span class="dot ${dot?'on':''}"></span>`}${n}${sent[id]?'<span class="new" title="Enviada por el paciente"></span>':''}</button></li>`;
 const side=`<aside class="side" aria-label="Secciones de la ficha"><div class="groups"><ul>${item('resumen','Resumen')}</ul>
 ${TH.map(g=>`<h4>${ic(GIC[g.id],'s')}${g.n}</h4><ul>${g.t.map(([id,n])=>item(id,n,!!as[id])).join('')}</ul>`).join('')}
 <h4>${ic('heart','s')}Seguimiento</h4><ul>${item('notas','Notas y reflexiones')}${item('pruebasp','Pruebas psicométricas')}${item('docsp','Documentos')}</ul></div>
 <div class="legend"><span><i class="dot on"></i>Asignada</span><span><i class="dot"></i>Sin asignar</span><span><i class="new" style="margin:0"></i>Por revisar</span></div></aside>`;
 return `<main class="wrap">
 <div class="phd"><div class="who2"><span class="av l" style="${avs(p.id)}">${esc(ini(p.name))}</span><div><h1>${esc(p.name)}</h1><div class="meta"><span>${ic('user','s')}${esc(p.age)} años</span><span>${ic('cal','s')}En proceso desde ${esc(p.since)}</span><span>${ic('clock','s')}Última actividad: ${esc(p.last)}</span></div></div></div>
 <div class="row"><button class="btn" data-asp>${ic('eye')}Ver como paciente</button><button class="btn p" data-send="${p.id}">${ic('send')}Enviar prueba</button>
 <div class="menu"><button class="btn sq" data-menu aria-expanded="${S.menu}" aria-label="Más opciones">${ic('more')}</button>${S.menu?`<div class="pop"><button data-exp>Exportar ficha completa</button><button data-backup>Copia de seguridad</button><button data-arch>Archivar paciente</button><hr><button class="dz" data-del>Eliminar paciente…</button></div>`:''}</div></div></div>
 <div class="fic"><section>${section(p)}</section></div></main>`;
}
function taskHead(p,id){
 const on=!!(S.as[p.id]||{})[id];const sent=(S.sent[p.id]||{})[id];const fn1=esc(p.name.split(' ')[0]);
 return `<div class="ph1" style="margin-bottom:18px"><div><div class="kick">${ic(GIC[TASK[id].gi],'s')}${esc(TASK[id].g)}</div><h2 class="st">${esc(TASK[id].n)}</h2></div>
 <div class="row"><button class="btn" data-dl="dil">${ic('down','s')}Diligenciada</button><button class="btn" data-dl="pla">${ic('down','s')}Plantilla</button></div></div>
 <div class="vis ${on?'on':''}"><p>${on?(sent?`${fn1} ya envió esta tarea. Lo enviado quedó bloqueado.`:`${fn1} la ve en su portal y puede llenarla.`):`Oculta. ${fn1} no la ve en su portal.`}</p><label class="sw"><input type="checkbox" data-assign="${id}" ${on?'checked':''}>Asignada a ${fn1}</label></div>`;
}
function section(p){
 const s=S.sec;
 if(s==='resumen')return resumen(p);
 if(s==='notas')return notas(p);
 if(s==='pruebasp')return pruebasP(p);
 if(s==='docsp')return docsP(p);
 const body={mon:tMon,ide:tIde,jer:tJer,pro:tPro,reg:tReg,dia:tDia,tem:tTem,gra:tGra}[s];
 return taskHead(p,s)+body(p);
}
const DAYS=[['Lun',7.2,6.8,6],['Mar',7.8,7.5,7],['Mié',5.4,6,5],['Jue',8.1,7.9,8],['Vie',6.6,6.2,6],['Sáb',7,5.5,7],['Dom',4.2,4.8,4]];
function cols(data,max){return `<div class="cols">${data.map(([l,v])=>`<div><span>${v}</span><i class="${v<max*.55?'lo':''}" style="height:${v/max*82}%"></i></div>`).join('')}</div><div class="cl">${data.map(([l])=>`<span>${l}</span>`).join('')}</div>`}
function resumen(p){
 if(p.fresh){const fn1=esc(p.name.split(' ')[0]);return `<div class="ph1" style="margin-bottom:22px"><div><div class="kick">${ic('cal','s')}Paciente nuevo</div><h2 class="st">Todavía no hay registros de ${fn1}</h2></div></div><div class="empty">${ic('sun')}<b>Asígnale el Monitoreo diario para empezar</b><span class="mut">Cuando ${fn1} envíe su primer registro, aquí aparece su mapa de ánimo por hora y día.</span><button class="btn p" data-sec="mon">Ir a Monitoreo diario</button></div>`}
 const as=Object.keys(S.as[p.id]||{});const t=S.tlist.filter(x=>x.pid===p.id);const avg=dayAvg(p.id);const lo=DN[avg.indexOf(Math.min(...avg))];
 return `<div class="ph1" style="margin-bottom:22px"><div><div class="kick">${ic('cal','s')}Semana 3, del 21 al 27 de diciembre</div><h2 class="st">El ánimo baja los ${lo==='Dom'?'domingos':esc(lo.toLowerCase())}</h2></div></div>
 <div class="hero"><div class="card">${heat(p.id)}</div>
 <div><div class="facts" style="margin-top:0;flex-direction:column;gap:12px"><p><b>6,6</b>disfrute promedio</p><p><b>6,4</b>importancia promedio</p><p><b>${n1(Math.round(avg.reduce((a,b)=>a+b,0)/7*10)/10)}</b>ánimo promedio</p></div>
 <h3>Tareas asignadas</h3><div class="dlist" style="margin-top:8px">${as.length?as.map(id=>`<div><button class="btn q" style="padding:0;min-height:36px" data-sec="${id}">${esc(TASK[id].n)}</button>${(S.sent[p.id]||{})[id]?'<span class="tag b">Enviada, por revisar</span>':'<span class="tag">En curso</span>'}</div>`).join(''):'<p class="mut" style="padding:12px 0">Sin tareas asignadas</p>'}</div>
 <h3 style="margin-top:20px">Pruebas</h3><div class="dlist" style="margin-top:8px">${t.length?t.map(x=>`<div><span>${esc(x.ins)}</span>${stTag(x)}</div>`).join(''):'<p class="mut" style="padding:12px 0">Ninguna enviada</p>'}</div></div></div>
 <div class="sec"><label for="obs">Observaciones clínicas</label><textarea id="obs" placeholder="Escribe tus observaciones">${esc((S.obs||{})[p.id]||'')}</textarea><div class="row" style="margin-top:8px"><button class="btn p" data-saveobs>Guardar observaciones</button><span class="sm mut">Solo tú las ves</span></div></div>`;
}
function weeksBar(p){
 const W=wk(p.id);
 return `<div class="weeks">${W.map(w=>`<div class="wk ${S.week===w.n-1?'sel':''}"><button class="lbl" data-week="${w.n-1}">Semana ${w.n}<br><span class="sm mut" style="font-weight:500">${w.r}</span></button>
 ${w.st==='bloqueada'?`<span class="tag nb">${ic('lock','s')}Bloqueada</span><button class="mini" data-wst="${w.n-1}" data-to="abierta">Habilitar</button>`:w.st==='abierta'?`<span class="tag ok">Habilitada</span><button class="mini" data-wst="${w.n-1}" data-to="bloqueada">Bloquear</button>`:'<span class="tag">Cerrada</span>'}</div>`).join('')}</div>`;
}
const HOURS=[['7:00','Desayuno con mi hermana',7,6,7],['9:00','Trabajo desde casa',4,8,5],['12:00','Almuerzo',6,5,6],['14:00','Caminata corta',8,7,8],['17:00','Redes sociales',3,2,4],['20:00','Llamada con una amiga',9,8,8]];
function tMon(p){
 const sent=(S.sent[p.id]||{}).mon;
 return weeksBar(p)+`<div class="card" style="margin-bottom:24px"><h3 style="margin-bottom:14px">Ánimo hora a hora en la semana ${S.week+1}</h3>${heat(p.id+'w'+S.week)}</div>
 <div class="split"><div class="card"><div class="row" style="justify-content:space-between"><h3>Registro del jueves 24 de diciembre</h3>${sent?'<span class="tag b">Enviado por el paciente</span>':'<span class="tag">Ejemplo</span>'}</div>
 <div class="scroll" style="margin-top:10px"><table><thead><tr><th>Hora</th><th>Actividad</th><th>D</th><th>I</th><th>Ánimo</th></tr></thead><tbody>${HOURS.map(h=>`<tr><td><b>${h[0]}</b></td><td>${esc(h[1])}</td><td>${h[2]}</td><td>${h[3]}</td><td>${h[4]}</td></tr>`).join('')}</tbody></table></div></div>
 <div><div class="facts" style="margin-top:0;flex-direction:column;gap:12px"><p><b>6,6</b>disfrute (D)</p><p><b>6,4</b>importancia (I)</p><p><b>6,1</b>ánimo</p></div><p class="sm mut">Cambia de semana arriba. Las semanas bloqueadas no le aparecen al paciente.</p></div></div>`;
}
function tIde(p){
 const A=[['Familia','Cocinar con mi mamá los domingos',9],['Salud','Volver a montar bicicleta',8],['Amistades','Escribirle a un amigo cada semana',7],['Trabajo','Terminar un curso en línea',6]];
 return `<div class="card"><h3>Áreas de valor y actividades identificadas</h3><table class="stack" style="margin-top:8px"><thead><tr><th>Área</th><th>Actividad</th><th>Importancia</th></tr></thead><tbody>${A.map(a=>`<tr><td><span class="tag b">${a[0]}</span></td><td>${a[1]}</td><td>${a[2]} / 10</td></tr>`).join('')}</tbody></table><p class="sample">Ejemplo de lo que diligencia el paciente.</p></div>`;
}
function tJer(p){
 const J=[['Escribirle a un amigo',2],['Caminar 20 minutos',3],['Cocinar una receta nueva',5],['Ir a una clase de baile',7],['Retomar el fútbol con el equipo',9]];
 return `<div class="card"><h3>Actividades ordenadas de menor a mayor dificultad</h3>${J.map(j=>`<div class="hb"><span>${j[0]}</span><div class="bar"><i style="width:${j[1]*10}%"></i></div><b>${j[1]}</b></div>`).join('')}<p class="sample">Dificultad de 0 a 10. Ejemplo.</p></div>`;
}
function tPro(p){
 const L=S.prog[p.id]||(S.prog[p.id]=[]);
 return `<div class="split"><form class="card" id="fprog"><h3>Programar actividad para el paciente</h3><p class="sm mut" style="margin:4px 0 14px">Le aparece en su portal en cuanto la guardas</p>
 <div class="f"><label for="pact">Actividad</label><input id="pact" type="text" placeholder="Ej.: Llamar a mi tía"></div>
 <div class="f"><label for="pwhen">Cuándo</label><input id="pwhen" type="text" placeholder="Ej.: Sábado, 10:00 a. m."></div>
 <div class="f"><label for="pneed">Qué necesita</label><input id="pneed" type="text" placeholder="Ej.: Tener el número a la mano"></div>
 <div class="f"><label for="pobs">Posibles obstáculos y plan</label><textarea id="pobs" placeholder="Ej.: Puede dar pena. Plan: escribirle antes por mensaje"></textarea></div>
 <button class="btn p" type="submit">Guardar actividad</button></form>
 <div><h3 style="margin-bottom:10px">Actividades programadas (${L.length})</h3>${L.length?L.map((a,i)=>`<div class="card" style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><b>${esc(a.act)}</b><button class="btn q sm" data-rmprog="${i}" style="min-height:36px">Quitar</button></div><p class="sm mut">${esc(a.when)}</p><p class="sm" style="margin-top:8px"><b>Necesita:</b> ${esc(a.need)}</p><p class="sm"><b>Obstáculos:</b> ${esc(a.obs)}</p></div>`).join(''):'<div class="empty">Todavía no hay actividades programadas</div>'}</div></div>`;
}
const THO=[['Mi jefe no respondió mi correo','“Seguro hice algo mal”','Ansiedad 70','Revisé el correo 10 veces','No tengo pruebas. Puede estar ocupado'],['Cancelaron un plan','“Nadie quiere estar conmigo”','Tristeza 60','Me quedé en la cama','Ya habíamos quedado para otra fecha']];
function tReg(p){
 return `<div class="card"><h3>Registros del paciente</h3><table class="stack" style="margin-top:8px"><thead><tr><th>Situación</th><th>Pensamiento</th><th>Emoción (0–100)</th><th>Qué hice</th><th>Respuesta alternativa</th></tr></thead><tbody>${THO.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="sample">Ejemplo. En el portal, el paciente ve una fila guía antes de escribir la suya.</p></div>`;
}
function tDia(p){
 const D=[['Mi mente dice','“No vas a poder con esta semana”'],['Le respondo','“Gracias, mente. Igual voy a hacer la lista de mañana”'],['Qué noté','La frase pierde fuerza cuando la nombro']];
 return `<div class="card"><h3>Registro del 23 de diciembre</h3>${D.map(d=>`<div class="note"><div class="th">${d[0]}</div><p style="margin-top:4px">${d[1]}</p></div>`).join('')}<p class="sample">Ejemplo.</p></div>`;
}
const FEARS=[['Hacer una pregunta en una reunión',35],['Hablar por teléfono con un desconocido',45],['Almorzar solo en un lugar lleno',60],['Presentar ante el equipo',80],['Hablar en un evento grande',95]];
function tTem(p){
 return `<div class="card"><h3>Escala USA de 0 a 100</h3><p class="sm mut">Unidades subjetivas de ansiedad. Arriba lo que más miedo da</p>
 <div class="thermo"><div class="tube" aria-hidden="true">${[0,25,50,75,100].map(v=>`<u style="bottom:${v}%"></u><span style="bottom:${v}%">${v}</span>`).join('')}</div>
 <div class="lab">${FEARS.map(f=>`<div style="bottom:${f[1]}%"><b>${f[1]}</b><span>${esc(f[0])}</span></div>`).join('')}</div></div><p class="sample">Ejemplo.</p></div>`;
}
function tGra(p){
 const E=[['1',80],['2',72],['3',60],['4',55],['5',40],['6',30]];
 return `<div class="card"><h3>USA por intento en “Almorzar solo en un lugar lleno”</h3><p class="sm mut" style="margin:4px 0 8px">Baja de 80 a 30 en seis exposiciones</p>${cols(E,100)}<p class="sm mut" style="text-align:center;margin-top:4px">Intento</p><p class="sample">Ejemplo.</p></div>`;
}
function notas(p){
 const N=S.notes[p.id]||(S.notes[p.id]=[]);
 return `<div class="ph1" style="margin-bottom:18px"><div><div class="kick">${ic('lock','s')}Solo las ves tú</div><h2 class="st">Notas y reflexiones</h2></div></div>
 <form id="fnote" class="card" style="margin-bottom:18px"><label for="ntxt">Nueva nota de sesión</label><textarea id="ntxt" placeholder="Qué se trabajó, acuerdos, próximos pasos"></textarea><button class="btn p" type="submit" style="margin-top:10px">Guardar nota</button></form>
 ${N.length?N.map(n=>`<div class="note"><div class="th">${esc(n.d)}</div><p style="margin-top:4px">${esc(n.t)}</p></div>`).join(''):`<div class="empty">${ic('note')}<b>Todavía no hay notas</b><span class="mut">Escribe la primera después de la sesión.</span></div>`}`;
}
function pruebasP(p){
 const t=S.tlist.filter(x=>x.pid===p.id);
 return `<div class="ph1" style="margin-bottom:18px"><div><div class="kick">${ic('cal','s')}Le aparecen en su portal desde la fecha que elijas</div><h2 class="st">Pruebas psicométricas</h2></div><button class="btn p" data-send="${p.id}">${ic('send')}Enviar prueba</button></div>
 ${t.length?`<div class="tbl"><table class="stack"><thead><tr><th>Instrumento</th><th>Habilitada</th><th>Vence</th><th>Estado</th><th></th></tr></thead><tbody>${t.map(x=>`<tr><td><b>${esc(x.ins)}</b></td><td>${fmt(x.from)}</td><td>${fmt(x.to)}</td><td>${stTag(x)}</td><td style="text-align:right">${x.st==='resp'?`<button class="btn q" data-ans="${x.id}">Ver respuestas</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:`<div class="empty">${ic('clip')}<b>Todavía no le has enviado pruebas</b><span class="mut">Elige un instrumento y la fecha en que se le habilita.</span><button class="btn p" data-send="${p.id}">${ic('send')}Enviar prueba</button></div>`}`;
}
const DST={pat:['<span class="tag w">Esperando firma del paciente</span>',''],psy:['<span class="tag b">Firmado por el paciente</span>','Firmar ahora'],closed:['<span class="tag ok">Cerrado</span>','']};
function docsP(p){
 const d=S.docs.filter(x=>x.pid===p.id);
 return `<div class="ph1" style="margin-bottom:18px"><div><div class="kick">${ic('pen','s')}Firma del paciente y tuya</div><h2 class="st">Documentos</h2></div><button class="btn" data-newdoc>${ic('send')}Enviar documento</button></div>
 ${d.length?`<div class="dlist">${d.map(x=>`<div><div><b>${esc(x.n)}</b><div style="margin-top:4px">${DST[x.st][0]}</div></div><div class="row"><button class="btn" data-prev>Vista previa</button>${x.st==='psy'?`<button class="btn p" data-sign="${S.docs.indexOf(x)}">Firmar ahora</button>`:''}</div></div>`).join('')}</div>`:'<div class="empty">Sin documentos. Envía el consentimiento informado para empezar.</div>'}`;
}

/* ---------- PRUEBAS (global) ---------- */
function vPruebas(){
 const T=myTests();const resp=T.filter(t=>t.st==='resp');const unseen=resp.filter(t=>!t.seen).length;
 const tab=S.tests;
 return `<main class="wrap"><div class="ph1"><div><h1>Pruebas psicométricas</h1><p>Lo que enviaste a tus pacientes, con sus respuestas y puntajes</p></div><button class="btn p" data-send="">${ic('send')}Enviar prueba</button></div>
 <div class="facts"><p class="hlf"><b>${unseen}</b>sin revisar</p><p><b>${resp.length}</b>respuestas recibidas</p><p><b>${T.filter(t=>t.st==='pend').length}</b>esperando respuesta</p><p><b>${T.filter(t=>t.st==='prog').length}</b>programadas a futuro</p></div>
 <div class="tabs" role="tablist"><button role="tab" data-tt="res" aria-selected="${tab==='res'}">Respuestas</button><button role="tab" data-tt="env" aria-selected="${tab==='env'}">Enviadas</button><button role="tab" data-tt="ins" aria-selected="${tab==='ins'}">Instrumentos</button></div>
 ${tab==='ins'?`<div class="inst">${Object.values(INS).map(i=>`<div><div><h3>${i.n}</h3><p class="mut sm" style="margin-top:4px">${i.d}. ${i.items} preguntas</p></div><div class="row" style="gap:6px 16px">${i.subs.map(s=>`<span class="tag">${s}</span>`).join('')}${i.cal?'':'<span class="tag w">Sin calificación automática</span>'}</div><div class="row"><button class="btn" data-pdf>${ic('down','s')}PDF en blanco</button><button class="btn p" data-send="" data-ins="${i.n}">${ic('send','s')}Enviar</button></div></div>`).join('')}</div>`
 :(()=>{const L=tab==='res'?resp:T.filter(t=>t.st!=='resp');return L.length?`<div class="tbl"><table class="stack"><thead><tr><th>Paciente</th><th>Instrumento</th><th>${tab==='res'?'Respondida':'Habilitada'}</th><th>Estado</th><th></th></tr></thead><tbody>${L.map(t=>`<tr><td><span class="pn"><span class="av" style="${avs(t.pid)}">${esc(ini(P(t.pid).name))}</span>${esc(P(t.pid).name)}</span></td><td>${esc(t.ins)}</td><td>${tab==='res'?esc(t.when):fmt(t.from)+' a '+fmt(t.to)}</td><td>${stTag(t)}</td><td style="text-align:right">${t.st==='resp'?`<button class="btn q" data-ans="${t.id}">Ver respuestas</button>`:`<button class="btn q" data-copy>${ic('copy','s')}Copiar recordatorio</button>`}</td></tr>`).join('')}</tbody></table></div>`:`<div class="empty">${ic('clip')}<b>Nada por aquí todavía</b><span class="mut">Cuando un paciente responda, su prueba aparece en esta lista.</span></div>`})()}
 <p class="sample">Las preguntas reales de cada instrumento se cargan en la app final; aquí solo se muestra la estructura.</p></main>`;
}
function sendModal(pid,ins){
 modal(`<h2>Enviar prueba</h2><p class="mut sm" style="margin-bottom:16px">Le aparece al paciente en su perfil desde la fecha que elijas. Ya no hace falta mandar un enlace suelto.</p>
 <form id="fsend"><div class="f"><label for="spat">Paciente</label><select id="spat">${pats().map(p=>`<option value="${p.id}" ${p.id===pid?'selected':''}>${esc(p.name)}</option>`).join('')}</select></div>
 <div class="f"><label for="sins">Instrumento</label><select id="sins">${Object.keys(INS).map(i=>`<option ${i===ins?'selected':''}>${i}</option>`).join('')}</select></div>
 <div class="g2"><div class="f"><label for="sfrom">Habilitar desde</label><input id="sfrom" type="date" value="${today()}"></div><div class="f"><label for="sto">Disponible hasta</label><input id="sto" type="date" value="${addDays(today(),30)}"></div></div>
 <div class="row" style="justify-content:flex-end"><button class="btn" type="button" data-close>Cancelar</button><button class="btn p" type="submit">Enviar prueba</button></div></form>`);
}
function ansModal(id){
 const t=S.tlist.find(x=>x.id===id);t.seen=true;const p=P(t.pid);const sc=t.sc||{};
 modal(`<h2>${esc(t.ins)} de ${esc(p.name)}</h2><p class="mut sm" style="margin-bottom:16px">Respondida el ${esc(t.when||'')}</p>
 ${Object.entries(sc).map(([k,v])=>`<div class="hb" style="grid-template-columns:minmax(0,1fr) auto"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}
 <p class="sample">Puntajes de ejemplo. En la app final se ve el detalle por pregunta y la interpretación de cada subescala.</p>
 <div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-pdf>Imprimir PDF</button><button class="btn" data-csv>Exportar CSV</button><button class="btn p" data-close>Listo</button></div>`);
 render(true);
}

/* ---------- DOCUMENTOS ---------- */
function vDocs(){
 const D=S.docs.filter(d=>pats().some(p=>p.id===d.pid));const tab=S.docTab;const signed=S.signed[S.psy];
 const L=D.filter(d=>tab==='pend'?d.st==='psy':tab==='pat'?d.st==='pat':d.st==='closed');
 return `<main class="wrap"><div class="ph1"><div><h1>Documentos</h1><p>Consentimiento informado y otros documentos que firman tu paciente y tú</p></div><button class="btn p" data-newdoc>${ic('send')}Enviar documento</button></div>
 <div class="split" style="margin-top:18px"><div><div class="tabs" role="tablist" style="margin-top:0"><button role="tab" data-dt="pend" aria-selected="${tab==='pend'}">Por firmar (${D.filter(d=>d.st==='psy').length})</button><button role="tab" data-dt="pat" aria-selected="${tab==='pat'}">En el paciente</button><button role="tab" data-dt="closed" aria-selected="${tab==='closed'}">Cerrados</button></div>
 ${L.length?'<div class="dlist">'+L.map(d=>`<div><div class="pn"><span class="av" style="${avs(d.pid)}">${esc(ini(P(d.pid).name))}</span><div><b>${esc(P(d.pid).name)}</b><div class="sm mut">${esc(d.n)}</div></div></div><div class="row">${DST[d.st][0]}${d.st==='psy'?`<button class="btn p" data-sign="${S.docs.indexOf(d)}">Firmar</button>`:''}</div></div>`).join('')+'</div>':`<div class="empty">${ic('check')}<b>No hay documentos en esta lista</b><span class="mut">Todo lo de aquí ya está al día.</span></div>`}</div>
 <div class="card"><h3>Tu firma y sello</h3><p class="sm mut" style="margin:4px 0 14px">Se pone sola en los documentos que firmas</p>
 <div class="upl" style="margin-bottom:12px"><div style="flex:1">${signed?'<b style="font-size:22px;font-style:italic;color:var(--bink)">'+esc(B().name)+'</b><div class="sm mut">Firma cargada</div>':'<b>Sin firma cargada</b><div class="sm mut">Sube una imagen PNG con fondo transparente</div>'}</div><button class="btn" data-upsig>${signed?'Cambiar':'Subir firma'}</button></div>
 <div class="upl"><div style="flex:1"><b>Sello profesional</b><div class="sm mut">Opcional</div></div><button class="btn" data-upsig>Subir sello</button></div>
 <h3 style="margin-top:22px">Plantilla de consentimiento</h3><p class="sm mut" style="margin:4px 0 12px">Incluye tus datos, honorarios y paquetes si los activas</p><label class="sw"><input type="checkbox" id="dhon" checked>Mostrar honorarios y paquetes</label><button class="btn" data-prev style="margin-top:8px">Vista previa</button></div></div></main>`;
}

/* ---------- PERFIL ---------- */
function vPerfil(){
 const b=B();
 return `<main class="wrap"><div class="ph1" style="margin-bottom:24px"><div><h1>Mi perfil y marca</h1><p>Lo que pongas aquí se ve en tu panel y en el portal de tus pacientes</p></div></div>
 <div class="split"><form class="card" id="fbrand"><div class="f"><label for="bname">Nombre visible</label><input id="bname" type="text" value="${esc(b.name)}"></div>
 <div class="f"><label for="bprof">Profesión o enfoque</label><input id="bprof" type="text" value="${esc(b.prof)}"></div>
 <div class="f"><label for="blogo">Logo</label><div class="upl"><div class="mark">${esc(ini(b.name))}</div><div style="flex:1"><input id="blogo" type="file" accept="image/*" style="font-size:14px"><div class="sm mut">Mientras no subas logo se usan tus iniciales</div></div></div></div>
 <div class="f"><label>Color de marca</label><div class="swatches">${COLORS.map(c=>`<button type="button" data-bc="${c}" aria-label="Color ${c}" aria-pressed="${b.color===c}" style="background:${c}"></button>`).join('')}</div></div>
 <button class="btn p" type="submit">Guardar cambios</button></form>
 <div><div class="soft" style="margin-bottom:14px"><h3>Tu código de registro</h3><p class="sm mut" style="margin:4px 0 10px">Tus pacientes lo escriben al crear su cuenta y quedan vinculados solo a ti</p><div class="row" style="justify-content:space-between"><span class="code">${esc(b.code)}</span><button class="btn" data-share>${ic('copy','s')}Copiar</button></div></div>
 <div class="card"><h3>Así te ve tu paciente</h3><div class="preview"><div class="ph"><div class="mark">${esc(ini(b.name))}</div><div style="line-height:1.25"><b>${esc(b.name)}</b><br><span class="sm mut">${esc(b.prof)}</span></div></div><div class="pb"><b>Hola, Prueba</b>Tienes 3 tareas activas esta semana</div></div><button class="btn" data-asp style="margin-top:12px;width:100%">${ic('eye')}Abrir el portal de ejemplo</button></div></div></div></main>`;
}

/* ---------- PORTAL PACIENTE ---------- */
function vPortal(){
 const p=P(S.pid);const k=psyOf(p.id);const b=S.brand[k];const as=Object.keys(S.as[p.id]||{});const sent=S.sent[p.id]||{};
 const T=S.tlist.filter(t=>t.pid===p.id);const prog=S.prog[p.id]||[];
 const hd=`<header class="hdr"><div class="who"><div class="mark">${esc(ini(b.name))}</div><div><b>${esc(b.name)}</b><span>${esc(b.prof)}</span></div></div><span style="flex:1"></span><span class="row"><span class="av" aria-hidden="true" style="${avs(p.id)}">${esc(ini(p.name))}</span><span class="sm"><b>${esc(p.name)}</b><br><a href="#inicio" data-logout class="mut">Cerrar sesión</a></span></span></header>`;
 if(S.prq)return hd+`<div class="portal">${portalForm(p)}</div>`;
 const done=as.filter(id=>sent[id]).length;const nx=as.find(id=>!sent[id]);
 return hd+`<div class="portal"><div class="pband"><div class="pwrap"><h1>Hola, ${esc(p.name.split(' ')[0])}</h1><p style="margin-top:8px">Esto es lo que ${esc(b.name)} te dejó para esta semana</p>
 ${as.length?`<div class="pprog"><span class="bar"><i style="width:${Math.round(done/as.length*100)}%"></i></span><span>${done} de ${as.length} tareas enviadas</span></div>`:''}</div></div>
 <div class="pbody"><div class="pwrap">
 ${nx?`<div class="today"><span class="tic">${ic(GIC[TASK[nx].gi])}</span><div><h2>Para hoy: ${esc(TASK[nx].n)}</h2><p class="mut" style="margin-top:6px">${nx==='mon'?'Anota qué hiciste en cada hora y cómo te sentiste':'Te toma unos minutos. Puedes guardar borrador y seguir luego'}</p></div><button class="btn" data-ptask="${nx}">Empezar</button></div>`:`<div class="today"><span class="tic">${ic('check')}</span><div><h2>Estás al día</h2><p class="mut" style="margin-top:6px">Enviaste todo lo de esta semana</p></div></div>`}
 <h2 style="margin-bottom:12px">Tus tareas</h2>${as.length?`<div class="plist">${as.map(id=>`<button class="pi2" data-ptask="${id}"><span class="ti">${ic(GIC[TASK[id].gi])}</span><span><b>${esc(TASK[id].n)}</b><small>${esc(TASK[id].g)}</small></span>${sent[id]?'<span class="tag ok">Enviada</span>':'<span class="tag b">Por hacer</span>'}</button>`).join('')}</div>`:`<div class="empty">${ic('heart')}<b>No tienes tareas activas por ahora</b><span class="mut">Tu psicólogo te las asigna después de la sesión.</span></div>`}
 ${prog.length?`<h2 style="margin:36px 0 12px">Actividades programadas</h2><div class="plist">${prog.map(a=>`<div class="pi2" style="cursor:default;align-items:start"><span class="ti">${ic('cal')}</span><span><b>${esc(a.act)}</b><small>${esc(a.when)}</small><p class="sm" style="margin-top:10px"><b style="display:inline;font-size:14px">Vas a necesitar:</b> ${esc(a.need)}</p><p class="sm"><b style="display:inline;font-size:14px">Si aparece un obstáculo:</b> ${esc(a.obs)}</p></span><span></span></div>`).join('')}</div>`:''}
 <h2 style="margin:36px 0 12px">Pruebas</h2>${T.length?`<div class="plist">${T.map(t=>{const open=t.st==='pend';const fut=t.st==='prog';return `<button class="pi2" data-ptest="${t.id}" ${open?'':'disabled'}><span class="ti">${ic(fut?'lock':'clip')}</span><span><b>${esc(t.ins)}</b><small>${fut?'Disponible desde el '+fmt(t.from):t.st==='resp'?'Ya la respondiste':'Puedes responderla hasta el '+fmt(t.to)}</small></span>${fut?'<span class="tag">Aún no</span>':t.st==='resp'?'<span class="tag ok">Enviada</span>':'<span class="tag b">Disponible</span>'}</button>`}).join('')}</div>`:`<div class="empty">${ic('clip')}<b>No tienes pruebas pendientes</b></div>`}
 <h2 style="margin:36px 0 12px">Documentos</h2><div class="plist">${S.docs.filter(d=>d.pid===p.id).map(d=>`<div class="pi2" style="cursor:default"><span class="ti">${ic('doc')}</span><span><b>${esc(d.n)}</b><small>${d.st==='pat'?'Léelo con calma antes de firmar':'Ya lo firmaste'}</small></span>${d.st==='pat'?'<button class="btn p" data-psign>Leer y firmar</button>':'<span class="tag ok">Firmado</span>'}</div>`).join('')}</div>
 <p class="sample">Vista de ejemplo del portal del paciente. Cambia las tareas asignadas desde la ficha y se reflejan aquí.</p></div></div></div>`;
}
function portalForm(p){
 const [kind,id]=S.prq;const sent=kind==='task'?(S.sent[p.id]||{})[id]:S.tlist.find(t=>t.id===id).st==='resp';
 const title=kind==='task'?TASK[id].n:S.tlist.find(t=>t.id===id).ins;
 const lock=sent?`<div class="locked">${LOCK}<span>Ya enviaste esto. Quedó guardado y ya no se puede editar.</span></div>`:'';
 const dis=sent?'disabled':'';
 let body='';
 if(kind==='test'){
  body=`<p class="mut" style="margin-bottom:6px">Lee cada frase y marca qué tanto te pasó durante la última semana.</p>
  ${[1,2,3].map(n=>`<div class="q"><b>Pregunta ${n} de ${INS[title].items}</b><p class="mut sm">Aquí va el texto de la pregunta ${n} del instrumento</p><div class="opts">${['Nada','Un poco','Bastante','Mucho'].map((o,i)=>`<label><input type="radio" name="q${n}" id="q${n}o${i}" ${dis}>${o}</label>`).join('')}</div></div>`).join('')}
  <p class="sample">El prototipo muestra 3 preguntas de muestra.</p>`;
 }else if(id==='mon'){
  body=`<p class="mut" style="margin-bottom:14px">Anota qué hiciste en cada hora y califica de 0 a 10 cuánto lo disfrutaste (D), qué tan importante fue (I) y tu ánimo.</p>
  <div class="hourly"><div class="hr h"><span>Hora</span><span class="an">Actividad</span><span>D</span><span>I</span><span>Ánimo</span></div>
  ${['7:00','8:00','9:00','10:00','11:00','12:00'].map((h,i)=>`<div class="hr"><b>${h}</b><input class="an" type="text" id="m${i}a" aria-label="Actividad a las ${h}" placeholder="¿Qué hiciste?" ${dis}>${['d','i','n'].map(k=>`<select id="m${i}${k}" aria-label="${k==='d'?'Disfrute':k==='i'?'Importancia':'Ánimo'} ${h}" ${dis}><option value="">–</option>${[...Array(11).keys()].map(v=>`<option>${v}</option>`).join('')}</select>`).join('')}</div>`).join('')}</div>`;
 }else if(id==='reg'){
  body=`<div class="ex"><b>Ejemplo guía</b><dl><div><dt>Situación</dt><dd>Un amigo no contestó mi mensaje</dd></div><div><dt>Pensamiento</dt><dd>“Está bravo conmigo”</dd></div><div><dt>Emoción (0–100)</dt><dd>Preocupación 65</dd></div><div><dt>Qué hice</dt><dd>Revisé el chat muchas veces</dd></div><div><dt>Otra forma de verlo</dt><dd>Puede estar trabajando</dd></div></dl></div>
  <div class="g2">${[['rs','Situación'],['rp','Pensamiento'],['re','Emoción y qué tan fuerte (0–100)'],['rc','Qué hice'],['ra','Otra forma de verlo']].map(([i,l])=>`<div class="f"><label for="${i}">${l}</label><input id="${i}" type="text" ${dis}></div>`).join('')}</div>`;
 }else{
  body=`<p class="mut" style="margin-bottom:14px">Formulario de ${esc(title)}. En el prototipo se muestran en detalle el monitoreo diario y el registro de pensamientos.</p><div class="f"><label for="gen">Tu respuesta</label><textarea id="gen" ${dis}></textarea></div>`;
 }
 return `<div class="pwrap"><button class="btn q" data-pback style="margin-left:-10px">${ic('back','s')}Volver a mi inicio</button><div class="kick" style="margin-top:14px">${ic(kind==='test'?'clip':GIC[TASK[id].gi],'s')}${kind==='test'?'Prueba psicométrica':esc(TASK[id].g)}</div><h1 style="margin:4px 0 18px">${esc(title)}</h1>${lock}
 <form id="fport" class="card">${body}${sent?'':'<div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn" type="button" data-pdraft>Guardar borrador</button><button class="btn p" type="submit">Enviar</button></div>'}</form></div>`;
}

/* ---------- render & events ---------- */
const V={inicio:vInicio,login:vLogin,pacientes:vPacientes,ficha:vFicha,pruebas:vPruebas,documentos:vDocs,perfil:vPerfil,portal:vPortal};
function render(keepScroll){
 let v=V[S.view]?S.view:'inicio';if(v!=='inicio'&&v!=='login'&&!S.me){v='login'}if(S.me?.role==='pat'&&v!=='portal'&&v!=='inicio'&&v!=='login')v='portal';if(S.me?.role==='pat')S.pid=S.me.pid;S.view=v;setBrand();
 const y=scrollY;$('#app').innerHTML=(v==='login'||v==='portal'||v==='inicio')?V[v]():(()=>{const body=V[v]();return `<div class="shell">${rail()}${panel()}<div class="main">${crumbs()}${body}</div></div>`})();if(keepScroll)scrollTo(0,y);
 $('#dpsy').innerHTML=Object.entries(S.brand).map(([k,b])=>`<option value="${k}" ${k===S.psy?'selected':''}>${esc(b.name)}</option>`).join('');
 $('#vpsy').setAttribute('aria-pressed',S.me?.role==='psy');$('#vpat').setAttribute('aria-pressed',S.me?.role==='pat');save();
}
function route(){const h=location.hash.slice(1)||'inicio';if(V[h]){if(h!=='portal')S.prq=null;S.view=h;S.menu=false}render()}
addEventListener('hashchange',()=>{route();scrollTo(0,0)});

$('#dpsy').addEventListener('change',e=>{S.psy=e.target.value;S.me={role:'psy',psy:S.psy};S.pid=pats()[0]?.id;S.sec='resumen';S.prq=null;go('pacientes')});
$('#vpsy').addEventListener('click',()=>{S.me={role:'psy',psy:S.psy};go(S.view==='portal'?'ficha':'pacientes')});
$('#vpat').addEventListener('click',()=>{S.psy='a';S.me={role:'pat',pid:'a0'};S.pid='a0';S.prq=null;go('portal')});

document.addEventListener('click',e=>{
 const t=e.target.closest('button,a,tr[data-open]');if(!t)return;const d=t.dataset;
 if(d.goto){document.getElementById(d.goto)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return}
 if('pnl' in d){S.pnl=!S.pnl;render(true);return}
 if(d.sec||d.open||d.tt||d.dt)S.pnl=false;
 if('logout' in d){S.me=null;S.prq=null;S.menu=false;S.authTab='in';S.regCode=''}
 if('reset' in d){localStorage.removeItem(LS);S=JSON.parse(JSON.stringify(DEF));t.closest('details')?.removeAttribute('open');go('inicio');toast('Datos de ejemplo restablecidos');return}
 if(d.at&&t.tagName==='A'){S.authTab=d.at;if(d.role)S.regRole=d.role;S.regCode='';if(location.hash==='#login'){e.preventDefault();render();scrollTo(0,0)}return}
 if(d.at){S.authTab=d.at;render()}
 else if(d.role){S.regRole=d.role;render()}
 else if(d.rc){S.regColor=d.rc;render(true)}
 else if('skip' in d){e.preventDefault();$('#app').focus()}
 else if('forgot' in d){e.preventDefault();toast('Te enviaríamos un enlace al correo para crear una nueva contraseña')}
 else if(d.open){S.pid=d.open;S.sec='resumen';go('ficha')}
 else if(d.sec){S.sec=d.sec;S.menu=false;render();if(innerWidth<860)$('.fic section')?.scrollIntoView({block:'start'})}
 else if('asp' in d){S.prq=null;go('portal')}
 else if('menu' in d){S.menu=!S.menu;render(true)}
 else if('del' in d){S.menu=false;render(true);const p=P(S.pid);modal(`<h2>Eliminar paciente</h2><p class="mut" style="margin-bottom:14px">Se borran su ficha, tareas, pruebas y documentos. No se puede deshacer. Si solo quieres sacarlo de la lista, mejor archívalo.</p><form id="fdel"><div class="f"><label for="delname">Escribe <b>${esc(p.name)}</b> para confirmar</label><input id="delname" type="text" autocomplete="off"></div><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-close>Cancelar</button><button class="btn d" type="submit" id="delok" disabled>Eliminar definitivamente</button></div></form>`)}
 else if('arch' in d||'exp' in d||'backup' in d){S.menu=false;render(true);toast('arch' in d?'Paciente archivado (en el prototipo no se aplica)':'En la app final se descarga el archivo')}
 else if(d.dl){toast(d.dl==='dil'?'En la app final se descarga el PDF diligenciado':'En la app final se descarga la plantilla en blanco')}
 else if(d.week!==undefined){S.week=+d.week;render(true)}
 else if(d.wst!==undefined){wk(S.pid)[+d.wst].st=d.to;render(true);toast(d.to==='abierta'?'Semana habilitada: ya le aparece al paciente':'Semana bloqueada: el paciente ya no la ve')}
 else if(d.rmprog!==undefined){S.prog[S.pid].splice(+d.rmprog,1);render(true)}
 else if('saveobs' in d){(S.obs||(S.obs={}))[S.pid]=$('#obs').value;toast('Observaciones guardadas')}
 else if(d.send!==undefined){sendModal(d.send||pats()[0].id,d.ins||'DASS-21')}
 else if(d.ans){ansModal(d.ans)}
 else if(d.tt){S.tests=d.tt;render(true)}
 else if(d.fl){S.fl=d.fl;render(true)}
 else if(d.dt){S.docTab=d.dt;render(true)}
 else if(d.sign!==undefined){if(!S.signed[S.psy]){toast('Primero sube tu firma en Documentos');return}S.docs[+d.sign].st='closed';render(true);toast('Documento firmado y cerrado')}
 else if('upsig' in d){S.signed[S.psy]=true;render(true);toast('Firma cargada (simulada)')}
 else if('prev' in d){modal(`<h2>Consentimiento informado</h2><p class="mut sm" style="margin-bottom:12px">Vista previa con tus datos</p><div class="soft"><div class="row" style="margin-bottom:12px"><div class="mark">${esc(ini(B().name))}</div><div><b>${esc(B().name)}</b><div class="sm mut">${esc(B().prof)}</div></div></div><p class="sm">Aquí va el texto de tu consentimiento informado, con tus datos profesionales y, si los activas, tus honorarios y paquetes.</p><p class="sm" style="margin-top:14px">Firma del paciente: ______________</p><p class="sm">Firma del profesional: ${S.signed[S.psy]?'<i>'+esc(B().name)+'</i>':'______________'}</p></div><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn p" data-close>Cerrar</button></div>`)}
 else if('newdoc' in d){modal(`<h2>Enviar documento</h2><form id="fdoc"><div class="f"><label for="dpat">Paciente</label><select id="dpat">${pats().map(p=>`<option value="${p.id}" ${p.id===S.pid?'selected':''}>${esc(p.name)}</option>`).join('')}</select></div><div class="f"><label for="dtype">Documento</label><select id="dtype"><option>Consentimiento informado</option><option>Acuerdo de honorarios</option></select></div><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-close>Cancelar</button><button class="btn p" type="submit">Enviar al portal del paciente</button></div></form>`)}
 else if('newpat' in d){modal(`<h2>Registrar paciente</h2><p class="mut sm" style="margin-bottom:14px">Le llega una invitación para crear su cuenta. También puede registrarse solo con tu código <b>${esc(B().code)}</b>.</p><form id="fnew"><div class="f"><label for="nname">Nombre completo</label><input id="nname" type="text" autocomplete="off"></div><div class="f"><label for="nmail">Correo</label><input id="nmail" type="email"></div><div class="row" style="justify-content:flex-end"><button type="button" class="btn" data-close>Cancelar</button><button class="btn p" type="submit">Registrar e invitar</button></div></form>`)}
 else if('share' in d||'copy' in d){const txt='share' in d?'Crea tu cuenta en Nombre de la app con mi código '+B().code:'Recuerda responder tu prueba en tu portal';navigator.clipboard?.writeText(txt).then(()=>toast('Copiado'),()=>toast('Copia este texto: '+txt))}
 else if('pdf' in d||'csv' in d){toast('En la app final se descarga el archivo')}
 else if(d.bc){S.brand[S.psy].color=d.bc;render(true)}
 else if(d.ptask){S.prq=['task',d.ptask];render();scrollTo(0,0)}
 else if(d.ptest){S.prq=['test',d.ptest];render();scrollTo(0,0)}
 else if('pback' in d){const dirty=[...document.querySelectorAll('#fport input,#fport select')].some(i=>(i.type==='radio'?i.checked:i.value)&&!i.disabled);if(dirty&&!d.force){modal(`<h2>Tienes respuestas sin enviar</h2><p class="mut" style="margin-bottom:16px">Si sales ahora se pierden. Guárdalas como borrador para seguir luego.</p><div class="row" style="justify-content:flex-end"><button class="btn" data-close>Seguir aquí</button><button class="btn d" data-pback data-force="1">Salir sin guardar</button><button class="btn p" data-pback data-force="1" data-keep="1">Guardar borrador y salir</button></div>`);return}close();if(d.keep)toast('Borrador guardado');S.prq=null;render();scrollTo(0,0)}
 else if('pdraft' in d){toast('Borrador guardado. Puedes seguir luego')}
 else if('psign' in d){const doc=S.docs.find(x=>x.pid===S.pid&&x.st==='pat');if(doc){doc.st='psy';render(true);toast('Firmaste el documento. Ahora le llega a tu psicólogo para su firma')}}
});
document.addEventListener('input',e=>{
 if(e.target.id==='psearch'){S.q=e.target.value;const pos=e.target.selectionStart;render(true);const i=$('#psearch');i.focus();i.setSelectionRange(pos,pos)}
 if(e.target.id==='rcode'){S.regCode=e.target.value;const pos=e.target.selectionStart;render(true);const i=$('#rcode');i.focus();i.setSelectionRange(pos,pos)}
 if(e.target.id==='delname'){$('#delok').disabled=e.target.value.trim()!==P(S.pid).name}
});
document.addEventListener('change',e=>{
 if(e.target.dataset.assign){const id=e.target.dataset.assign;const a=S.as[S.pid]||(S.as[S.pid]={});if(e.target.checked)a[id]=1;else delete a[id];render(true);toast(e.target.checked?'Tarea asignada: ya le aparece al paciente':'Tarea quitada del portal del paciente')}
});
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target.id;
 if(f==='flog'){const m=$('#luser').value.trim().toLowerCase(),pw=$('#lpass').value;const a=S.acc.find(x=>x.mail===m);
  if(!m){fieldErr('luser','Escribe tu correo');return}
  if(!a||a.pass!==pw){fieldErr('lpass','El correo o la contraseña no coinciden. Revisa las cuentas de ejemplo de abajo');return}
  if(a.role==='psy'){S.psy=a.psy;S.me={role:'psy',psy:a.psy};S.pid=pats()[0]?.id;go('pacientes')}else{S.psy=psyOf(a.pid);S.me={role:'pat',pid:a.pid};S.pid=a.pid;S.prq=null;go('portal')}}
 else if(f==='freg'){const used=m=>S.acc.some(x=>x.mail===m);
  if(S.regRole==='psy'){const n=$('#rname').value.trim(),pr=$('#rprof').value.trim(),m=$('#rmail').value.trim().toLowerCase(),pw=$('#rpass').value;
   if(!n){fieldErr('rname','Escribe tu nombre como quieres que lo vean tus pacientes');return}
   if(!/^\S+@\S+\.\S+$/.test(m)){fieldErr('rmail','Escribe un correo válido, por ejemplo tu@correo.com');return}
   if(used(m)){fieldErr('rmail','Ya hay una cuenta con ese correo. Entra con ella');return}
   if(pw.length<6){fieldErr('rpass','Usa al menos 6 caracteres');return}
   const k='p'+Date.now().toString(36);const pre=ini(n).replace(/[^A-ZÁÉÍÓÚÑ]/gi,'').slice(0,2).toUpperCase()||'PS';let code;do{code=pre+'-'+String(1000+Math.floor(Math.random()*9000))}while(Object.values(S.brand).some(b=>b.code===code));
   S.brand[k]={name:n,prof:pr||'Psicólogo',color:S.regColor,code};S.pats[k]=[];S.signed[k]=false;S.acc.push({mail:m,pass:pw,role:'psy',psy:k});
   S.psy=k;S.me={role:'psy',psy:k};S.pid=null;go('perfil');toast('Espacio creado. Tu código es '+code)}
  else{const k=Object.keys(S.brand).find(k=>S.brand[k].code.toUpperCase()===S.regCode.trim().toUpperCase());if(!k){const i=$('#rcode');i.setAttribute('aria-invalid','true');i.focus();if(!$('#rcodee'))i.insertAdjacentHTML('afterend','<div class="err" id="rcodee">Escribe el código que te dio tu psicólogo, por ejemplo LM-4821</div>');i.setAttribute('aria-describedby','rcodeh rcodee');return}
   const n=$('#pname').value.trim(),m=$('#pmail').value.trim().toLowerCase(),pw=$('#ppass').value;
   if(!n){fieldErr('pname','Escribe tu nombre completo');return}
   if(!/^\S+@\S+\.\S+$/.test(m)){fieldErr('pmail','Escribe un correo válido, por ejemplo tu@correo.com');return}
   if(used(m)){fieldErr('pmail','Ya hay una cuenta con ese correo. Entra con ella');return}
   if(pw.length<6){fieldErr('ppass','Usa al menos 6 caracteres');return}
   const id='n'+Date.now().toString(36);S.pats[k].push({id,name:n,age:'—',since:'Hoy',last:'Hoy',fresh:true});S.as[id]={};S.sent[id]={};S.prog[id]=[];
   S.acc.push({mail:m,pass:pw,role:'pat',pid:id});S.psy=k;S.me={role:'pat',pid:id};S.pid=id;S.prq=null;go('portal');toast('Cuenta creada y vinculada a '+S.brand[k].name)}}
 else if(f==='fprog'){const v=['pact','pwhen','pneed','pobs'].map(i=>$('#'+i).value.trim());if(!v[0]){fieldErr('pact','Escribe qué actividad va a hacer el paciente');return}S.prog[S.pid].unshift({act:v[0],when:v[1]||'Sin fecha',need:v[2]||'Nada en especial',obs:v[3]||'Ninguno anotado'});render(true);toast('Actividad guardada en el portal del paciente')}
 else if(f==='fnote'){const t=$('#ntxt').value.trim();if(!t)return;(S.notes[S.pid]||(S.notes[S.pid]=[])).unshift({d:new Date().toLocaleDateString('es-CO',{day:'numeric',month:'short',year:'numeric'}),t});render(true)}
 else if(f==='fsend'){const fr=$('#sfrom').value||today();const id='t'+Date.now();S.tlist.push({id,pid:$('#spat').value,ins:$('#sins').value,from:fr,to:$('#sto').value||addDays(fr,30),st:fr>today()?'prog':'pend'});close();render(true);toast('Prueba enviada. Le aparece en su portal desde '+fmt(fr))}
 else if(f==='fdel'){const id=S.pid;S.pats[S.psy]=pats().filter(p=>p.id!==id);S.pid=pats()[0]?.id;close();go('pacientes');toast('Paciente eliminado (solo en el prototipo)')}
 else if(f==='fdoc'){S.docs.push({pid:$('#dpat').value,n:$('#dtype').value,st:'pat'});close();render(true);toast('Documento enviado al portal del paciente')}
 else if(f==='fnew'){const n=$('#nname').value.trim();if(!n){fieldErr('nname','Escribe el nombre del paciente para invitarlo');return}const id='n'+Date.now();S.pats[S.psy].push({id,name:n,age:'—',since:'Hoy',last:'Invitación enviada',fresh:true});S.as[id]={};S.sent[id]={};S.prog[id]=[];close();render(true);toast('Paciente registrado e invitado')}
 else if(f==='fbrand'){const b=B();b.name=$('#bname').value.trim()||b.name;b.prof=$('#bprof').value.trim()||b.prof;render(true);toast('Marca actualizada en tu panel y en el portal')}
 else if(f==='fport'){const [k,id]=S.prq;if(k==='task'){(S.sent[S.pid]||(S.sent[S.pid]={}))[id]=1;const pp=P(S.pid);pp.last='Hoy';if(id==='mon')delete pp.fresh}else{const t=S.tlist.find(x=>x.id===id);t.st='resp';t.seen=false;t.when='Hoy';t.sc=INS[t.ins].cal?Object.fromEntries(INS[t.ins].subs.map(s=>[s,'Por calcular'])):{'Respuestas por ítem':'Sin calificación'}}render(true);scrollTo(0,0);toast('Enviado a '+S.brand[psyOf(S.pid)].name)}
});

function start(d){const ls=load();const src=(d&&d.brand)?d:ls;if(src&&src.brand)S=Object.assign(JSON.parse(JSON.stringify(DEF)),src);route()}
H?.ready?H.ready(start):start(H?.data??{});
}
