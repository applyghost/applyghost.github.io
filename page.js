// يضع جهاز الزائر أولًا في كل قسم تنزيل. ويندوز 10 و11 يظهران بنفس الاسم في userAgent، فالرقم من userAgentData (13 وما بعده = ويندوز 11)
const a = navigator.userAgent, phone = /Android/.test(a) ? 'android' : /iPhone|iPad/.test(a) || /Macintosh/.test(a) && navigator.maxTouchPoints > 1 ? 'iphone' : '';
const mark = find => { let said = false; for (const list of document.querySelectorAll('.gets')) { const box = find(list); if (!box) continue; list.prepend(box); if (!said) { said = true; box.classList.add('mine'); const s = document.createElement('small'); s.textContent = document.body.dataset.mine; box.prepend(s); } } };
const card = (list, d) => list.querySelector(`.get[data-device="${d}"]`);
if (phone) mark(l => card(l, phone));
else if (/Windows/.test(a)) (async () => {
  let v = /Windows NT 10/.test(a) ? 0 : 7; if (!v) try { v = parseInt((await navigator.userAgentData.getHighEntropyValues(['platformVersion'])).platformVersion) || 0; } catch { /* Firefox لا يقول الرقم: لا نخمّن */ }
  mark(l => { const eleven = card(l, 'windows11'); return !eleven || v && v < 13 ? card(l, 'windows') : v ? eleven : null; });
})();
// قائمة اللغات: تُحفظ اللغة المختارة، وتُغلق القائمة بالضغط خارجها أو بـ Esc
const menu = document.querySelector('.lang');
const here = document.documentElement.lang, saved = () => { try { return localStorage.getItem('applyghost.lang'); } catch { return here; } }, keep = l => { try { localStorage.setItem('applyghost.lang', l); } catch { /* المتصفح لا يحفظ */ } };
menu.addEventListener('click', e => { const l = e.target.closest('a')?.dataset.lang; if (l) keep(l); });
// أول زيارة: يختار الزائر لغته، ولغة متصفحه أول القائمة. الإغلاق بدون اختيار يبقي لغة هذه الصفحة، ولا يُسأل مرة ثانية
const first = document.getElementById('first');
if (first.showModal && !saved()) {
  const own = navigator.languages?.map(l => l.slice(0, 2)).find(l => first.querySelector(`[data-lang="${l}"]`)) || here, a = first.querySelector(`[data-lang="${own}"]`);
  a.classList.add('own'); a.parentElement.parentElement.prepend(a.parentElement);
  first.addEventListener('click', e => { const l = e.target.closest('a')?.dataset.lang; if (!l) { if (e.target === first) first.close(); return; } keep(l); if (l === here) { e.preventDefault(); first.close(); } else e.target.closest('a').hash = location.hash; });
  first.addEventListener('close', () => { if (!saved()) keep(here); }); first.showModal(); a.focus(); addEventListener('load', () => setTimeout(() => { if (first.open) a.focus(); }));
}
addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.firstElementChild.focus(); } });
// الفيديو: زر تشغيل كبير، وبعد الضغط تظهر أزرار المتصفح
for (const v of document.querySelectorAll('.film video')) { // بلا :has، لأن Firefox 115 على ويندوز 7 لا يعرفها
  const b = v.parentElement.querySelector('button'); v.controls = false; b.hidden = false;
  b.addEventListener('click', () => { b.hidden = true; v.controls = true; v.play().catch(() => { }); v.focus(); }); v.addEventListener('play', () => { b.hidden = true; v.controls = true; }); v.addEventListener('ended', () => { v.controls = false; b.hidden = false; v.load(); });
}
// ألواح القص: أول ما تظهر على الشاشة تنتقل القطع وحدها مرة واحدة، ثم يبدّل الزائر بنفسه
const cut = document.getElementById('cut');
if (cut) {
  const way = w => { cut.dataset.way = w; cut.querySelectorAll('.ways button').forEach(b => b.setAttribute('aria-pressed', b.dataset.way === w)); }; let own = false;
  cut.querySelector('.ways').addEventListener('click', e => { const w = e.target.closest('button')?.dataset.way; if (w) { own = true; cut.querySelector('.cut-say').setAttribute('aria-live', 'polite'); way(w); } });
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches && window.IntersectionObserver) { way('hand'); const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) { o.disconnect(); setTimeout(() => { if (!own) way('auto'); }, 1500); } }, { threshold: .6 }); o.observe(cut.querySelector('.board')); }
}
// صورة الإعلان تكبر في نفس الصفحة
const big = document.getElementById('big');
if (big?.showModal) { document.querySelector('.strip').addEventListener('click', e => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); const i = big.querySelector('img'), s = a.querySelector('img'); i.src = a.href; i.alt = s.alt; big.showModal(); }); big.addEventListener('click', e => { if (e.target === big || e.target.tagName === 'IMG') big.close(); }); }
// زر الواتساب العائم يختفي لما يظهر زر آخر الصفحة، حتى لا يتكرر
const chat = document.querySelector('.float'); if (chat && window.IntersectionObserver) new IntersectionObserver(([x]) => chat.classList.toggle('off', x.isIntersecting)).observe(document.querySelector('.ask .btn'));
