document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const usernameOrEmail = document.getElementById('usernameOrEmail').value;
        const password = document.getElementById('password').value;
        
        const response = await fetch('https://learn.reboot01.com/api/auth/signin', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Basic ' + btoa(usernameOrEmail + ':' + password)
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('jwt', data.token);
            window.location.href = 'index.html';
        } else {
            alert('Invalid credentials');
        }
    });
});

function logout() {
    localStorage.removeItem('jwt');
    window.location.href = 'login.html';
}
