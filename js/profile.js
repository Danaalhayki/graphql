document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('jwt');
    
    if (!token) {
        window.location.href = 'login.html';
    }
    
    const response = await fetch('https://learn.reboot01.com/api/graphql-engine/v1/graphql', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({
            query: `
            {
                user {
                    id
                    login
                }
            }
            `
        })
    });
    
    const result = await response.json();
    const user = result.data.user[0];

    document.getElementById('username').innerText = user.login;
    // document.getElementById('xp').innerText = user.xp;
    // document.getElementById('grades').innerText = user.grades.join(', ');
    // document.getElementById('skills').innerText = user.skills.join(', ');
    
    // drawGraphs(user);
});
