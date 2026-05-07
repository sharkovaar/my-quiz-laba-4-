/** * Правильные ответы * @type Object */
const CORRECT_ANSWERS = {
    q1: "Гербициды",
    q2: "Азот",
    q3: ["Загрязнение вод", "Накопление нитратов"],
    q4: ["Акарициды", "Родентициды"],
    q5: "Биоаккумуляция",
    q6: "Апатиты",
    q7: "органические",
    q8: "инсектициды"
};

/** * Заголовки для таблицы * @type Array */
const QUESTIONS_TEXT = [
    "Типы пестицидов", "Азотные удобрения", "Последствия избытка", "Виды веществ",
    "Биоаккумуляция", "Источник фосфора", "Органические удобрения", "Инсектициды"
];

/* Количественно секунд  @type Number */
let timeLeft = 300;

/* Числовой индентификатор таймера  @type Number */
let timerId;

/* Количество секунд в минуте  @type Number */
const SECOND = 60;

/* Порог для добавления ведущего нуля  @type Number */
const COMPARE = 10;

/** * Количество милисекунд в секундк * @type Number */
const MLSEC = 1000;

/*Количество вопрсов @type Number*/
const TOTAL_QUESTIONS = Object.keys(CORRECT_ANSWERS).length;

/*Вопросы с несколькими ответами @type Array */
const MULTIPLE_CHOICE_INDEXES = [3, 4];

/*Вопросы с текстовым ответом @type Array */
const TEXT_INPUT_INDEXES = [7, 8];

/*Первый вопрос*@type Number*/
const FIRST_QUESTIONS = 1;

/* Запускает тест: скрывает приветствие, отображает вопросы и включает таймер */
function startQuiz() {
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';
    timerId = setInterval(() => {
        timeLeft--;
        let mins = Math.floor(timeLeft / SECOND);
        let secs = timeLeft % SECOND;
        document.getElementById('time').innerText = `${mins}:${secs < COMPARE ? '0' : ''}${secs}`;
        if (timeLeft <= 0) finishQuiz();
    }, MLSEC);
}

/** * Завершает тест: останавливает таймер, проверяет ответы и формирует итоговую таблицу */
function finishQuiz() {
    clearInterval(timerId);
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('result-area').style.display = 'block';
    let form = document.getElementById('quiz-form');
    let formData = new FormData(form);
    let tableBody = document.getElementById('table-body');
    let totalPoints = 0;
    tableBody.innerHTML = "";

    for (let i = FIRST_QUESTIONS; i <= TOTAL_QUESTIONS; i++) {
        let key = `q${i}`;
        let userAns = "";
        let isCorrect = false;

        if (MULTIPLE_CHOICE_INDEXES.includes(i)) {
            let checked = formData.getAll(key);
            userAns = checked.join(", ");
            isCorrect = JSON.stringify(checked.sort()) === JSON.stringify(CORRECT_ANSWERS[key].sort());
        } else if (TEXT_INPUT_INDEXES.includes(i)) {
            userAns = (formData.get(key) || "").trim();
            isCorrect = userAns.toLowerCase() === CORRECT_ANSWERS[key].toLowerCase();
        } else {
            userAns = formData.get(key);
            isCorrect = userAns === CORRECT_ANSWERS[key];
        }

        if (isCorrect) totalPoints++;
        let row = tableBody.insertRow();
        row.className = isCorrect ? 'correct' : 'incorrect';
        let correctDisplay = Array.isArray(CORRECT_ANSWERS[key]) ? CORRECT_ANSWERS[key].join(", ") : CORRECT_ANSWERS[key];
        
        row.innerHTML = `
            <td>${i}</td>
            <td>${QUESTIONS_TEXT[i - 1]}</td>
            <td>${userAns || "Нет ответа"}</td>
            <td>${correctDisplay}</td>
            <td>${isCorrect ? 1 : 0}</td>
        `;
    }
    document.getElementById('total-score').innerText = `Итого: ${totalPoints} из ${TOTAL_QUESTIONS}`;
}
