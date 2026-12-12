const toggle=document.querySelector('.toggle'), nav=document.querySelector('.nav-links');
function menu(open){nav.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'Close':'Menu';}
toggle.addEventListener('click',()=>menu(toggle.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){menu(false);toggle.focus();}});
const form=document.querySelector('#quote');
if(form){
 const service=form.elements.namedItem('service'), preset=new URLSearchParams(location.search).get('service');
 if([...service.options].some(o=>o.value===preset))service.value=preset;
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const v=new FormData(form);
  const msg=['Hello Ngwetsane Group Holdings, I’d like a quote.','', 'Name: '+v.get('name').trim(), 'Service: '+service.options[service.selectedIndex].text, 'Location: '+v.get('location').trim(), 'Details: '+v.get('details').trim()].join('\n');
  location.assign('https://wa.me/27665185044?text='+encodeURIComponent(msg));
 });
}
