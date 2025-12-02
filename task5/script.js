let userText = document.querySelector('#input');
let duplicateField = document.querySelector('#duplicateField');

userText.addEventListener('keyup', function() {
  duplicateField.textContent = userText.value
});

let btn = document.querySelector('#btn');

btn.addEventListener('click', function(event) {
        event.preventDefault();
        console.log(userText.value);
        userText.value ="";
        duplicateField.textContent =""
});