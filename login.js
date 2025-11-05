document.getElementById('login-form').addEventListener('Login', function(e) {
    e.preventDefault();
    // Simple validation for demonstration
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username && password) {
        // Redirect to home page (in a real application, you would authenticate here)
        window.location.href = 'index.html';
    }
});

document.getElementBy