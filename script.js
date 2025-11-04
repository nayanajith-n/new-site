// Get the button and the message paragraph elements by their IDs
const button = document.getElementById('myButton');
const message = document.getElementById('message');

// Add an event listener to the button
button.addEventListener('click', function() {
    // When the button is clicked, change the text of the message paragraph
    message.textContent = 'Button clicked successfully! You just used JavaScript.';
    
    // Optional: Change the button style briefly
    button.style.backgroundColor = '#ffc107';
    setTimeout(() => {
        button.style.backgroundColor = '#28a745';
    }, 500);
});

console.log("Script loaded and ready!");
