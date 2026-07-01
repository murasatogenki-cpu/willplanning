// mobile nav toggle
document.addEventListener('DOMContentLoaded',()=>{
  const t=document.querySelector('.nav-toggle');
  const l=document.querySelector('.nav .links');
  if(t&&l){t.addEventListener('click',()=>l.classList.toggle('open'));}
  // year
  const y=document.getElementById('yr');
  if(y)y.textContent=new Date().getFullYear();
});
