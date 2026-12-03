document.documentElement.classList.add('js');
const menu = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('.main-nav');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', e => {
    if (e.target.closest('a')) {
      menu.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      menu.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      menu.focus();
    }
  });
}
const search = document.querySelector('#publication-search');
if (search) {
  const entries = [...document.querySelectorAll('.publication-section li')];
  const sections = [...document.querySelectorAll('.publication-section')];
  const status = document.querySelector('#search-status');
  const jumpLinks = [...document.querySelectorAll('.topic-links a')];
  function filter() {
    const words = search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    entries.forEach(entry => {
      const content = entry.textContent.toLocaleLowerCase();
      entry.hidden = !words.every(word => content.includes(word));
      if (!entry.hidden) visible++;
    });
    sections.forEach(section => {
      section.hidden = !section.querySelector('li:not([hidden])');
    });
    jumpLinks.forEach(link => {
      const section = document.getElementById(link.hash.slice(1));
      link.hidden = !!section?.hidden;
    });
    status.textContent = words.length ? `${visible} of ${entries.length} entries shown.` : `${entries.length} entries. Search by author, title, year, or journal.`;
  }
  search.addEventListener('input', filter);
  filter();
}
