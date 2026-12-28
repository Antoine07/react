const demo = document.querySelector('.hero-demo');
let count = 0;
function renderCounter(value) {
  count = value;
  demo.querySelector('output').textContent = count;
  demo.querySelector('.counter-value').textContent = 'count = ' + count;
  demo.querySelector('[data-plus]').disabled = count === 5;
  demo.querySelector('[data-resultat]').textContent = count === 5 ? 'Objectif atteint' : 'Exercices validés';
}
demo.querySelector('[data-plus]').onclick = () => renderCounter(count + 1);
demo.querySelector('.reset').onclick = () => renderCounter(0);
