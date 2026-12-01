const container = document.getElementById('exercises');
const scoreContainer = document.getElementById('score-container');
const scoreFirstElem = document.getElementById('score-first');
const scoreSecondElem = document.getElementById('score-second');
const scoreThirdElem = document.getElementById('score-third');
document.documentElement.classList.toggle('embedded', window.self !== window.top);

let scoreFirst = 0, scoreSecond = 0, scoreThird = 0;

const playablePhrases = phrases.filter(phrase => phrase.french.trim() && phrase.german[0]?.trim());
playablePhrases.forEach((phrase, index) => {
    const correctAnswer = phrase.german[0].replace('.', '').trim().replace(/\s+/g, ' ');
    const words = correctAnswer.split(' ').sort(() => Math.random() - 0.5);
    let lastAnswer = '';
    let attempts = 0;

    const div = document.createElement('section');
    div.classList.add('phrase');
    div.setAttribute('aria-labelledby', `prompt-${index}`);
    div.innerHTML = `
        <p id="prompt-${index}"><strong>${index + 1}.</strong> </p>
        <div class="words" id="words-${index}" role="group" aria-label="Mots disponibles"></div>
        <div class="answer" id="answer-${index}" role="group" aria-label="Ta réponse"></div>
        <div class="btn-container">
            <button class="btn-validate" type="button" id="validate-${index}" disabled>Valider</button>
            <p id="feedback-${index}" class="feedback" aria-live="polite"></p>
        </div>
    `;
    container.appendChild(div);
    div.querySelector('p').append(phrase.french);

    const validateBtn = document.getElementById(`validate-${index}`);
    const answerContainer = document.getElementById(`answer-${index}`);
    const feedback = document.getElementById(`feedback-${index}`);
    const bank = document.getElementById(`words-${index}`);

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
        const isComplete = answerContainer.children.length === words.length;
        validateBtn.disabled = !isComplete || currentAnswer() === lastAnswer;
    }

    validateBtn.addEventListener('click', () => {
        const userAnswer = currentAnswer();
        attempts++;
        lastAnswer = userAnswer;

        if (userAnswer === correctAnswer) {
            feedback.textContent = "Bonne réponse !";
            feedback.className = "feedback correct";
            validateBtn.disabled = true;
            answerContainer.querySelectorAll('button').forEach(button => { button.disabled = true; });
            scoreByAttempts(attempts);
        } else {
            feedback.textContent = `Faux ! Tentative ${attempts}/3. Essayez encore.`;
            feedback.className = "feedback incorrect";
            if (attempts >= 3) {
                feedback.textContent = `Faux ! Réponse correcte : "${phrase.german[0]}". Vous pouvez réessayer.`;
                attempts = 0;
            }
        }
        toggleValidateButton();
    });
});

function scoreByAttempts(attempts) {
    if (attempts === 1) scoreFirst++;
    else if (attempts === 2) scoreSecond++;
    else if (attempts === 3) scoreThird++;

    if (scoreFirst + scoreSecond + scoreThird === playablePhrases.length) {
        showScore();
    }
}

function showScore() {
    scoreFirstElem.textContent = scoreFirst;
    scoreSecondElem.textContent = scoreSecond;
    scoreThirdElem.textContent = scoreThird;
    scoreContainer.style.display = 'block';
}
