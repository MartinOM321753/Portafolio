const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
function closeMenu(){ menuToggle.setAttribute('aria-expanded','false'); menuToggle.setAttribute('aria-label','Abrir menú'); mobileMenu.hidden=true; }
menuToggle.addEventListener('click',()=>{ const open=menuToggle.getAttribute('aria-expanded')==='true'; menuToggle.setAttribute('aria-expanded',String(!open)); menuToggle.setAttribute('aria-label',open?'Abrir menú':'Cerrar menú'); mobileMenu.hidden=open; });
mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeMenu(); });
window.matchMedia('(min-width: 1001px)').addEventListener('change',e=>{ if(e.matches)closeMenu(); });

const modules={
 captura:{kicker:'INFORMACIÓN BIEN ESTRUCTURADA',title:'El punto de partida<br>de todo el estudio.',description:'Captura y organización de datos para apoyar los procesos del estudio y mantener la información disponible para su gestión.',label:'CAPTURA',graphic:'<div class="mini-title">Registro de información <span>01</span></div><div class="skeleton-label"></div><div class="skeleton-input"></div><div class="input-grid"><div><div class="skeleton-label"></div><div class="skeleton-input"></div></div><div><div class="skeleton-label"></div><div class="skeleton-input"></div></div></div><div class="mini-status"><span>✓</span> Datos conectados al sistema</div>'},
 muestras:{kicker:'GESTIÓN DE MUESTRAS BIOLÓGICAS',title:'Cada muestra,<br>parte del mismo sistema.',description:'Gestión de muestras biológicas integrada con la plataforma que acompaña la operación del estudio.',label:'MUESTRAS',graphic:'<div class="mini-title">Gestión de muestras <span>02</span></div><div class="sample-grid"><div class="sample-block"><span></span>REGISTRO</div><div class="sample-block"><span></span>GESTIÓN</div><div class="sample-block"><span></span>CONSULTA</div></div><div class="mini-status" style="margin-top:19px"><span>✓</span> Información de muestras organizada</div>'},
 seguimiento:{kicker:'CONTINUIDAD PARA EL ESTUDIO',title:'El seguimiento<br>también es parte.',description:'Herramientas para dar seguimiento a los participantes y apoyar la continuidad de los procesos del estudio.',label:'SEGUIMIENTO',graphic:'<div class="mini-title">Seguimiento de participantes <span>03</span></div><div class="timeline-row"><i>✓</i> Registro del participante <span>01</span></div><div class="timeline-row"><i>✓</i> Información del estudio <span>02</span></div><div class="timeline-row"><i>→</i> Seguimiento <span>03</span></div>'},
 reportes:{kicker:'INFORMACIÓN PARA LA OPERACIÓN',title:'De los datos<br>a una visión de conjunto.',description:'Reportes que reúnen la información del sistema y apoyan la consulta y gestión de la operación del estudio.',label:'REPORTES',graphic:'<div class="mini-title">Información del estudio <span>04</span></div><div class="report-chart"><i style="height:42%"></i><i style="height:73%"></i><i style="height:58%"></i><i style="height:93%"></i></div><div class="report-caption">Representación conceptual de reportes</div>'}
};
const tabs=[...document.querySelectorAll('[role="tab"]')];
function selectModule(tab,focus=false){
 const data=modules[tab.dataset.module];
 tabs.forEach(t=>{t.setAttribute('aria-selected',String(t===tab));t.tabIndex=t===tab?0:-1;});
 document.querySelector('#module-panel').setAttribute('aria-labelledby',tab.id);
 document.querySelector('#module-kicker').textContent=data.kicker;
 document.querySelector('#module-title').innerHTML=data.title;
 document.querySelector('#module-description').textContent=data.description;
 document.querySelector('#module-count').textContent=String(tabs.indexOf(tab)+1).padStart(2,'0');
 document.querySelector('#visual-label').textContent=data.label;
 document.querySelector('#module-graphic').innerHTML=data.graphic;
 if(focus)tab.focus();
 document.dispatchEvent(new CustomEvent('modulechange', {detail: {module: tab.dataset.module}}));
}
tabs.forEach((tab,index)=>{
 tab.addEventListener('click',()=>selectModule(tab));
 tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(index+1)%tabs.length;if(e.key==='ArrowLeft')next=(index+tabs.length-1)%tabs.length;if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();selectModule(tabs[next],true);}});
});

const projects={
 energia:{category:'INTEGRACIONES / AUTOMATIZACIÓN',title:'Sistema de Monitoreo Energético',intro:'Información de generación energética conectada con alertas y procesamiento de datos.',contribution:'Desarrollé el módulo de integración con las APIs de Fronius y Growatt para obtener métricas de generación en tiempo real. Implementé consultas programadas cada 5 minutos, automatización de notificaciones, procesamiento de datos y despliegue escalable en AWS.',tags:['APIs Fronius y Growatt','Consultas programadas','Alertas automáticas','AWS']},
 ultranet:{category:'GESTIÓN / SERVICIOS',title:'UltraNet',intro:'Una aplicación web para conectar las contrataciones, los instaladores y la validación de servicios.',contribution:'Desarrollé el backend con validaciones, automatizaciones y manejo de entidades relacionadas, así como el frontend administrativo en React. El despliegue se realizó en AWS para apoyar la disponibilidad y la continuidad operativa.',tags:['React','Backend','Automatizaciones','AWS']}
};
const dialog=document.querySelector('#project-dialog');
let lastProjectButton;
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{
 const project=projects[button.dataset.project];lastProjectButton=button;
 document.querySelector('#dialog-category').textContent=project.category;
 document.querySelector('#dialog-title').textContent=project.title;
 document.querySelector('#dialog-intro').textContent=project.intro;
 document.querySelector('#dialog-contribution').textContent=project.contribution;
 document.querySelector('#dialog-tags').replaceChildren(...project.tags.map(tag=>{const span=document.createElement('span');span.textContent=tag;return span;}));
 dialog.showModal();document.body.classList.add('modal-open');
}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastProjectButton?.focus();});
