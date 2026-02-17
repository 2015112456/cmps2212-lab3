const box = document.querySelector('.box');
box.addEventListener('click', (event) => {  
    event.currentTarget.classList.add('active');
});

// The error occurs because arrow functions do not have their own 'this' binding.
// They inherit the 'this' value from the scope that they are defined which means
// that because it is defined in the global scope, it inherits the 'this' value of the 
// 'Window' object (browser window) instead of the clicked element.

// The error can be fixed using 'event.currentTarget' in place of 'this' which refers to the element
// in which the event handler was attached.