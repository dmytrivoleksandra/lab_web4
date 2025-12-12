/* --- створення шаблонів питань --- */

// Базовий батьківський клас для будь-якого питання
class Question {
    constructor(id, text, type, points) {
        this.id = id; // Унікальний номер питання
        this.text = text;
        this.type = type; // radio, checkbox, select, text, dragdrop
        this.points = points; // Кількість балів
    }

    render(index) {
        return `<div class="question-card" data-id="${this.id}">
                    <div class="question-title">${index + 1}. ${this.text}</div>
                    <div class="question-body"></div>
                </div>`;
    }
}

// 2.2 Тип: Одна правильна відповідь (Radio)
class RadioQuestion extends Question {
    constructor(id, text, options, correctAnswer, points = 1) {
        //викликає конструктор батьківського класу 
        super(id, text, 'radio', points);
        this.options = options; // Масив варіантів відповідей
        this.correctAnswer = correctAnswer;
    }

    render(index) {
        //перемішування варіантів
        const optionsHtml = this.shuffle(this.options).map(opt => `
            <label class="option-label">
                <input type="radio" name="q_${this.id}" value="${opt}"> ${opt}
            </label>
        `).join('');

        return `<div class="question-card" data-id="${this.id}" data-type="radio">
                    <div class="question-title">${index + 1}. ${this.text}</div>
                    <div class="question-body">${optionsHtml}</div>
                </div>`;
    }

    shuffle(array) {  // Допоміжний метод для випадкового перемішування масиву
        return array.sort(() => Math.random() - 0.5);
    }
}

// Кілька правильних відповідей (Checkbox)
class CheckboxQuestion extends Question {
    constructor(id, text, options, correctAnswers, points = 2) {
        super(id, text, 'checkbox', points);
        this.options = options;
        this.correctAnswers = correctAnswers; 
    }

    render(index) {
        const optionsHtml = this.options.sort(() => Math.random() - 0.5).map(opt => `
            <label class="option-label">
                <input type="checkbox" name="q_${this.id}" value="${opt}"> ${opt}
            </label>
        `).join('');

        return `<div class="question-card" data-id="${this.id}" data-type="checkbox">
                    <div class="question-title">${index + 1}. ${this.text} (Оберіть всі правильні)</div>
                    <div class="question-body">${optionsHtml}</div>
                </div>`;
    }
}

//  Випадаючий список (Select)
class SelectQuestion extends Question {
    constructor(id, text, options, correctAnswer, points = 1) {
        super(id, text, 'select', points);
        this.options = options;
        this.correctAnswer = correctAnswer;
    }

    render(index) {
        const optionsHtml = `<option value="" disabled selected>Оберіть варіант</option>` + 
            this.options.map(opt => `<option value="${opt}">${opt}</option>`).join('');

        return `<div class="question-card" data-id="${this.id}" data-type="select">
                    <div class="question-title">${index + 1}. ${this.text}</div>
                    <select name="q_${this.id}">${optionsHtml}</select>
                </div>`;
    }
}

//  Клас для текстового вводу (може бути код або слово)
class TextQuestion extends Question {
    constructor(id, text, correctPattern, points = 3, isCode = false) {
        super(id, text, 'text', points);
        this.correctPattern = correctPattern; 
        this.isCode = isCode;
    }

    render(index) {
        const inputType = this.isCode ? '<textarea rows="3" class="code-input"></textarea>' : '<input type="text">';
        return `<div class="question-card" data-id="${this.id}" data-type="text">
                    <div class="question-title">${index + 1}. ${this.text}</div>
                    ${inputType}
                </div>`;
    }
}

//  Drag & Drop
class DragDropQuestion extends Question {
    constructor(id, text, pairs, points = 4) {
        super(id, text, 'dragdrop', points);
        this.pairs = pairs; 
    }

    render(index) {
        const terms = Object.keys(this.pairs).sort(() => Math.random() - 0.5);
        const definitions = Object.values(this.pairs).sort(() => Math.random() - 0.5);

        // Створюємо елементи, які можна тягати
        const draggables = terms.map(term => 
            `<div class="draggable" draggable="true" id="term_${term}">${term}</div>`
        ).join('');

        // Створюємо зони куди кидати
        const zones = definitions.map(def => 
            `<div class="dd-drop-zone" data-val="${def}">
                <strong>${def}</strong>
                <div class="drop-area"></div>
             </div>`
        ).join('');

        return `<div class="question-card" data-id="${this.id}" data-type="dragdrop">
                    <div class="question-title">${index + 1}. ${this.text} (Перетягніть термін до визначення)</div>
                    <div class="dd-container">
                        <div class="dd-source" style="width:40%">${draggables}</div>
                        <div class="dd-targets" style="width:55%">${zones}</div>
                    </div>
                </div>`;
    }
}

/* --- БАНК ПИТАНЬ, екземпляри класів --- */
const questionBank = {
    easy: [
        // 1. Основи функцій
        new RadioQuestion(101, "Яке ключове слово використовується для оголошення функції?", ["function", "def", "func", "declare"], "function"),
        new RadioQuestion(102, "Як викликати функцію з ім'ям 'myFunc'?", ["myFunc()", "call myFunc", "myFunc", "run(myFunc)"], "myFunc()"),
        new CheckboxQuestion(103, "Які існують типи оголошення функцій?", ["Function Declaration", "Arrow Function", "Class Function", "Function Expression"], ["Function Declaration", "Arrow Function", "Function Expression"]),
        
        // 2. Типи даних та змінні
        new SelectQuestion(104, "Що повертає функція, якщо немає return?", ["undefined", "null", "0", "error"], "undefined"),
        new TextQuestion(105, "Який оператор присвоєння значення змінній?", "=", 1),
        new RadioQuestion(106, "Який тип даних у `true`?", ["boolean", "string", "number", "object"], "boolean"),
        new CheckboxQuestion(107, "Які ключові слова створюють змінну?", ["let", "const", "var", "int"], ["let", "const", "var"]),
        
        // 3. Синтаксис
        new TextQuestion(108, "Який символ використовується для блоку коду (тіла функції)?", "{", 1),
        new RadioQuestion(109, "Як написати коментар в один рядок?", ["// коментар", "/* коментар */", "# коментар", ""], "// коментар"),
        
        // 4. DOM та вивід
        new SelectQuestion(110, "Яка команда виводить повідомлення в консоль?", ["console.log", "print", "echo", "alert"], "console.log"),
        new TextQuestion(111, "Як називається метод пошуку елемента за ID? `document.___('id')`", /(getElementById)/i, 2, true),
        new RadioQuestion(112, "Що таке DOM?", ["Document Object Model", "Data Object Mode", "Document Over Module"], "Document Object Model"),
        
        // 5. Drag & Drop (Прості типи)
        new DragDropQuestion(113, "Встановіть відповідність типу даних і приклада", {
            "String": "'Hello World'",
            "Number": "42",
            "Boolean": "false"
        }),
        new TextQuestion(114, "Допишіть пропущене слово: `const sum = (a, b) => a + b;` це ___ функція.", /(стрілкова|arrow)/i, 2),
        new RadioQuestion(115, "Який оператор повертає залишок від ділення?", ["%", "/", "*", "mod"], "%")
    ],

    medium: [
        // 1. Логіка та умови
        new TextQuestion(201, "Виправте помилку: `if (a = 5) {}` (має бути порівняння)", "if (a == 5) {}", 3, true),
        new RadioQuestion(202, "Що виведе `Boolean(0)`?", ["false", "true", "undefined", "null"], "false"),
        new CheckboxQuestion(203, "Які значення є 'falsy' (хибними)?", ["0", "null", "undefined", "''", "1"], ["0", "null", "undefined", "''"]),
        
        // 2. Масиви та методи
        new DragDropQuestion(204, "Встановіть відповідність методів масиву", {
            "push": "Додає в кінець",
            "pop": "Видаляє з кінця",
            "shift": "Видаляє з початку"
        }),
        new RadioQuestion(205, "Який метод перетворює масив у рядок?", ["join()", "concat()", "slice()", "split()"], "join()"),
        new SelectQuestion(206, "Метод `map`...", ["повертає новий масив", "змінює поточний масив", "нічого не повертає"], "повертає новий масив"),
        
        // 3. Функції та події
        new TextQuestion(207, "Напишіть команду додавання слухача події 'click' на кнопку `btn`.", /(btn\.addEventListener\('click'|btn\.addEventListener\("click")/i, 4, true),
        new RadioQuestion(208, "Що таке `event.target`?", ["Елемент, по якому клікнули", "Сама подія", "Батьківський елемент"], "Елемент, по якому клікнули"),
        new CheckboxQuestion(209, "Які існують події миші?", ["click", "mouseover", "keydown", "mouseenter"], ["click", "mouseover", "mouseenter"]),
        
        // 4. Рядки та числа
        new TextQuestion(210, "Як називається цей синтаксис: `` `Hello ${name}` ``?", /(шаблонн|template|літерал)/i, 2),
        new RadioQuestion(211, "Результат `'1' + 2` в JS?", ["'12'", "3", "NaN", "Error"], "'12'"),
        
        // 5. Таймери та JSON
        new SelectQuestion(212, "Функція, що виконує код із затримкою?", ["setTimeout", "setInterval", "setDelay"], "setTimeout"),
        new DragDropQuestion(213, "Робота з JSON", {
            "JSON.parse": "Рядок -> Об'єкт",
            "JSON.stringify": "Об'єкт -> Рядок"
        }),
        new RadioQuestion(214, "Де зберігаються дані `localStorage`?", ["У браузері користувача", "На сервері", "В оперативній пам'яті"], "У браузері користувача"),
        new TextQuestion(215, "Властивість для зміни текстового вмісту елемента (без HTML)?", /(textContent|innerText)/, 2)
    ],

    hard: [
        // 1. Асинхронність
        new RadioQuestion(301, "Що повертає `async` функція?", ["Promise", "undefined", "Function", "Object"], "Promise"),
        new TextQuestion(302, "Ключове слово для очікування результату промісу?", "await", 2),
        new CheckboxQuestion(303, "Які стани має Promise?", ["pending", "fulfilled", "rejected", "running"], ["pending", "fulfilled", "rejected"]),
        
        // 2. ES6+ Фічі
        new TextQuestion(304, "Як називається оператор `...` перед масивом?", /(spread|rest|спред)/i, 3),
        new DragDropQuestion(305, "Деструктуризація", {
            "const {a} = obj": "Об'єкти",
            "const [a] = arr": "Масиви"
        }),
        new RadioQuestion(306, "Що робить `Object.freeze(obj)`?", ["Забороняє зміни об'єкта", "Робить копію", "Видаляє властивості"], "Забороняє зміни об'єкта"),
        
        // 3. Просунуті концепції
        new SelectQuestion(307, "Що таке замикання (Closure)?", ["Доступ функції до зовнішніх змінних", "Вкладений цикл", "Помилка пам'яті"], "Доступ функції до зовнішніх змінних"),
        new RadioQuestion(308, "Чому дорівнює `this` у стрілковій функції?", ["Контексту де вона створена (лексичний)", "Об'єкту виклику", "Global object"], "Контексту де вона створена (лексичний)"),
        new CheckboxQuestion(309, "Які методи прив'язують контекст `this`?", ["bind", "call", "apply", "attach"], ["bind", "call", "apply"]),
        
        // 4. Алгоритмічні задачі (код)
        new TextQuestion(310, "Напишіть функцію sum, яка приймає масив і повертає суму (використовуючи reduce).", /reduce/i, 5, true),
        new TextQuestion(311, "Що виведе `console.log(0.1 + 0.2 === 0.3)`?", "false", 4),
        
        // 5. Класи та ООП
        new RadioQuestion(312, "Як наслідувати клас в JS?", ["class A extends B", "class A inherits B", "class A : B"], "class A extends B"),
        new DragDropQuestion(313, "ООП терміни", {
            "constructor": "Ініціалізація об'єкта",
            "super": "Виклик батьківського конструктора",
            "static": "Метод самого класу"
        }),
        new RadioQuestion(314, "Що таке `Event Loop`?", ["Механізм виконання асинхронного коду", "Цикл for-loop", "Подія завантаження"], "Механізм виконання асинхронного коду"),
        new TextQuestion(315, "Як перевірити, чи є об'єкт масивом? `Array.___(obj)`", /(isArray)/, 3, true)
    ]
};

/* --- ГОЛОВНИЙ КОНТРОЛЕР --- */
class QuizApp {
    constructor() {
        this.student = { name: '', group: '' };
        this.currentQuestions = []; // Тут будуть обрані 10 питань
        this.score = 0; // Поточний рахунок
        this.maxScore = 0; // Максимально можливий рахунок
        
        // Отримуємо посилання на елементи DOM
        this.screens = document.querySelectorAll('.screen');
        this.authForm = document.getElementById('auth-form');
        this.quizForm = document.getElementById('quiz-form');

        // Запуск додатку
        this.init();
    }

    init() {
        // 1. Перевірка LocalStorage (чи проходили тест раніше)
        const savedResult = localStorage.getItem('lastQuizResult');
        if (savedResult) {
            document.getElementById('last-result').innerText = `Останній результат: ${savedResult}`;
        }

            // 2. Обробка форми входу
        this.authForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('student-name').value.trim();
            const group = document.getElementById('student-group').value.trim();
            
            // Валідація: якщо пусто, показуємо помилку
            if (!name) { document.getElementById('name-error').style.display = 'block'; return; }
            if (!group) { document.getElementById('group-error').style.display = 'block'; return; }

                // Зберігаємо дані і перемикаємо екран
            this.student = { name, group };
            this.updateHeader();
            this.showScreen('level-screen'); // Перехід до вибору рівня
        });
        
        // 3. Кнопка завершення тесту
        document.getElementById('submit-quiz-btn').addEventListener('click', () => this.finishQuiz());
    }


    // Оновлює хедер
    updateHeader() {
        document.getElementById('student-display').innerHTML = 
            `${this.student.name}<br><small>${this.student.group}</small>`;
    }

    showScreen(id) {
        this.screens.forEach(s => s.classList.remove('active'));
        document.getElementById(id).classList.add('active');
    }

    // Початок тесту
    startLevel(level) {
        const bank = questionBank[level];
        if (!bank) return alert('Помилка завантаження питань або мало питань');

        // Вибір 10 випадкових питань
        this.currentQuestions = bank.sort(() => Math.random() - 0.5).slice(0, 10);
        
        this.renderQuiz(); // Малюємо питання
        this.showScreen('quiz-screen');
        this.initDragAndDrop();
    }

    // Генерація HTML для всіх питань
    renderQuiz() {
        const container = document.getElementById('questions-container');
        container.innerHTML = '';
        this.currentQuestions.forEach((q, index) => {
            container.innerHTML += q.render(index);
        });
        document.getElementById('quiz-progress').innerText = `Питання: ${this.currentQuestions.length}`;
    }
       
    // --- Логіка Drag & Drop API ---
    initDragAndDrop() {
        const draggables = document.querySelectorAll('.draggable');
        const dropZones = document.querySelectorAll('.drop-area');

       // Налаштування елементів, що тягаються
        draggables.forEach(draggable => {
            draggable.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', e.target.id);
                e.target.classList.add('dragging');
            });
            draggable.addEventListener('dragend', (e) => {
                e.target.classList.remove('dragging');
            });
        });

        // Налаштування зон прийому
        dropZones.forEach(zone => {
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
                zone.style.background = '#dff9fb';
            });
            zone.addEventListener('dragleave', () => {
                zone.style.background = '#eee';
            });
            zone.addEventListener('drop', (e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData('text/plain');
                const draggable = document.getElementById(id);
                if (zone.children.length > 0) return; // Перевірка чи зона порожня
                zone.appendChild(draggable);
                zone.style.background = '#eee';
            });
        });
    }

    // --- Фінальний підрахунок балів ---
    finishQuiz() {
        this.score = 0;
        this.maxScore = 0;
        const formData = new FormData(this.quizForm);

        this.currentQuestions.forEach(q => {  // Перевіряємо кожне питання
            this.maxScore += q.points;  // Рахуємо максимум можливих балів
            let earned = 0;  // Бали за поточне питання

            if (q.type === 'radio' || q.type === 'select') {
                if (formData.get(`q_${q.id}`) === q.correctAnswer) earned = q.points;
            } 
            else if (q.type === 'checkbox') {
                const vals = formData.getAll(`q_${q.id}`);
                const correct = q.correctAnswers;
                if (vals.length === correct.length && vals.every(v => correct.includes(v))) earned = q.points;
            }
            else if (q.type === 'text') {
                const input = document.querySelector(`.question-card[data-id="${q.id}"] input, .question-card[data-id="${q.id}"] textarea`);
                if (input) {
                    const val = input.value.trim();
                    if (q.correctPattern instanceof RegExp ? q.correctPattern.test(val) : val === q.correctPattern) earned = q.points;
                }
            }
            else if (q.type === 'dragdrop') {
                const zones = document.querySelectorAll(`.question-card[data-id="${q.id}"] .dd-drop-zone`);
                let allCorrect = true;
                zones.forEach(z => {
                    const dropArea = z.querySelector('.drop-area');
                    if (dropArea.children.length === 0 || q.pairs[dropArea.children[0].id.replace('term_', '')] !== z.getAttribute('data-val')) allCorrect = false;
                });
                if (allCorrect) earned = q.points;
            }
            this.score += earned;
        });
        this.showResult();
    }

    showResult() {
        this.showScreen('result-screen');
        const percentage = this.maxScore > 0 ? Math.round((this.score / this.maxScore) * 100) : 0;
        document.getElementById('final-score').innerText = `${percentage}%`;
        
        let msg = percentage < 60 ? "Спробуйте ще раз." : (percentage < 90 ? "Добре!" : "Відмінно!");
        document.getElementById('result-message').innerText = `${this.student.name}: ${this.score}/${this.maxScore}. ${msg}`;
        
        localStorage.setItem('lastQuizResult', `${this.student.name}: ${percentage}% (${new Date().toLocaleDateString()})`);
    }
}

// Запуск
const quizApp = new QuizApp();