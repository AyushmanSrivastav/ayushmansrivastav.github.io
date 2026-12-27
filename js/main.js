const $=s=>document.querySelector(s),R=document.documentElement;
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('nav').classList.toggle('open'));
addEventListener('scroll',()=>{$('#bar').style.width=100*scrollY/(R.scrollHeight-innerHeight||1)+'%'});
$('#top').onclick=()=>scrollTo(0,0);
const f=$('#enq');if(f){const s=new URLSearchParams(location.search).get('service');if(s)$('#cat').value=s;
f.onsubmit=e=>{e.preventDefault();const body=[...new FormData(f)].map(([k,v])=>k+': '+v).join('\n');
location.href='mailto:ayushman.srivastav@gmail.com?subject='+encodeURIComponent('Website enquiry: '+$('#cat').value)+'&body='+encodeURIComponent(body)}}