function normalizePreposition(text: string) {
  return text.toLocaleLowerCase('de').replaceAll('ß', 'ss').normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/[…./]+/g, ' ').replace(/\s+/g, ' ').trim();
}

export function initNadMachine(root: HTMLElement) {
  const panels = new Map(
    [...root.querySelectorAll<HTMLElement>('[data-nad-panel]')].map(panel => [panel.dataset.nadPanel!, panel]),
  );
  const stations = root.querySelectorAll<HTMLElement>('[data-nad-station]');
  const navigation = root.querySelector<HTMLElement>('[data-nad-navigation]')!;
  const back = root.querySelector<HTMLButtonElement>('[data-nad-back]')!;
  const restart = root.querySelector<HTMLButtonElement>('[data-nad-restart]')!;
  const verbExamples = root.querySelector<HTMLElement>('[data-verb-examples]')!;
  const roleExample = root.querySelector<HTMLElement>('[data-role-example]')!;
  const prepExample = root.querySelector<HTMLElement>('[data-prep-example]')!;
  const resultExample = root.querySelector<HTMLElement>('[data-result-example]')!;
  const roleCue = root.querySelector<HTMLElement>('[data-role-cue]')!;
  const weilView = root.querySelector<HTMLButtonElement>('[aria-controls="nad-verb-weil"]')!;
  const viewChoices = root.querySelectorAll<HTMLButtonElement>('[data-nad-view]');
  const initialViews = [...viewChoices].filter(button => button.getAttribute('aria-pressed') === 'true');
  const history: string[] = [];
  let current = 'verb';

  function selectView(button: HTMLButtonElement) {
    for (const choice of button.parentElement!.querySelectorAll('[data-nad-view]')) {
      const selected = choice === button;
      choice.setAttribute('aria-pressed', String(selected));
      document.getElementById(choice.getAttribute('aria-controls')!)!.hidden = !selected;
    }
  }

  function show(name: string) {
    const panel = panels.get(name)!;
    panels.get(current)!.hidden = true;
    panel.hidden = false;
    current = name;
    root.dataset.step = name;
    navigation.hidden = history.length === 0;

    const visited = new Set(history.map(step => panels.get(step)!.dataset.station));
    const station = panel.dataset.station;
    for (const item of stations) {
      const id = item.dataset.nadStation;
      item.classList.toggle('is-visited', visited.has(id));
      if (id === station) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    }

    verbExamples.hidden = station !== 'verb';
    prepExample.hidden = station !== 'prep';
    const exampleRole = station === 'result' ? history.at(-1) : current;
    const showRoles = station === 'role' || (station === 'result' && panels.get(exampleRole ?? '')?.dataset.station === 'role');
    roleExample.hidden = !showRoles;
    resultExample.hidden = station !== 'result' || showRoles;
    if (name === 'split') selectView(weilView);
    roleCue.textContent = panel.dataset.exampleCue || '';
    roleCue.hidden = !roleCue.textContent;
    roleExample.querySelectorAll<HTMLElement>('[data-group]').forEach(group => {
      group.classList.toggle('is-target', group.dataset.group === exampleRole);
    });

    const heading = panel.querySelector('h2')!;
    heading.focus({ preventScroll: true });
    const top = heading.getBoundingClientRect().top;
    if (top < parseFloat(getComputedStyle(heading).scrollMarginTop) || top > window.innerHeight / 2) {
      heading.scrollIntoView({ block: 'start' });
    }
  }

  const mixedWord = root.querySelector<HTMLElement>('[data-mixed-word]')!;
  const placeExample = root.querySelector<HTMLElement>('[data-mixed-example="place"]')!;
  const destinationExample = root.querySelector<HTMLElement>('[data-mixed-example="destination"]')!;

  const prepSearch = root.querySelector<HTMLInputElement>('[data-nad-prep-search]')!;
  const prepExpand = root.querySelector<HTMLButtonElement>('[data-nad-prep-expand]')!;
  const prepFeedback = root.querySelector<HTMLElement>('[data-nad-prep-feedback]')!;
  const prepBanks = [...root.querySelectorAll<HTMLElement>('[data-nad-prep-bank]')].map(bank => ({
    bank,
    entries: [...bank.querySelectorAll<HTMLElement>('[data-nad-prep-entry]')].map(entry => ({
      entry,
      word: normalizePreposition(entry.textContent ?? ''),
    })),
  }));

  function filterPrepositions() {
    const query = normalizePreposition(prepSearch.value);
    const expanded = prepExpand.getAttribute('aria-pressed') === 'true';
    let count = 0;
    for (const { bank, entries } of prepBanks) {
      for (const { entry, word } of entries) {
        entry.hidden = query ? !word.includes(query) : !expanded && entry.hasAttribute('data-extra');
      }
      const visible = entries.filter(({ entry }) => !entry.hidden).length;
      bank.hidden = visible === 0;
      count += visible;
    }
    prepFeedback.textContent = query ? `${count} résultat${count === 1 ? '' : 's'}` : '';
    if (query && count === 0) {
      prepFeedback.textContent = 'Aucun résultat dans ces deux listes. Vérifie l’orthographe ou passe aux prépositions mixtes.';
    }
  }

  prepSearch.addEventListener('input', filterPrepositions);
  prepExpand.addEventListener('click', () => {
    const expanded = prepExpand.getAttribute('aria-pressed') === 'true';
    prepExpand.setAttribute('aria-pressed', String(!expanded));
    prepSearch.value = '';
    filterPrepositions();
  });

  root.querySelectorAll<HTMLButtonElement>('[data-nad-go]').forEach(button => {
    button.addEventListener('click', () => {
      const name = button.dataset.nadGo!;
      const panel = panels.get(name)!;
      const { preposition, mixedAnswer, nadHelp, note } = button.dataset;
      let reason = button.dataset.reason || '';
      let example = button.dataset.example || '';

      if (name === 'location') {
        mixedWord.textContent = preposition!;
        placeExample.textContent = example;
        destinationExample.textContent = button.dataset.destination!;
      } else if (mixedAnswer === 'place') {
        reason = 'Le groupe indique le lieu de l’action (wo ?). Avec cette préposition, il se met au datif.';
        example = placeExample.textContent!;
      } else if (mixedAnswer === 'destination') {
        reason = 'Le groupe indique la destination (wohin ?). Avec cette préposition, il se met à l’accusatif.';
        example = destinationExample.textContent!;
      }

      if (panel.hasAttribute('data-nad-result')) {
        const reasonLine = panel.querySelector<HTMLElement>('[data-nad-reason]')!;
        reasonLine.textContent = reason;
        reasonLine.hidden = !reason;
        panel.querySelector<HTMLElement>('[data-nad-example]')!.textContent = example;
        panel.querySelector<HTMLElement>('[data-nad-example-block]')!.hidden = !example;
        const noteLine = panel.querySelector<HTMLElement>('[data-nad-note]')!;
        noteLine.textContent = note ?? '';
        noteLine.hidden = !note;
      } else if (name === 'other' && nadHelp) {
        const topic = panel.querySelector<HTMLButtonElement>(`[data-nad-help-tab="${nadHelp}"]`)!;
        selectView(topic);
      }

      history.push(current);
      show(name);
    });
  });

  viewChoices.forEach(button => button.addEventListener('click', () => selectView(button)));

  const formGroups = [...root.querySelectorAll<HTMLElement>('[data-nad-form-panel]')].map(panel => {
    const buttons = [...panel.querySelectorAll<HTMLButtonElement>('[data-nad-form]')];
    const article = panel.querySelector<HTMLElement>('[data-nad-active-article]')!;
    const ending = panel.querySelector<HTMLElement>('[data-nad-active-ending]')!;
    function selectForm(button: HTMLButtonElement) {
      buttons.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      article.textContent = button.dataset.article || 'aucun';
      article.lang = button.dataset.article ? 'de' : 'fr';
      ending.textContent = button.dataset.ending!;
    }
    buttons.forEach(button => button.addEventListener('click', () => selectForm(button)));
    return () => selectForm(buttons[0]);
  });

  const verbTests = [...root.querySelectorAll<HTMLElement>('[data-verb-test]')].map(test => {
    const buttons = [...test.querySelectorAll<HTMLButtonElement>('[data-verb-answer]')];
    const answers = buttons.filter(button => button.dataset.verbAnswer === 'yes');
    const feedback = test.querySelector<HTMLElement>('[data-verb-feedback]')!;
    for (const button of buttons) {
      button.addEventListener('click', () => {
        buttons.forEach(word => word.removeAttribute('data-incorrect'));
        if (!answers.includes(button)) {
          button.setAttribute('data-incorrect', '');
          feedback.textContent = button.dataset.hint!;
          return;
        }
        button.setAttribute('aria-pressed', 'true');
        const complete = answers.every(word => word.getAttribute('aria-pressed') === 'true');
        feedback.textContent = complete ? test.dataset.completion! : button.dataset.hint!;
      });
    }
    return { buttons, feedback };
  });

  back.addEventListener('click', () => {
    const previous = history.pop();
    if (previous) show(previous);
  });
  restart.addEventListener('click', () => {
    history.length = 0;
    initialViews.forEach(selectView);
    prepSearch.value = '';
    prepExpand.setAttribute('aria-pressed', 'false');
    filterPrepositions();
    formGroups.forEach(reset => reset());
    for (const { buttons, feedback } of verbTests) {
      buttons.forEach(button => {
        button.setAttribute('aria-pressed', 'false');
        button.removeAttribute('data-incorrect');
      });
      feedback.textContent = '';
    }
    show('verb');
  });

  root.hidden = false;
}
