// Docs layout behaviour: the phone menu drawer and the "On this page" list.

// Menu drawer (phones): the button opens the sidebar; the scrim, Escape or a link closes it.
const menuBtn = document.querySelector('.menu-btn');
const sidebar = document.getElementById('docs-nav');
const scrim = document.querySelector('.nav-scrim');
function setMenu(open) {
  sidebar.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  scrim.hidden = !open;
}
menuBtn.addEventListener('click', () => setMenu(!sidebar.classList.contains('open')));
scrim.addEventListener('click', () => setMenu(false));
sidebar.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// "On this page": built from the page's h2 headings, highlighting the one being read.
const toc = document.querySelector('.docs-toc');
const list = document.getElementById('toc-list');
const headings = [...document.querySelectorAll('#content h2')];
if (headings.length < 2) {
  toc.hidden = true;
} else {
  const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const links = headings.map((h) => {
    if (!h.id) h.id = slug(h.textContent);
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${h.id}`;
    a.textContent = h.textContent;
    li.append(a);
    list.append(li);
    return a;
  });
  const update = () => {
    let i = 0;
    headings.forEach((h, n) => { if (h.getBoundingClientRect().top < 120) i = n; });
    links.forEach((a, n) => a.classList.toggle('active', n === i));
  };
  addEventListener('scroll', update, { passive: true });
  update();
}
