const UserTextField = document.querySelector('#userTextField');
UserTextField.addEventListener('click', function() {
    event.preventDefault();
    textField = prompt('Введите текст');
    this.textContent = textField    
});