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
    roleExample.hidden = station === 'verb' || station === 'prep';
    if (name === 'split') selectView(weilView);
    roleCue.textContent = panel.dataset.exampleCue || '';
    roleCue.hidden = !roleCue.textContent;
    const exampleRole = station === 'result' ? history.at(-1) : current;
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

  root.querySelectorAll<HTMLButtonElement>('[data-nad-go]').forEach(button => {
    button.addEventListener('click', () => {
      const name = button.dataset.nadGo!;
      const panel = panels.get(name)!;
      const { preposition, mixedAnswer } = button.dataset;
      let reason = button.dataset.reason || '';
      let example = button.dataset.example || '';

      if (name === 'location') {
        mixedWord.textContent = preposition!;
        placeExample.textContent = example;
        destinationExample.textContent = button.dataset.destination!;
      } else if (preposition) {
        reason = 'La préposition « ' + preposition + ' » demande ' + panel.dataset.caseArticle + '.';
      } else if (mixedAnswer === 'place') {
        reason = 'Le groupe indique le lieu de l’action (wo ?). Avec cette préposition, il se met au datif.';
        example = placeExample.textContent!;
      } else if (mixedAnswer === 'destination') {
        reason = 'Le groupe indique la destination (wohin ?). Avec cette préposition, il se met à l’accusatif.';
        example = destinationExample.textContent!;
      }

      if (panel.hasAttribute('data-case-article')) {
        const reasonLine = panel.querySelector<HTMLElement>('[data-nad-reason]')!;
        reasonLine.textContent = reason;
        reasonLine.hidden = !reason;
        const exampleLine = panel.querySelector<HTMLElement>('[data-nad-example]')!;
        exampleLine.textContent = example;
        exampleLine.hidden = !example;
      }

      history.push(current);
      show(name);
    });
  });

  viewChoices.forEach(button => button.addEventListener('click', () => selectView(button)));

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
