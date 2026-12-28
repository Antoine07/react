(() => {
  'use strict';
  const articles = [...document.querySelectorAll('#slides > article')];
  const links = [...document.querySelectorAll('[data-slide-link]')];
  if (!articles.length) return;
  const byId = id => document.getElementById(id);
  const qcmQuestions = [...document.querySelectorAll('[data-qcm-question]')];
  let qcmScore = null;
  if (qcmQuestions.length) {
    qcmScore = document.createElement('p');
    qcmScore.className = 'qcm-score';
    qcmScore.setAttribute('role', 'status');
    qcmScore.setAttribute('aria-live', 'polite');
    qcmScore.textContent = `Score : 0/${qcmQuestions.length} · Répondez aux questions pour voir votre résultat.`;
    const lastQuestion = qcmQuestions[qcmQuestions.length - 1];
    (lastQuestion.closest('article') || lastQuestion).append(qcmScore);
  }
  function updateQcmScore() {
    if (!qcmScore) return;
    const answered = qcmQuestions.filter(question => question.dataset.qcmFirstAnswer !== undefined);
    const correct = answered.filter(question => question.dataset.qcmFirstAnswer === 'true').length;
    const percent = answered.length ? Math.round(correct / qcmQuestions.length * 100) : 0;
    if (answered.length === qcmQuestions.length) {
      qcmScore.textContent = `Résultat : ${correct}/${qcmQuestions.length} (${percent} %) — score calculé sur la première réponse à chaque question.`;
      qcmScore.dataset.complete = 'true';
    } else {
      qcmScore.textContent = `Progression : ${answered.length}/${qcmQuestions.length} questions · Score provisoire : ${correct}/${qcmQuestions.length}.`;
      qcmScore.dataset.complete = 'false';
    }
  }
  document.addEventListener('click', event => {
    const submit = event.target.closest('[data-qcm-submit]');
    if (!submit) return;
    const question = submit.closest('[data-qcm-question]');
    const feedback = question?.querySelector('.qcm-feedback');
    if (!feedback) return;
    const selected = question.querySelector('[data-qcm-answer]:checked');
    if (!selected) {
      feedback.textContent = 'Choisissez une réponse avant de valider.';
      feedback.dataset.state = 'neutral';
      feedback.hidden = false;
      return;
    }
    const correct = selected.dataset.qcmCorrect === 'true';
    if (question.dataset.qcmFirstAnswer === undefined) {
      question.dataset.qcmFirstAnswer = String(correct);
      updateQcmScore();
    }
    feedback.textContent = `${correct ? 'Bonne réponse.' : 'Pas encore.'} ${selected.dataset.qcmFeedback || ''}`;
    feedback.dataset.state = correct ? 'correct' : 'incorrect';
    feedback.hidden = false;
    question.querySelectorAll('[data-qcm-answer]').forEach(answer => {
      const choice = answer.closest('.qcm-choice');
      choice?.classList.remove('is-incorrect', 'is-correct');
      if (answer === selected) choice?.classList.add(correct ? 'is-correct' : 'is-incorrect');
      if (correct) answer.disabled = true;
    });
    if (correct) {
      submit.disabled = true;
      submit.textContent = 'Réponse validée';
    }
  });
  const previous = byId('previous');
  const next = byId('next');
  const progress = byId('progress');
  const outline = byId('outline');
  let current = 0;
  let reading = document.body.classList.contains('reading-mode');
  let observer;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function indexFromHash() {
    const hash = decodeURIComponent(location.hash.slice(1));
    if (/^\d+$/.test(hash)) return Math.min(articles.length - 1, Math.max(0, Number(hash) - 1));
    const target = document.getElementById(hash);
    const index = articles.findIndex(article => article.contains(target));
    return index < 0 ? 0 : index;
  }
  function updateProgress() {
    const number = current + 1;
    byId('position').textContent = `Slide ${number} sur ${articles.length}`;
    byId('page-number').textContent = `${String(number).padStart(2, '0')} / ${articles.length}`;
    byId('progress-label').textContent = `${Math.round(100 * number / articles.length)} %`;
    progress.value = number;
    previous.disabled = current === 0;
    next.disabled = current === articles.length - 1;
    links.forEach((link, i) => i === current ? link.setAttribute('aria-current', 'step') : link.removeAttribute('aria-current'));
    const active = links[current];
    if (active && outline.getBoundingClientRect().width && !reading) {
      const list = active.parentElement;
      if (active.offsetTop < list.scrollTop || active.offsetTop + active.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = active.offsetTop - list.clientHeight / 2;
    }
  }
  function select(index, { hash = true, scroll = false, focus = false } = {}) {
    current = Math.min(articles.length - 1, Math.max(0, index));
    articles.forEach((article, i) => { article.hidden = !reading && i !== current; });
    if (hash) {
      const fragment = '#' + (current + 1);
      try { history.replaceState(null, '', fragment); }
      catch { location.replace(fragment); }
    }
    updateProgress();
    if (scroll) articles[current].scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
    if (focus) {
      const article = articles[current];
      article.tabIndex = -1;
      article.focus({ preventScroll: true });
    }
  }
  function setMode(value) {
    reading = value;
    document.body.classList.toggle('reading-mode', reading);
    byId('mode-slides').setAttribute('aria-pressed', String(!reading));
    byId('mode-reading').setAttribute('aria-pressed', String(reading));
    select(current);
    observer?.disconnect();
    if (reading && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) { current = articles.indexOf(visible.target); updateProgress(); }
      }, { rootMargin: '-8% 0px -45% 0px', threshold: [0, .1, .5] });
      articles.forEach(article => observer.observe(article));
    }
  }
  previous.addEventListener('click', () => select(current - 1, { focus: true }));
  next.addEventListener('click', () => select(current + 1, { focus: true }));
  links.forEach((link, i) => link.addEventListener('click', event => {
    event.preventDefault();
    select(i, { scroll: reading, focus: true });
    outline.classList.remove('is-open');
    byId('toggle-outline').setAttribute('aria-expanded', 'false');
  }));
  document.querySelectorAll('.prose a[href^="#"]').forEach(link => link.addEventListener('click', event => {
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    const index = articles.findIndex(article => article.contains(target));
    if (index >= 0) { event.preventDefault(); select(index, { scroll: reading, focus: true }); }
  }));
  byId('mode-slides').addEventListener('click', () => setMode(false));
  byId('mode-reading').addEventListener('click', () => setMode(true));
  byId('toggle-outline').addEventListener('click', event => {
    const open = outline.classList.toggle('is-open');
    event.currentTarget.setAttribute('aria-expanded', String(open));
  });
  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.body.requestFullscreen) await document.body.requestFullscreen();
    } catch { /* Browser may refuse fullscreen outside a direct user action. */ }
  }
  if (!document.fullscreenEnabled) byId('fullscreen').hidden = true;
  byId('fullscreen').addEventListener('click', toggleFullscreen);
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input, textarea, select, summary, details, pre, [contenteditable="true"], [data-qcm-submit]')) return;
    if (!reading && ['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      select(event.key === 'Home' ? 0 : event.key === 'End' ? articles.length - 1 : current + (event.key === 'ArrowRight' ? 1 : -1), { focus: true });
    }
    if (event.key.toLowerCase() === 'f' && !event.target.closest('button, a')) { event.preventDefault(); toggleFullscreen(); }
  });
  window.addEventListener('hashchange', () => select(indexFromHash(), { hash: false, scroll: reading }));
  byId('print').addEventListener('click', () => window.print());
  let printDetails = [];
  window.addEventListener('beforeprint', () => {
    printDetails = [...document.querySelectorAll('details')].filter(detail => !detail.open);
    printDetails.forEach(detail => { detail.open = true; });
  });
  window.addEventListener('afterprint', () => { printDetails.forEach(detail => { detail.open = false; }); });
  current = indexFromHash();
  setMode(reading);
})();

// Chaque exemple est isolé dans un document sans accès au lecteur.
for (const lab of document.querySelectorAll('[data-lab]')) {
  const frame = lab.querySelector('iframe');
  const editor = lab.querySelector('textarea');
  const original = editor.value;
  const start = frame.getAttribute('src');
  const sourceView = lab.querySelector('[data-counter-source]');
  const correction = lab.querySelector('[data-correction]')?.content.textContent;
  function showSource() {
    if (!sourceView) return;
    const lines = editor.value.split('\n');
    sourceView.replaceChildren();
    for (const [index, line] of lines.entries()) {
      if (index) sourceView.append('\n');
      if (line.includes('React.useState(0)')) {
        const highlight = document.createElement('mark');
        highlight.textContent = line;
        sourceView.append(highlight);
      } else {
        sourceView.append(line);
      }
    }
    lab.querySelector('[data-version]').textContent = editor.value === original
      ? 'Code initial · Repérez les deux appels à useState'
      : editor.value === correction ? 'Correction · Deux appels avant le if' : 'Votre version';
  }
  if (sourceView) {
    showSource();
    lab.querySelector('[data-fix]').onclick = () => {
      editor.value = correction;
      lab.querySelector('[data-run]').click();
    };
    lab.querySelector('[data-original]').onclick = () => lab.querySelector('[data-reset]').click();
  }
  lab.querySelector('[data-run]').onclick = () => {
    showSource();
    const source = editor.value.replace(/<\/script/gi, '<\\/script');
    frame.setAttribute("sandbox", "allow-scripts");
    const markup = lab.querySelector('template:not([data-correction])').innerHTML.replace(
      /<script src="exemples\/lib\/([\w-]+)\.js"><\/script>/g,
      (_, name) => '<script>' + window.demoRuntime[name].replace(/<\/script/gi, '<\\/script') + '</script>'
    );
    frame.srcdoc = markup.replace('/* SOURCE */', () => source);
  };
  lab.querySelector('[data-reset]').onclick = () => {
    editor.value = original;
    showSource();
    frame.removeAttribute("sandbox");
    frame.removeAttribute('srcdoc');
    frame.src = start;
  };
}
