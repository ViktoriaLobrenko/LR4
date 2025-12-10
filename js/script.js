// =====================================
//     ЕЛЕМЕНТИ СТОРІНКИ
// =====================================

const userFormSection = document.getElementById('user-form');
const difficultySection = document.getElementById('difficulty-section');
const quizSection = document.getElementById('quiz-section');
const resultSection = document.getElementById('result-section');

const startForm = document.getElementById('startForm');
const usernameInput = document.getElementById('username');
const groupInput = document.getElementById('group');

const difficultySelect = document.getElementById('difficulty');
const startQuizBtn = document.getElementById('startQuizBtn');

const questionsContainer = document.getElementById('questions-container');
const finishBtn = document.getElementById('finishBtn');

const resultName = document.getElementById('result-name');
const resultGroup = document.getElementById('result-group');
const resultScore = document.getElementById('result-score');

let username = "";
let group = "";
let selectedQuestions = [];

// =====================================
//     СЛУЖБОВІ ФУНКЦІЇ
// =====================================

function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

function norm(s) { return String(s || '').trim().toLowerCase(); }

function setsEqual(a = [], b = []) {
    const A = new Set(a.map(norm));
    const B = new Set(b.map(norm));
    if (A.size !== B.size) return false;
    for (let x of A) if (!B.has(x)) return false;
    return true;
}

// =====================================
//     БАНК ПИТАНЬ (15 на кожен рівень)
// =====================================

const questionsBank = {
    easy: [
        { type: "radio", question: "Який метод повертає елемент за id?", answers: ["getElementById()", "querySelector()", "getElementsByClassName()"], correct: ["getElementById()"] },
        { type: "radio", question: "Який тип даних повертає querySelectorAll()?", answers: ["NodeList", "Array", "HTMLCollection"], correct: ["NodeList"] },
        { type: "select", question: "Вибери перший елемент за CSS-селектором", answers: ["querySelector()", "getElementById()", "getElementsByTagName()"], correct: ["querySelector()"] },
        { type: "checkbox", question: "Які методи повертають колекцію?", answers: ["getElementsByTagName()", "querySelectorAll()", "innerHTML"], correct: ["getElementsByTagName()", "querySelectorAll()"] },
        { type: "fill", question: "Заповни: document._______('myClass')", correct: ["getElementsByClassName"] },
        { type: "radio", question: "DOM — це:", answers: ["Об’єктна модель документа", "База даних", "Мова"], correct: ["Об’єктна модель документа"] },
        { type: "radio", question: "Який метод повертає всі <p> елементи?", answers: ["getElementsByTagName('p')", "querySelector('#p')", "getElementById('p')"], correct: ["getElementsByTagName('p')"] },
        { type: "checkbox", question: "Які існують типи вузлів?", answers: ["Element", "Text", "Function"], correct: ["Element", "Text"] },
        { type: "radio", question: "Який метод шукає по CSS-селектору?", answers: ["querySelector()", "getElementsByClassName()", "createElement()"], correct: ["querySelector()"] },
        { type: "fill", question: "Встав пропуск: element.text_______", correct: ["textContent"] },
        { type: "radio", question: "Що повертає getElementsByClassName()?", answers: ["HTMLCollection", "NodeList", "Array"], correct: ["HTMLCollection"] },
        { type: "radio", question: "Чи можна доступитись до DOM з JS?", answers: ["Так", "Ні", "Тільки інколи"], correct: ["Так"] },
        { type: "select", question: "Яка властивість повертає дітей?", answers: ["children", "innerHTML", "tagName"], correct: ["children"] },
        { type: "checkbox", question: "Оберіть правильні методи пошуку", answers: ["querySelector()", "querySelectorAll()", "toString()"], correct: ["querySelector()", "querySelectorAll()"] },
        { type: "fill", question: "Встав: element.classList.____('active')", correct: ["add"] }
    ],

    medium: [
        { type: "radio", question: "Що повертає parentNode?", answers: ["Батьківський елемент", "Першого нащадка", "Наступний елемент"], correct: ["Батьківський елемент"] },
        { type: "checkbox", question: "Які властивості є колекцією?", answers: ["children", "childNodes", "innerHTML"], correct: ["children", "childNodes"] },
        { type: "debug", question: "Виправ помилку: document.getElementByID('box')", correct: ["getElementById"] },
        { type: "radio", question: "Що повертає querySelectorAll?", answers: ["NodeList", "HTMLCollection", "Array"], correct: ["NodeList"] },
        { type: "select", question: "Яка властивість повертає наступний елемент?", answers: ["nextElementSibling", "previousSibling", "firstChild"], correct: ["nextElementSibling"] },
        { type: "radio", question: "Який метод створює елемент?", answers: ["createElement()", "append()", "innerHTML"], correct: ["createElement()"] },
        { type: "checkbox", question: "Які методи змінюють DOM?", answers: ["append()", "remove()", "querySelectorAll()"], correct: ["append()", "remove()"] },
        { type: "fill", question: "Заповни: element.style.____ = 'red'", correct: ["color"] },
        { type: "radio", question: "childNodes включає:", answers: ["Всі вузли", "Лише елементи", "Тільки текст"], correct: ["Всі вузли"] },
        { type: "checkbox", question: "Оберіть текстові вузли", answers: ["Текст у тегу", "Пробіли", "Коментар"], correct: ["Текст у тегу", "Пробіли"] },
        { type: "fill", question: "Встав: element.setAttribute('id', _____)", correct: ["value"] },
        { type: "radio", question: "Що повертає firstElementChild?", answers: ["Перший дочірній елемент", "Текст", "Наступний елемент"], correct: ["Перший дочірній елемент"] },
        { type: "radio", question: "Який метод вставляє елемент у кінець?", answers: ["appendChild()", "prepend()", "before()"], correct: ["appendChild()"] },
        { type: "select", question: "Оберіть правильну навігацію", answers: ["parentNode", "classList", "onclick"], correct: ["parentNode"] },
        { type: "debug", question: "Виправ: let item = doc.querySelector('.box')", correct: ["document"] }
    ],

    hard: [
        { type: "drag", question: "Розташуй шлях навігації", items: ["parentNode", "children", "firstElementChild"], correct: ["parentNode", "children", "firstElementChild"] },
        { type: "radio", question: "Що робить insertBefore()?", answers: ["Вставляє перед елементом", "Заміщує елемент", "Видаляє"], correct: ["Вставляє перед елементом"] },
        { type: "code", question: "Напиши вибір усіх .item", correct: ["document.querySelectorAll('.item')"] },
        { type: "checkbox", question: "Які методи працюють з класами?", answers: ["classList.add()", "classList.remove()", "innerText"], correct: ["classList.add()", "classList.remove()"] },
        { type: "fill", question: "Встав: element.replace____('old','new')", correct: ["Child"] },
        { type: "radio", question: "Що повертає closest()?", answers: ["Найближчий батьківський селектор", "Дитину", "Сусіда"], correct: ["Найближчий батьківський селектор"] },
        { type: "debug", question: "Знайди помилку: document.queryselector('.box')", correct: ["querySelector"] },
        { type: "radio", question: "Що робить cloneNode(true)?", answers: ["Клонує з дітьми", "Клонує без дітей", "Не працює"], correct: ["Клонує з дітьми"] },
        { type: "checkbox", question: "Які методи додають елемент у DOM?", answers: ["append()", "prepend()", "remove()"], correct: ["append()", "prepend()"] },
        { type: "fill", question: "Заповни: node.remove_____()", correct: ["Child"] },
        { type: "code", question: "Напиши код: створити div", correct: ["document.createElement('div')"] },
        { type: "radio", question: "Що лежить в innerHTML?", answers: ["HTML у вигляді тексту", "CSS", "JS"], correct: ["HTML у вигляді тексту"] },
        { type: "radio", question: "Що таке event.target?", answers: ["Елемент-джерело події", "Тип події", "Обробник"], correct: ["Елемент-джерело події"] },
        { type: "checkbox", question: "Оберіть методи вставки", answers: ["after()", "before()", "getBoundingClientRect()"], correct: ["after()", "before()"] },
        { type: "code", question: "Напиши код: вибрати перший <li>", correct: ["document.querySelector('li')"] }
    ]
};

// =====================================
//   ВИБІР 10 ПИТАНЬ (глибока копія + shuffle)
// =====================================

function getRandomQuestions(level) {
    const deepCopy = questionsBank[level].map(q => JSON.parse(JSON.stringify(q)));
    return shuffle(deepCopy).slice(0, 10);
}

// =====================================
//     КЛАСИ ПИТАНЬ (УСІ з shuffle([...]))
// =====================================

class Question {
    constructor(q, index) {
        this.question = q.question;
        this.correct = q.correct || [];
        this.answers = q.answers || [];
        this.items = q.items || [];
        this.type = q.type;
        this.index = index;
    }
    render() { }
    check() { return 0; }
}

class RadioQuestion extends Question {
    render() {
        const div = document.createElement("div");
        div.className = "question-block";
        div.innerHTML = `<h3>${this.index + 1}. ${this.question}</h3>`;
        shuffle([...this.answers]).forEach(ans => {
            const label = document.createElement("label");
            label.innerHTML = `<input type="radio" name="q${this.index}" value="${ans}"> ${ans}`;
            div.appendChild(label);
        });
        return div;
    }
    check() {
        const c = document.querySelector(`input[name="q${this.index}"]:checked`);
        return c && norm(c.value) === norm(this.correct[0]) ? 1 : 0;
    }
}

class CheckboxQuestion extends Question {
    render() {
        const div = document.createElement("div");
        div.className = "question-block";
        div.innerHTML = `<h3>${this.index + 1}. ${this.question}</h3>`;
        shuffle([...this.answers]).forEach(ans => {
            const label = document.createElement("label");
            label.innerHTML = `<input type="checkbox" name="q${this.index}" value="${ans}"> ${ans}`;
            div.appendChild(label);
        });
        return div;
    }
    check() {
        const checked = [...document.querySelectorAll(`input[name="q${this.index}"]:checked`)].map(el => el.value);
        return setsEqual(checked, this.correct) ? 1 : 0;
    }
}

class SelectQuestion extends Question {
    render() {
        const div = document.createElement("div");
        div.className = "question-block";
        div.innerHTML = `<h3>${this.index + 1}. ${this.question}</h3>`;
        const select = document.createElement("select");
        select.id = `q${this.index}`;
        shuffle([...this.answers]).forEach(ans => {
            const op = document.createElement("option");
            op.value = ans;
            op.textContent = ans;
            select.appendChild(op);
        });
        div.appendChild(select);
        return div;
    }
    check() {
        const val = document.getElementById(`q${this.index}`).value;
        return norm(val) === norm(this.correct[0]) ? 1 : 0;
    }
}

class FillQuestion extends Question {
    render() {
        const div = document.createElement("div");
        div.className = "question-block";
        div.innerHTML = `<h3>${this.index + 1}. ${this.question}</h3>`;
        const input = document.createElement("input");
        input.id = `q${this.index}`;
        div.appendChild(input);
        return div;
    }
    check() {
        const val = document.getElementById(`q${this.index}`).value;
        return norm(val).includes(norm(this.correct[0])) ? 1 : 0;
    }
}

class CodeQuestion extends Question {
    render() {
        const div = document.createElement("div");
        div.className = "question-block";
        div.innerHTML = `<h3>${this.index + 1}. ${this.question}</h3>`;
        const ta = document.createElement("textarea");
        ta.id = `q${this.index}`;
        ta.rows = 3;
        div.appendChild(ta);
        return div;
    }
    check() {
        const val = (document.getElementById(`q${this.index}`).value || "").toLowerCase();
        return val.includes(norm(this.correct[0])) ? 1 : 0;
    }
}

class DragQuestion extends Question {
    render() {
        const div = document.createElement("div");
        div.className = "question-block";
        div.innerHTML = `<h3>${this.index + 1}. ${this.question}</h3>`;
        const list = document.createElement("ul");
        list.className = "drag-list";
        list.dataset.index = this.index;

        shuffle([...this.items]).forEach(item => {
            const li = document.createElement("li");
            li.className = "drag-item";
            li.textContent = item;
            li.draggable = true;

            li.addEventListener("dragstart", e => {
                e.dataTransfer.setData("text/plain", item);
            });

            li.addEventListener("dragover", e => e.preventDefault());

            li.addEventListener("drop", e => {
                e.preventDefault();
                const draggedText = e.dataTransfer.getData("text/plain");
                const draggedEl = [...list.children].find(li => li.textContent === draggedText);
                list.insertBefore(draggedEl, li);
            });

            list.appendChild(li);
        });

        div.appendChild(list);
        return div;
    }

    check() {
        const list = document.querySelector(`.drag-list[data-index="${this.index}"]`);
        const items = [...list.children].map(li => li.textContent.trim());
        return JSON.stringify(items) === JSON.stringify(this.correct) ? 1 : 0;
    }
}

// =====================================
//     КЛАС QUIZ
// =====================================

class Quiz {
    constructor(questions) {
        this.questions = questions;
        this.instances = [];
    }

    render() {
        questionsContainer.innerHTML = "";
        this.instances = this.questions.map((q, index) => {
            let obj;
            switch (q.type) {
                case "radio": obj = new RadioQuestion(q, index); break;
                case "checkbox": obj = new CheckboxQuestion(q, index); break;
                case "select": obj = new SelectQuestion(q, index); break;
                case "fill": obj = new FillQuestion(q, index); break;
                case "debug":
                case "code": obj = new CodeQuestion(q, index); break;
                case "drag": obj = new DragQuestion(q, index); break;
            }
            const el = obj.render();
            questionsContainer.appendChild(el);
            return obj;
        });
    }

    calculateScore() {
        return this.instances.reduce((sum, q) => sum + q.check(), 0);
    }
}

// =====================================
//     ЛОГІКА ІНТЕРФЕЙСУ
// =====================================

let quiz = null;

startForm.addEventListener("submit", e => {
    e.preventDefault();
    username = usernameInput.value.trim();
    group = groupInput.value.trim();
    if (!username || !group) return alert('Введіть ПІБ та групу');

    userFormSection.style.display = "none";
    difficultySection.style.display = "block";
});

startQuizBtn.addEventListener("click", () => {
    const level = difficultySelect.value;

    selectedQuestions = getRandomQuestions(level);
    quiz = new Quiz(selectedQuestions);
    quiz.render();

    difficultySection.style.display = "none";
    quizSection.style.display = "block";
});

finishBtn.addEventListener("click", () => {
    const score = quiz.calculateScore();
    resultName.textContent = username;
    resultGroup.textContent = group;
    resultScore.textContent = score;

    quizSection.style.display = "none";
    resultSection.style.display = "block";

    localStorage.setItem("lastResult", JSON.stringify({ username, group, score }));
});
