document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');

    // Simple validation (replace with real authentication in production)
    if (username === 'user' && password === 'pass') {
        message.style.color = 'green';
        message.textContent = 'Login successful!';
    } else {
        message.style.color = '#d8000c';
        message.textContent = 'Invalid username or password.';
    }
});
