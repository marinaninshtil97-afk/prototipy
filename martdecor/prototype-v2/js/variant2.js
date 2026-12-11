document.querySelectorAll('[data-scenario]').forEach(a=>a.addEventListener('click',()=>{document.querySelector('#scenario').value=a.dataset.scenario;}));
const brief=document.querySelector('#project-brief');
if(brief)brief.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(brief);const text=[f.get('scenario'),'Помещение: '+f.get('room'),f.get('budget')?'Ориентир бюджета: '+f.get('budget'):'',f.get('description')].filter(Boolean).join('\n');document.querySelector('#request textarea[name="task"]').value=text;openSelection();});
