export function initAdviceGuide(root: HTMLElement) {
  const resources = root.querySelector<HTMLElement>('[data-advice-resources]');
  if (resources) root.append(resources);
  root.querySelectorAll<HTMLElement>('[data-advice-choices]').forEach(initExamples);
  initReview(root);
  initPronunciation(root);
  initRecall(root);
  initVerdict(root);
}

function initExamples(example: HTMLElement) {
  const options = [...example.querySelectorAll<HTMLElement>(':scope > [data-example-option]')];
  if (!options.length) return;
  const choices = document.createElement('div');
  choices.className = 'example-choices';
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-label', example.querySelector('h2, h3')!.textContent!);
  options[0].before(choices);
  const buttons = options.map((option, index) => {
    const heading = option.querySelector<HTMLElement>(':scope > :is(h3, h4)')!;
    if (!option.id) option.id = example.closest('section')!.id + '-exemple-' + (index + 1);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = heading.textContent;
    if (heading.lang) button.lang = heading.lang;
    button.setAttribute('aria-controls', option.id);
    heading.hidden = true;
    button.addEventListener('click', () => {
      show(index);
      if (options.some(panel => '#' + panel.id === location.hash)) history.replaceState(null, '', '#' + option.id);
    });
    choices.append(button);
    return button;
  });
  function show(index: number) {
    options.forEach((option, i) => {
      option.hidden = i !== index;
      buttons[i].setAttribute('aria-pressed', String(i === index));
    });
    example.querySelectorAll<HTMLElement>('[data-example-cue]').forEach(cue => {
      cue.classList.toggle('is-highlighted', cue.dataset.exampleCue === options[index].dataset.exampleOption);
    });
  }
  function followLink() {
    const index = options.findIndex(option => '#' + option.id === location.hash);
    if (index < 0) return;
    show(index);
    // Land on the options as well as the requested reference.
    choices.scrollIntoView({ block: 'start' });
  }
  show(0);
  // Reveal a referenced panel before the browser follows its anchor, including repeated visits.
  example.closest('article')!.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(link => {
    const index = options.findIndex(option => '#' + option.id === link.hash);
    if (index !== -1) link.addEventListener('click', () => show(index));
  });
  window.addEventListener('hashchange', followLink);
  followLink();
}

function initReview(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>('[data-review]');
  const filters = root.querySelector<HTMLElement>('[data-review-filters]');
  if (!form || !filters) return;
  const categories = [...filters.querySelectorAll<HTMLButtonElement>('[data-review-category]')];
  const count = form.querySelector<HTMLOutputElement>('[data-review-count]')!;
  const progress = form.querySelector('progress')!;
  const next = form.querySelector<HTMLButtonElement>('[data-review-next]')!;
  const groups = [...form.querySelectorAll<HTMLElement>('[data-review-group]')];
  let current = 0;

  function updateProgress() {
    const visible = groups[current].querySelectorAll<HTMLInputElement>('[data-review-from]:not([hidden]) input');
    const checked = [...visible].filter(input => input.checked).length;
    progress.max = visible.length;
    progress.value = checked;
    count.value = checked + ' sur ' + visible.length + ' points cochés';
  }
  function select(index: number) {
    current = index;
    groups.forEach((group, i) => {
      group.hidden = i !== current;
      categories[i].setAttribute('aria-pressed', String(i === current));
    });
    next.hidden = !categories.slice(current + 1).some(button => !button.hidden);
    updateProgress();
  }
  function filterYear() {
    const year = Number(filters!.querySelector<HTMLInputElement>('input:checked')!.value);
    groups.forEach((group, i) => {
      const rows = [...group.querySelectorAll<HTMLElement>('[data-review-from]')];
      rows.forEach(row => row.hidden = Number(row.dataset.reviewFrom) > year);
      categories[i].hidden = rows.every(row => row.hidden);
    });
    select(categories[current].hidden ? categories.findIndex(button => !button.hidden) : current);
  }
  function returnToListIfAbove() {
    if (form!.getBoundingClientRect().top < parseFloat(getComputedStyle(form!).scrollMarginTop)) {
      form!.scrollIntoView({ block: 'start' });
    }
  }
  filters.addEventListener('change', () => { filterYear(); returnToListIfAbove(); });
  categories.forEach((button, i) => button.addEventListener('click', () => { select(i); returnToListIfAbove(); }));
  next.addEventListener('click', () => {
    const index = categories.findIndex((button, i) => i > current && !button.hidden);
    if (index < 0) return;
    select(index);
    groups[current].querySelector('h3')!.focus({ preventScroll: true });
    form.scrollIntoView({ block: 'start' });
  });
  form.addEventListener('change', updateProgress);
  form.addEventListener('reset', () => requestAnimationFrame(updateProgress));
  filterYear();
  filters.hidden = false;
  form.querySelector<HTMLElement>('[data-review-status]')!.hidden = false;
}

function initPronunciation(root: HTMLElement) {
  const filters = root.querySelector<HTMLElement>('[data-sound-filters]');
  if (!filters) return;
  const buttons = [...filters.querySelectorAll<HTMLButtonElement>('button')];
  const families = root.querySelectorAll<HTMLElement>('[data-pronunciation-table] tbody');
  function filter(value: string) {
    families.forEach(family => family.hidden = value !== 'all' && family.dataset.family !== value);
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === value)));
  }
  buttons.forEach(button => button.addEventListener('click', () => filter(button.dataset.filter!)));
  filter('groups');
  filters.hidden = false;
}

function initRecall(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>('[data-word-recall]');
  if (!form) return;
  const input = form.querySelector('input')!;
  const feedback = root.querySelector<HTMLElement>('[data-recall-feedback]')!;
  const model = root.querySelector<HTMLElement>('[data-recall-model]')!;
  const reveal = form.querySelector<HTMLButtonElement>('[data-recall-answer]')!;
  model.id = 'recall-model';
  reveal.setAttribute('aria-controls', model.id);
  function showModel(visible: boolean) {
    model.hidden = !visible;
    reveal.setAttribute('aria-expanded', String(visible));
    reveal.textContent = visible ? 'Cacher le mot' : 'Voir le mot';
  }
  form.hidden = false;
  showModel(false);
  form.addEventListener('submit', event => {
    event.preventDefault();
    const answer = input.value.trim().replace(/\s+/g, ' ');
    const correct = answer === 'der Pausenhof';
    input.setAttribute('aria-invalid', String(!correct));
    showModel(correct);
    if (correct) feedback.textContent = 'Juste ! Tu as retrouvé le nom et son article.';
    else if (!answer) feedback.textContent = 'Écris d’abord le mot que tu veux vérifier.';
    else if (answer.toLowerCase() === 'der pausenhof') feedback.textContent = 'Vérifie les majuscules. Le nom en prend une, l’article s’écrit ici en minuscules.';
    else if (/pausenhof$/i.test(answer)) feedback.textContent = 'Tu as retrouvé le nom. Il te reste à vérifier son article.';
    else feedback.textContent = 'Essaie de rapprocher « la pause » et « la cour ». Tu peux aussi regarder le modèle, le cacher et réessayer.';
  });
  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    feedback.textContent = '';
    showModel(false);
  });
  reveal.addEventListener('click', () => {
    showModel(model.hidden);
    feedback.textContent = '';
  });
}

function initVerdict(root: HTMLElement) {
  const choices = root.querySelector<HTMLElement>('[data-verdict]');
  if (!choices) return;
  const hint = root.querySelector<HTMLElement>('[data-verdict-hint]')!;
  const answer = root.querySelector<HTMLElement>('[data-verdict-answer]')!;
  choices.hidden = false;
  answer.hidden = true;
  const buttons = [...choices.querySelectorAll('button')];
  buttons.forEach(button => {
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      const correct = button.dataset.correct === 'true';
      buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
      hint.hidden = correct;
      answer.hidden = !correct;
    });
  });
}
