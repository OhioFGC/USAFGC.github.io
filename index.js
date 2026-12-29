// The directory is plain HTML. These controls only narrow what's visible.
const search = document.querySelector('#search');
const picker = document.querySelector('#state');
const count = document.querySelector('#count');
const reset = document.querySelector('#reset');
const cards = [...document.querySelectorAll('.card')];
const missing = [...document.querySelectorAll('#missing a')];
const names = new Map([...picker.options].map(o => [o.value, o.text.toLowerCase()]));

function filter() {
  const query = search.value.trim().toLowerCase();
  const code = query.toUpperCase();
  const state = picker.value;
  const matches = item => {
    if (state && state !== item.id) return false;
    if (!query) return true;
    if (names.has(code)) return code === item.id;
    return names.get(item.id).includes(query) ||
      [...item.querySelectorAll('.group')].some(group =>
        group.textContent.toLowerCase().replace(/\s+/g, ' ').includes(query)
      );
  };

  let total = 0;
  for (const card of cards) {
    card.hidden = !matches(card);
    if (!card.hidden) total++;
    const more = card.querySelector('details');
    if (more) more.open = Boolean(query || state);
  }
  for (const item of missing) item.hidden = !matches(item);
  const hasMissing = missing.some(item => !item.hidden);
  document.querySelector('#missing').hidden = !hasMissing;
  document.querySelector('#no-results').hidden = total > 0 || hasMissing;
  reset.hidden = !query && !state;
  count.textContent = `${total} ${total === 1 ? 'region' : 'regions'}`;
}

function readHash() {
  const code = location.hash.slice(1);
  picker.value = names.has(code) ? code : '';
  search.value = '';
  filter();
  if (picker.value) document.querySelector('#directory').scrollIntoView();
}

picker.addEventListener('change', () => {
  location.hash = picker.value || 'directory';
});
window.addEventListener('hashchange', readHash);
search.addEventListener('input', filter);
reset.addEventListener('click', () => {
  history.replaceState(null, '', '#directory');
  readHash();
  search.focus();
});
document.querySelector('.tools').hidden = false;
readHash();

const back = document.querySelector('.back');
window.addEventListener('scroll', () => { back.hidden = scrollY < 700; }, { passive: true });
