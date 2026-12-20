const $=s=>[...document.querySelectorAll(s)];
const TITLE={ko:document.title,en:'Suhan Sung — AI · Computer Vision · Physical AI'};
function lang(l){document.title=TITLE[l];document.body.classList.toggle('is-en',l==='en');document.documentElement.lang=l;$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l))}
$('.lang button').forEach(b=>b.onclick=()=>{lang(b.dataset.l);try{localStorage.setItem('preferred-language',b.dataset.l)}catch{}});
function go(){let [v,c]=location.hash.slice(1).split('/');if(!document.getElementById('v-'+v))v='about';
$('main>section').forEach(s=>s.hidden=s.id!=='v-'+v);$('.s').forEach(s=>s.hidden=v!=='projects');
$('.item').forEach(i=>i.hidden=!!c&&i.dataset.c!==c);$('.n').forEach(n=>n.textContent=$('.item:not([hidden])').length);
$('nav a').forEach(a=>{const h=a.getAttribute('href').slice(1),on=a.closest('.sub')?h===v+(c?'/'+c:''):h===v;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});scrollTo(0,0)}
addEventListener('hashchange',go);let saved;try{saved=localStorage.getItem('preferred-language')}catch{}
const q=new URLSearchParams(location.search).get('lang');
lang((q||saved)==='en'?'en':'ko');go();
