'use strict';
const field=document.getElementById('particles');
const fragment=document.createDocumentFragment();
for(let i=0;i<30;i++){
  const p=document.createElement('i');
  p.className='particle '+(i<12?'heart':'spark');
  p.style.cssText=`--x:${Math.random()*100}%;--size:${i<12?7+Math.random()*9:1+Math.random()*2}px;--duration:${12+Math.random()*15}s;--delay:${-Math.random()*27}s;--drift:${Math.random()*100-50}px;--alpha:${.15+Math.random()*.35}`;
  fragment.appendChild(p);
}
field.appendChild(fragment);
document.addEventListener('visibilitychange',()=>{
  document.getAnimations().forEach(a=>document.hidden?a.pause():a.play());
});
