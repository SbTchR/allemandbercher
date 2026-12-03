export function initAdviceGuide(root: HTMLElement) {
  const lesson = root.querySelector<HTMLElement>('#lesson')!;
  const practice = root.querySelector<HTMLElement>('#practice')!;
  const steps = [...lesson.querySelectorAll<HTMLElement>('[data-advice-step]')];
  if (!steps.length) return;

  const resources = lesson.querySelector<HTMLElement>('[data-advice-resources]');
  if (resources) {
    root.append(resources);
    root.querySelector<HTMLElement>('[data-resource-link]')!.hidden = false;
  }
  const index = lesson.querySelector<HTMLElement>('.guide-index')!;
  const list = index.querySelector('ol')!;
  const select = index.querySelector('select')!;
  const toggle = index.querySelector('button')!;
  const count = lesson.querySelector<HTMLElement>('[data-step-count]')!;
  const turns = lesson.querySelector<HTMLElement>('.step-turn')!;
  const previous = turns.querySelector<HTMLAnchorElement>('[data-step-prev]')!;
  const next = turns.querySelector<HTMLAnchorElement>('[data-step-next]')!;
  const modeLinks = root.querySelectorAll<HTMLAnchorElement>('.lesson-shortcuts a');
  const workshopLinks = practice.querySelectorAll<HTMLAnchorElement>('.practice-links a');
  const workshops = [...practice.querySelectorAll<HTMLElement>('[data-workshop]')];
  const audio = practice.querySelector('audio');
  const picker = practice.querySelector<HTMLElement>('.practice-links');
  if (picker) picker.hidden = false;

  let current = 0;
  let workshop = workshops[0];
  let all = false;
  const stepLinks = steps.map((step, i) => {
    const label = step.dataset.adviceStep!;
    const link = document.createElement('a');
    link.href = '#' + step.id;
    link.textContent = label;
    const item = document.createElement('li');
    item.append(link);
    list.append(item);
    select.add(new Option((i + 1) + '. ' + label, step.id));
    return link;
  });
  select.add(new Option('Toutes les étapes', 'all'));

  function drawSteps() {
    steps.forEach((step, i) => {
      step.hidden = !all && i !== current;
      if (!all && i === current) stepLinks[i].setAttribute('aria-current', 'step');
      else stepLinks[i].removeAttribute('aria-current');
    });
    select.value = all ? 'all' : steps[current].id;
    count.textContent = all ? 'La méthode complète' : 'Étape ' + (current + 1) + ' sur ' + steps.length;
    toggle.textContent = all ? 'Par étapes' : 'Tout lire';
    toggle.setAttribute('aria-pressed', String(all));
    previous.hidden = current === 0 || all;
    previous.href = '#' + steps[Math.max(0, current - 1)].id;
    const nextStep = !all && steps[current + 1];
    next.href = nextStep ? '#' + nextStep.id : '#practice';
    next.querySelector('[data-next-label]')!.textContent = nextStep ? 'Suivante' : 'M’entraîner';
  }

  function display(target: HTMLElement, moveFocus: boolean) {
    const isPractice = practice.contains(target);
    const isResources = Boolean(resources?.contains(target));
    const isMethod = !isPractice && !isResources;
    lesson.hidden = !isMethod;
    practice.hidden = !isPractice;
    if (resources) resources.hidden = !isResources;
    const mode = isPractice ? '#practice' : isResources ? '#ressources' : '#lesson';
    for (const link of modeLinks) {
      if (link.hash === mode) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }

    const step = target.closest<HTMLElement>('[data-advice-step]');
    if (step) {
      current = steps.indexOf(step);
      all = false;
    }
    drawSteps();

    if (isPractice) {
      workshop = target.closest<HTMLElement>('[data-workshop]') ?? workshop;
      workshops.forEach(panel => panel.hidden = panel !== workshop);
      for (const link of workshopLinks) {
        if (link.hash === '#' + workshop.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
    if (audio && (!isPractice || !workshop.contains(audio))) audio.pause();

    const disclosure = target.closest('details');
    if (disclosure) disclosure.open = true;
    if (moveFocus) {
      const panel = isMethod ? steps[current] : isPractice ? workshop : resources!;
      const focus = disclosure?.querySelector('summary') ?? panel.querySelector('h2');
      if (!focus) return;
      if (focus.tagName !== 'SUMMARY') focus.tabIndex = -1;
      focus.focus({ preventScroll: true });
      const rect = focus.getBoundingClientRect();
      const margin = parseFloat(getComputedStyle(focus).scrollMarginTop) || 0;
      if (rect.top < margin || rect.bottom > window.innerHeight) focus.scrollIntoView({ block: 'start' });
    }
  }

  function visit(target: HTMLElement) {
    if (location.hash !== '#' + target.id) history.pushState(null, '', '#' + target.id);
    display(target, true);
  }

  // Native fragment links also work before enhancement and can be bookmarked.
  root.addEventListener('click', e => {
    if (!(e.target instanceof Element) || e.defaultPrevented || e.button !== 0 ||
        e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest<HTMLAnchorElement>('a[href^="#"]');
    const target = link && document.getElementById(link.hash.slice(1));
    if (!target || !root.contains(target)) return;
    e.preventDefault();
    visit(target);
  });
  select.addEventListener('change', () => {
    if (select.value === 'all') {
      all = true;
      drawSteps();
    } else {
      visit(steps[select.selectedIndex]);
    }
  });
  toggle.addEventListener('click', () => {
    all = !all;
    drawSteps();
  });
  function restoreLocation(moveFocus: boolean) {
    const target = document.getElementById(location.hash.slice(1));
    if (!location.hash) {
      current = 0;
      all = false;
      workshop = workshops[0];
    }
    display(target && root.contains(target) ? target : lesson, moveFocus);
  }
  window.addEventListener('hashchange', () => restoreLocation(true));
  index.hidden = false;
  count.hidden = false;
  turns.hidden = false;
  initExamples(root);
  initReview(root);
  initPronunciation(root);
  restoreLocation(Boolean(location.hash));
}

function initExamples(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-advice-choices]').forEach(example => {
    const options = [...example.querySelectorAll<HTMLElement>('[data-example-option]')];
    const cues = example.querySelectorAll<HTMLElement>('[data-example-cue]');
    const choices = document.createElement('div');
    choices.className = 'example-choices';
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', example.querySelector('h3')!.textContent!);
    options[0].before(choices);
    const buttons = options.map((option, i) => {
      const heading = option.querySelector('h4')!;
      option.id = example.closest('section')!.id + '-exemple-' + (i + 1);
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = heading.textContent;
      button.setAttribute('aria-controls', option.id);
      heading.hidden = true;
      button.addEventListener('click', () => show(i));
      choices.append(button);
      return button;
    });
    function show(index: number) {
      options.forEach((option, i) => {
        option.hidden = i !== index;
        buttons[i].setAttribute('aria-pressed', String(i === index));
      });
      cues.forEach(cue => cue.classList.toggle('is-highlighted', cue.dataset.exampleCue === options[index].dataset.exampleOption));
    }
    show(0);
  });
}

function initReview(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>('[data-review]');
  if (!form) return;
  const checks = [...form.querySelectorAll<HTMLInputElement>('input[type=checkbox]')];
  const count = form.querySelector('output')!;
  const label = (total: number) => 'Critères vérifiés · ' + total + ' / ' + checks.length;
  count.defaultValue = label(checks.filter(check => check.defaultChecked).length);
  const update = () => {
    count.value = label(checks.filter(check => check.checked).length);
  };
  form.addEventListener('change', update);
  update();
}

function initPronunciation(root: HTMLElement) {
  const filters = root.querySelector<HTMLElement>('[data-sound-filters]');
  if (!filters) return;
  const buttons = [...filters.querySelectorAll<HTMLButtonElement>('button')];
  const families = root.querySelectorAll<HTMLElement>('[data-pronunciation-table] tbody');
  const select = root.querySelector<HTMLSelectElement>('[data-sound-choice]')!;
  let rows: HTMLTableRowElement[] = [];
  function showLetters() {
    rows.forEach((row, index) => row.hidden = select.value !== 'all' && index !== select.selectedIndex);
  }
  function filter(value: string) {
    rows = [];
    select.replaceChildren();
    families.forEach(family => {
      family.hidden = value !== 'all' && family.dataset.family !== value;
      family.querySelectorAll('tr').forEach(row => {
        row.hidden = false;
        if (!family.hidden && value !== 'all') {
          rows.push(row);
          select.add(new Option(row.cells[0].textContent!.trim()));
        }
      });
    });
    select.closest('label')!.hidden = value === 'all';
    if (rows.length) {
      select.add(new Option('Toute cette famille', 'all'));
      showLetters();
    }
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === value)));
  }
  select.addEventListener('change', showLetters);
  buttons.forEach(button => button.addEventListener('click', () => filter(button.dataset.filter!)));
  filters.hidden = false;
  filter('groups');
}
