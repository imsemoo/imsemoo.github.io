// All projects and their links are available even when scripts are disabled.
const finder = document.querySelector('.finder');
const input = finder.querySelector('input');
const count = finder.querySelector('output');
const filters = Array.from(finder.querySelectorAll('button'));
const projects = Array.from(document.querySelectorAll('.collection li'));
const empty = document.querySelector('.no-results');
const alternate = document.querySelector('.cv-tools [hreflang]');
const otherLanguage = alternate.href;

function normalize(text) {
  return text.toLowerCase().normalize('NFKD').replace(/[\u0640\u064b-\u065f]/g, '').replace(/[ى]/g, 'ي');
}

const records = projects.map(item => ({
  item,
  categories: item.dataset.kind.split(' '),
  text: normalize(item.dataset.keywords + ' ' + item.textContent)
}));

function update() {
  const active = filters.find(button => '#' + button.dataset.filter === location.hash) || filters[0];
  const category = active.dataset.filter;
  const terms = normalize(input.value).trim().split(/\s+/);
  let shown = 0;
  for (const record of records) {
    const matches = category === 'all' || record.categories.includes(category);
    record.item.hidden = !(matches && terms.every(term => record.text.includes(term)));
    if (!record.item.hidden) shown++;
  }
  for (const button of filters) button.setAttribute('aria-pressed', String(button === active));
  count.value = shown + ' / ' + projects.length;
  empty.hidden = shown !== 0;
  alternate.href = otherLanguage + (category === 'all' ? '' : '#' + category);
}

function selectCategory(category) {
  const url = new URL(location.href);
  url.hash = category === 'all' ? '' : category;
  history.replaceState(null, '', url);
  update();
}

filters.forEach(button => button.addEventListener('click', () => selectCategory(button.dataset.filter)));
input.addEventListener('input', update);
empty.querySelector('button').addEventListener('click', () => {
  input.value = '';
  selectCategory('all');
  input.focus();
});
window.addEventListener('hashchange', update);
window.addEventListener('pageshow', update);
finder.hidden = false;
update();
