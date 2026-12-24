// يضع جهاز الزائر أولًا في كل قسم تنزيل
const a = navigator.userAgent, mine = /Android/.test(a) ? 'android' : /iPhone|iPad/.test(a) || /Macintosh/.test(a) && navigator.maxTouchPoints > 1 ? 'iphone' : /Windows/.test(a) ? 'windows' : '';
if (mine) document.querySelectorAll(`.get[data-device="${mine}"]`).forEach((box, i) => { box.parentElement.prepend(box); if (!i) { box.classList.add('mine'); const s = document.createElement('small'); s.textContent = document.body.dataset.mine; box.prepend(s); } });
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
