const buttons = document.querySelectorAll('.color-btn');

// 1. Define a function called changeColor
// Inside it, use 'this' to change the background to 'yellow'
// 2. Loop through buttons with forEach
// Attach changeColor as the click handler
function changeColor() {
    this.style.backgroundColor = 'yellow';
}

buttons.forEach(button => {
    button.addEventListener('click', changeColor);
});