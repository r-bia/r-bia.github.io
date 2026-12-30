const navToggle=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav-links');
if(navToggle&&nav){navToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');navToggle.setAttribute('aria-expanded',String(open));navToggle.setAttribute('aria-label',open?'Close menu':'Open menu')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');navToggle.setAttribute('aria-expanded','false')}))}
const copy=document.getElementById('copyEmail');if(copy){copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('rabiasagheer51@gmail.com');document.getElementById('copyStatus').textContent='Email address copied.'}catch{document.getElementById('copyStatus').textContent='Please select the email address above to copy it.'}})}
// Display the original, unaltered slide figures rather than generated diagrams.
const figures={
 grant:{src:'research-figures/symposium-time-grant.png',alt:'Hand-drawn two-parameter example comparing hypergraphs across time and research grant values.',caption:'My time-versus-research-grant example, illustrating why multiway data may require more than one parameter. · Symposium slides'},
 filtration:{src:'research-figures/symposium-bifiltration.png',alt:'Hand-drawn two-parameter diagram with arrows connecting hypergraphs and their associated simplicial complexes.',caption:'My diagram showing hypergraphs and associated complexes at multiple parameter pairs. · Symposium slides'}
};
const switches=document.querySelectorAll('.figure-switch button');
switches.forEach(btn=>btn.addEventListener('click',()=>{
  const selected=figures[btn.dataset.figure]; if(!selected)return;
  switches.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
  const img=document.getElementById('talkFigureImage');
  img.src=selected.src;img.alt=selected.alt;
  document.getElementById('talkFigureLink').href=selected.src;
  document.getElementById('talkFigureCaption').textContent=selected.caption;
}));
