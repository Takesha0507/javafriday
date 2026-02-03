// === ПРОСТЫЕ ЗАДАНИЯ ===

// 1. Простая функция
function greet(name) {
    // Использованы обратные кавычки `` для вставки переменной
    return `Привет, ${name}!`;
}
console.log("Задание 1:", greet("Алексей"));

// 2. Функция с аргументами
function sum(a, b) {
    return a + b;
}
console.log("Задание 2 (Сумма 5+10):", sum(5, 10));

// 3. Функция без return
function showMessage() {
    console.log("Задание 3: Функция showMessage сработала");
}
window.onload = showMessage;

// 4. Событие клика
document.getElementById('btn1').onclick = function() {
    alert("Кнопка нажата!");
};

// 5. Событие hover
const hoverDiv = document.getElementById('hoverDiv');
hoverDiv.onmouseover = function() { this.style.color = 'red'; };
hoverDiv.onmouseout = function() { this.style.color = 'black'; };


// === СРЕДНИЕ ЗАДАНИЯ ===

// 6. Счётчик кликов
let count = 0;
document.getElementById('countBtn').onclick = function() {
    count++;
    document.getElementById('counter').innerText = count;
};

// 7. Событие input
document.getElementById('mirrorInput').oninput = function() {
    document.getElementById('mirrorText').innerText = this.value;
};

// 8. Параметры в событии
function showAlert(msg) {
    alert(msg);
}
document.getElementById('alertParamBtn').onclick = () => showAlert("Сообщение из параметра!");

// 9. Смена класса
document.getElementById('colorBox').onclick = function() {
    this.classList.toggle('red');
    this.classList.toggle('blue');
};

// 10. Сумма из полей
document.getElementById('sumBtn').onclick = function() {
    const n1 = Number(document.getElementById('num1').value);
    const n2 = Number(document.getElementById('num2').value);
    document.getElementById('sumResult').innerText = "Результат: " + (n1 + n2);
};


// === СЛОЖНЫЕ ЗАДАНИЯ ===

// 11. Создание элементов
function createBox(color) {
    const box = document.createElement('div');
    box.className = 'dynamic-box';
    box.style.backgroundColor = color;
    document.getElementById('boxContainer').appendChild(box);
}

// 12. Делегирование событий
document.getElementById('delegateList').onclick = function(event) {
    if (event.target.tagName === 'LI') {
        alert("Вы нажали на: " + event.target.innerText);
    }
};

// 13. Таймер
let timerId;
let seconds = 0;
document.getElementById('startTimer').onclick = function() {
    if (!timerId) { 
        timerId = setInterval(() => {
            seconds++;
            document.getElementById('timerDisplay').innerText = seconds;
        }, 1000);
    }
};
document.getElementById('stopTimer').onclick = function() {
    clearInterval(timerId);
    timerId = null;
};

// 14. Валидация Email
document.getElementById('valBtn').onclick = function() {
    const email = document.getElementById('emailInput').value;
    if (email.includes('@')) {
        alert("Email принят");
    } else {
        alert("Ошибка: отсутствует символ @");
    }
};

// 15. Игра: Угадай число
const secretNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;

document.getElementById('guessBtn').onclick = function() {
    const userGuess = Number(document.getElementById('guessInput').value);
    const msgArea = document.getElementById('gameMessage');
    attempts++;

    if (userGuess === secretNumber) {
        // Здесь также исправлено на обратные кавычки ``
        msgArea.innerText = `Угадал! Число ${secretNumber}. Попыток: ${attempts}`;
        msgArea.style.color = "green";
    } else if (userGuess < secretNumber) {
        msgArea.innerText = "Больше!";
        msgArea.style.color = "red";
    } else {
        msgArea.innerText = "Меньше!";
        msgArea.style.color = "red";
    }
};