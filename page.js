// يضع جهاز الزائر أولًا في كل قسم تنزيل
const a = navigator.userAgent, mine = /Android/.test(a) ? 'android' : /iPhone|iPad/.test(a) || /Macintosh/.test(a) && navigator.maxTouchPoints > 1 ? 'iphone' : /Windows/.test(a) ? 'windows' : '';
if (mine) document.querySelectorAll(`.get[data-device="${mine}"]`).forEach((box, i) => { box.parentElement.prepend(box); if (!i) { box.classList.add('mine'); const s = document.createElement('small'); s.textContent = document.body.dataset.mine; box.prepend(s); } });
// قائمة اللغات: تُحفظ اللغة المختارة، وتُغلق القائمة بالضغط خارجها أو بـ Esc
const menu = document.querySelector('.lang');
menu.addEventListener('click', e => { const l = e.target.closest('a')?.dataset.lang; if (l) try { localStorage.setItem('applyghost.lang', l); } catch { /* المتصفح لا يحفظ */ } });
addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.firstElementChild.focus(); } });
