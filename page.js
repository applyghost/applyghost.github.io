// يضع جهاز الزائر أولًا في كل قسم تنزيل
const a = navigator.userAgent, mine = /Android/.test(a) ? 'android' : /iPhone|iPad/.test(a) || /Macintosh/.test(a) && navigator.maxTouchPoints > 1 ? 'iphone' : /Windows/.test(a) ? 'windows' : '';
if (mine) document.querySelectorAll(`.get[data-device="${mine}"]`).forEach((box, i) => { box.parentElement.prepend(box); if (!i) { box.classList.add('mine'); box.insertAdjacentHTML('afterbegin', '<small>جهازك الآن</small>'); } });
