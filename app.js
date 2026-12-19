const photos = [...document.querySelectorAll('.photos img')];
let current = 0;
function changePhoto(step) {
  current = (current + step + photos.length) % photos.length;
  photos.forEach((photo,i) => {
    photo.classList.toggle('active',i===current);
    photo.setAttribute('aria-hidden',i!==current);
  });
  document.querySelector('output').textContent=String(current+1).padStart(2,'0');
}
document.querySelector('#next').onclick=()=>changePhoto(1);
document.querySelector('#prev').onclick=()=>changePhoto(-1);
const menu=document.querySelector('#menu'), nav=document.querySelector('nav');
function toggleMenu(open){
  menu.setAttribute('aria-expanded',open);
  menu.textContent=open?'×':'☰';
  nav.classList.toggle('open',open);
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu) toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
const links=[...nav.querySelectorAll('a')];
function update(){
  const here=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=120).pop();
  links.forEach(a=>a.classList.toggle('current',a===here));
}
window.addEventListener('scroll',update,{passive:true});update();

// Draw project illustrations as lightweight vector paths.
const art=document.querySelectorAll('.art');
function sketch(n,content){
  art[n].innerHTML='<svg viewBox="0 0 360 190" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+content+'</svg>';
}
let wave='', layers='', tasks='';
for(let i=-49;i<=49;i++){
  const x=180+i*3.1, h=2+Math.exp(-i*i/640)*(12+49*Math.pow(Math.cos(i*.185),4))*(.82+.18*Math.cos(i*2));
  wave+='<path stroke-width="1.7" d="M'+x+' '+(95-h)+'v'+(2*h)+'"/>';
}
for(let i=0;i<3;i++){
  layers+='<g transform="translate(180 '+(125-i*30)+')"><path fill="#242338" stroke-width="1.8" d="M-87 0 0-39 87 0 0 39Z"/><path opacity=".52" d="M-68 0 0-30 68 0 0 30Z"/></g>';
  tasks+='<g transform="translate('+(95+i*10)+' '+(33+i*45)+')"><rect width="152" height="35" rx="8" fill="#183638"/><circle cx="19" cy="17.5" r="9"/>'+(i<2?'<path d="m15 17 3 4 6-7"/>':'')+'<path stroke-width="3" d="M40 14h'+(78-i*15)+'M40 22h35" /></g>';
}
sketch(0,wave);
sketch(1,layers+'<path stroke-width="3" d="m168 59-12 6 12 6m24-12 12 6-12 6m-7-15-10 18"/>');
sketch(2,'<g transform="rotate(-9 180 95)">'+tasks+'</g>');
