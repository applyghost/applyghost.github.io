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
// القادم من بطاقة في موقع applyghost اختار لغته هناك
if (!saved() && !/github\.io$/.test(location.host) && document.referrer.startsWith('https://applyghost.github.io/')) keep(here);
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
// بطاقات يتبعها ضوء الماوس، وظل اللوغو يميل نحوه
const main = document.getElementById('main'), cards = [...document.querySelectorAll('.mg')], hero = document.querySelector('.mark'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => {
  for (const c of cards) { const r = c.getBoundingClientRect(); if (r.bottom > -420 && r.top < innerHeight + 420) { c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px'); } }
  if (hero && !calm) { const r = hero.getBoundingClientRect(); if (r.bottom > 0) { hero.style.setProperty('--gx', ((r.left + r.width / 2 - e.clientX) / innerWidth * 9).toFixed(2)); hero.style.setProperty('--gy', ((r.top + r.height / 2 - e.clientY) / innerHeight * 6).toFixed(2)); } }
}, { passive: true });
// فيديو البرنامج القصير يدور وحده وهو على الشاشة، والزر يوقفه ويشغّله. من طلب تقليل الحركة يشغّله بنفسه
for (const box of document.querySelectorAll('.loop')) {
  const v = box.querySelector('video'), b = box.querySelector('button'); let off = calm;
  for (const e of ['play', 'pause']) v.addEventListener(e, () => b.setAttribute('aria-pressed', !v.paused));
  b.addEventListener('click', () => { off = !v.paused; if (off) v.pause(); else v.play().catch(() => { }); });
  if (window.IntersectionObserver) new IntersectionObserver(([x]) => { if (!x.isIntersecting) v.pause(); else if (!off) v.play().catch(() => { }); }, { threshold: .3 }).observe(v);
}
// خط الضوء: من نقطة اللوغو السفلى إلى هامش الصفحة، بنفس ميلة اللوغو، ثم ينزل إلى آخر قسم. الجزء المضيء يتبع التمرير
const stops = [...main.querySelectorAll('.app,.head,section>h2,.cut-top h2,.box,.ask>div')], TILT = .4615, wire = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); wire.setAttribute('class', 'wire'); wire.setAttribute('aria-hidden', 'true'); main.prepend(wire);
let len = y => y, last = 0, marks = [];
const draw = () => {
  const m = main.getBoundingClientRect(), w = main.querySelector('.wrap').getBoundingClientRect(), side = document.documentElement.dir === 'rtl' ? -1 : 1, off = Math.min(w.left - m.left, 72) / 2, edge = (side > 0 ? w.left : w.right) - m.left, x = edge - side * off, wide = off > 14, rise = wide ? off * TILT : 0;
  marks = stops.map(s => { const r = s.getBoundingClientRect(), y = r.top - m.top + (s.tagName === 'H2' ? parseFloat(getComputedStyle(s).lineHeight) / 2 : Math.min(64, r.height / 2)); return { y: y + rise, arm: wide ? `M${x} ${y + rise}L${edge - side * (s.tagName === 'H2' ? 12 : 0)} ${y + (s.tagName === 'H2' ? 12 * TILT : 0)}` : '' }; });
  last = marks[marks.length - 1].y; let d = `M${x} ${marks[0].y}V${last}`, from = marks[0].y; len = y => y - from;
  if (hero) { const r = hero.getBoundingClientRect(), a = r.left - m.left + r.width * .477, b = r.top - m.top + r.height * .892, down = b + r.height * .108 + 14, far = Math.abs(a - x), low = down + far * TILT; from = b; d = `M${a} ${b}V${down}L${x} ${low}V${last}`; len = y => y < down ? y - b : y < low ? down - b + (y - down) * Math.hypot(1, 1 / TILT) : down - b + far * Math.hypot(1, TILT) + y - low; }
  // النبضة البيضاء تقطع الخط كله، وعند كل مفترق تدخل نسخة منها في الفرع لحظة وصولها (--at: مكان المفترق من طول الخط)
  const all = len(last), run = (d, at) => hero ? `<path class="run" d="${d}" stroke-dasharray="90 ${all + 99}" style="--end:${-all};--at:${at / (all + 90)}"/>` : '';
  wire.style.setProperty('--w', wide ? 3 : 2); wire.innerHTML = `<path class="base" d="${d}"/><path class="lit" d="${d}" stroke-dasharray="${all} ${all + 9}"/>${run(d, 0)}${marks.map(k => `<g>${k.arm && `<path class="arm" d="${k.arm}"/>${run(k.arm, len(k.y))}`}<circle cx="${x}" cy="${k.y}" r="${wide ? 8 : 4}"/></g>`).join('')}<circle class="tip" r="${wide ? 5 : 3}"/>`; light();
  const beat = hero?.querySelector('.pulse i').getAnimations?.()[0]?.startTime; if (beat != null) for (const a of wire.getAnimations({ subtree: true })) if (a.animationName === 'run') a.startTime = beat; // بعد كل رسم تبقى مع نبضة اللوغو
};
const light = () => {
  const y = innerHeight + scrollY >= document.documentElement.scrollHeight - 4 ? last : Math.min(last, innerHeight * .72 - main.getBoundingClientRect().top), lit = wire.querySelector('.lit'), all = lit.getTotalLength(), at = Math.max(0, Math.min(all, len(y))), p = lit.getPointAtLength(at), tip = wire.querySelector('.tip');
  lit.style.strokeDashoffset = all - at; tip.setAttribute('cx', p.x); tip.setAttribute('cy', p.y); wire.querySelectorAll('g').forEach((g, i) => g.classList.toggle('on', marks[i].y <= p.y + 1));
};
let wait = 0; addEventListener('scroll', () => { wait ||= requestAnimationFrame(() => { wait = 0; light(); }); }, { passive: true });
new ResizeObserver(draw).observe(main); draw(); main.classList.add('live');
// ما تحت الشاشة يظهر بهدوء أول مرة يصل إليه الزائر
if (!calm && window.IntersectionObserver) { const seen = new IntersectionObserver(l => { for (const x of l) if (x.isIntersecting) { x.target.classList.add('in'); seen.unobserve(x.target); } }, { rootMargin: '0px 0px -8% 0px' }); for (const s of main.querySelectorAll('.app,.show>li,.does>div,.price>li,.box,.ask>div,.screen>*,section>h2')) if (s.getBoundingClientRect().top > innerHeight) { s.classList.add('rise'); seen.observe(s); } }
