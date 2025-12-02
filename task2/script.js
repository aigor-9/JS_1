const consoleLog = document.querySelector('#consoleLog');

consoleLog.addEventListener('click', () => {
    alert('Метод для вывода сообщения в веб-консоль');
});

const userText = document.querySelector('#alert');

userText.addEventListener('click', () => {
    alert('Метод для вывода сообщения на странице браузера');
});

const testText = document.querySelector('#prompt');

testText.addEventListener('click', () => {
    alert('Метод для вывода поля ввода и сообщения');
});