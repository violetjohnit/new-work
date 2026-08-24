document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const submitBtn = document.getElementById('submitBtn');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple micro-interaction for loading
        submitBtn.classList.add('loading');
        submitBtn.textContent = 'Signing In...';
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Simulate an API call
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.textContent = 'Sign In';
            
            if (email && password) {
                alert(`Welcome back! Logged in as ${email}`);
                loginForm.reset();
            }
        }, 1500);
    });
});
