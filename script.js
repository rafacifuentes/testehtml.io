const CONFIG={rawPhone:'11999967218'}
function normalizePhone(raw){const d=raw.replace(/\D/g,'');if(d.length===11)return'55'+d;return d;}
const navToggle=document.getElementById('nav-toggle')
const navList=document.getElementById('nav-list')
const whatsappBtn=document.getElementById('whatsapp-btn')
const contactForm=document.getElementById('contact-form')
const feedback=document.getElementById('form-feedback')
navToggle.addEventListener('click',()=>{const o=navList.classList.toggle('open');navToggle.setAttribute('aria-expanded',o)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(navList.classList.contains('open')){navList.classList.remove('open');navToggle.setAttribute('aria-expanded','false')}}})
document.querySelectorAll('.card').forEach(c=>{c.addEventListener('mouseover',()=>c.classList.add('hover'));c.addEventListener('mouseout',()=>c.classList.remove('hover'))})
window.addEventListener('scroll',()=>{const h=document.querySelector('.site-header');if(scrollY>20)h.classList.add('scrolled');else h.classList.remove('scrolled')})
function validateForm(f){
const n=f.nome.value.trim(),e=f.email.value.trim(),m=f.mensagem.value.trim()
if(n.length<2)return'Nome muito curto.'
if(m.length<10)return'Mensagem precisa ter ao menos 10 caracteres.'
const re=/^[^@\s]+@[^@\s]+\.[^@\s]+$/
if(!re.test(e))return'Formato de email inválido.'
return''
}
contactForm.addEventListener('submit',e=>{e.preventDefault();feedback.textContent='';const x=validateForm(contactForm);if(x){feedback.textContent=x;feedback.style.color='salmon';return;}feedback.textContent='Formulário válido.';feedback.style.color='#9be7a8'})
function buildWhatsAppUrl(){
const p=normalizePhone(CONFIG.rawPhone)
const n=document.getElementById('nome').value.trim()
const e=document.getElementById('email').value.trim()
const m=document.getElementById('mensagem').value.trim()
const t=`Olá, meu nome é ${n||'---'}. Email: ${e||'---'}. Mensagem: ${m||'---'}`
return`https://wa.me/${p}?text=${encodeURIComponent(t)}`
}
whatsappBtn.addEventListener('click',()=>{
const x=validateForm(contactForm)
if(x){feedback.textContent='Corrija: '+x;feedback.style.color='salmon';return;}
window.open(buildWhatsAppUrl(),'_blank')
})
document.querySelectorAll('input,textarea').forEach(el=>{
el.addEventListener('keydown',e=>{
if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();contactForm.requestSubmit()}
})
})
