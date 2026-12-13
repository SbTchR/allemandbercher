const container = document.getElementById('exercises');
const scoreContainer = document.getElementById('score-container');
const scoreFirstElem = document.getElementById('score-first');
const scoreSecondElem = document.getElementById('score-second');
const scoreThirdElem = document.getElementById('score-third');
const scoreLaterElem = document.getElementById('score-later');
document.documentElement.classList.toggle('embedded', window.self !== window.top);

let scoreFirst = 0, scoreSecond = 0, scoreThird = 0, scoreLater = 0;

const playablePhrases = phrases.filter(phrase => phrase.french.trim() && phrase.german[0]?.trim());
playablePhrases.forEach((phrase, index) => {
    const answers = phrase.german.map(text => text.trim().replace(/\.$/, '').replace(/\s+/g, ' '));
    const words = answers[0].split(' ');
    for (let i = words.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [words[i], words[j]] = [words[j], words[i]];
    }
    if (answers.includes(words.join(' '))) words.push(words.shift());
    const mistakes = new Set();
    const mistakesBeforeSolution = words.length === 2 ? 1 : 3;

    const div = document.createElement('section');
    div.classList.add('phrase');
    div.setAttribute('aria-labelledby', `prompt-${index}`);
    div.innerHTML = `
        <p id="prompt-${index}"><strong>${index + 1}.</strong> </p>
        <div class="words" id="words-${index}" role="group" aria-label="Mots disponibles"></div>
        <div class="answer" id="answer-${index}" role="group" aria-label="Ta réponse"></div>
        <div class="btn-container">
            <button class="btn-validate" type="button" id="validate-${index}" disabled>Valider</button>
            <button type="button" aria-controls="solution-${index}" aria-expanded="false" hidden>Voir le corrigé</button>
            <p id="feedback-${index}" class="feedback" aria-live="polite"></p>
        </div>
        <p class="solution" id="solution-${index}" lang="de" hidden></p>
    `;
    container.appendChild(div);
    div.querySelector('p').append(phrase.french);

    const validateBtn = document.getElementById(`validate-${index}`);
    const answerContainer = document.getElementById(`answer-${index}`);
    const feedback = document.getElementById(`feedback-${index}`);
    const bank = document.getElementById(`words-${index}`);
    const reveal = div.querySelector('[aria-expanded]');
    const solution = document.getElementById(`solution-${index}`);
    function showSolution(open) {
        solution.hidden = !open;
        solution.textContent = open ? phrase.german[0] : '';
        reveal.setAttribute('aria-expanded', String(open));
        reveal.textContent = open ? 'Masquer le corrigé' : 'Voir le corrigé';
    }
    reveal.addEventListener('click', () => showSolution(solution.hidden));

    words.forEach(word => {
        const choice = document.createElement('button');
        choice.type = 'button';
        choice.className = 'word';
        choice.lang = 'de';
        choice.textContent = word;
        bank.append(choice);
        choice.addEventListener('click', () => {
            const selected = document.createElement('button');
            selected.type = 'button';
            selected.textContent = word;
            selected.setAttribute('aria-label', `Retirer « ${word} »`);
            selected.addEventListener('click', () => {
                selected.remove();
                choice.disabled = false;
                choice.focus({ preventScroll: true });
                toggleValidateButton();
            });
            answerContainer.append(selected);
            choice.disabled = true;
            toggleValidateButton();
        });
    });

    function currentAnswer() {
        return Array.from(answerContainer.children, button => button.textContent).join(' ');
    }

    function toggleValidateButton() {
        const complete = answerContainer.children.length === words.length;
        const repeated = complete && mistakes.has(currentAnswer());
        validateBtn.disabled = !complete || repeated;
        feedback.textContent = repeated ? 'Tu as déjà essayé cet ordre. Essaie une autre combinaison.' : '';
    }

    validateBtn.addEventListener('click', () => {
        const userAnswer = currentAnswer();
        validateBtn.disabled = true;
        if (answers.includes(userAnswer)) {
            feedback.textContent = 'Bonne réponse !';
            feedback.className = 'feedback correct';
            reveal.hidden = true;
            showSolution(false);
            answerContainer.querySelectorAll('button').forEach(button => { button.disabled = true; });
            scoreByAttempts(mistakes.size + 1);
        } else {
            mistakes.add(userAnswer);
            reveal.hidden = mistakes.size < mistakesBeforeSolution;
            feedback.className = 'feedback incorrect';
            feedback.textContent = reveal.hidden
                ? `Essai ${mistakes.size} sur ${mistakesBeforeSolution} avant le corrigé. Vérifie l’ordre des mots.`
                : 'Essaie encore ou consulte le corrigé de cette phrase.';
        }
    });
});

function scoreByAttempts(attempts) {
    if (attempts === 1) scoreFirst++;
    else if (attempts === 2) scoreSecond++;
    else if (attempts === 3) scoreThird++;
    else scoreLater++;

    if (scoreFirst + scoreSecond + scoreThird + scoreLater === playablePhrases.length) {
        showScore();
    }
}

function showScore() {
    scoreFirstElem.textContent = scoreFirst;
    scoreSecondElem.textContent = scoreSecond;
    scoreThirdElem.textContent = scoreThird;
    scoreLaterElem.textContent = scoreLater;
    scoreContainer.style.display = 'block';
}
