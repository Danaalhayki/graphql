document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('jwt');
    
    if (!token) {
        window.location.href = 'login.html';
        return;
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

        user: user_by_pk(id: 2814) {
            id
            login
            attrs
            email
            campus
            profile
            lastName
            firstName
            auditRatio
            totalUp
            totalDown
            roles { slug }
            labels { labelName, labelId }
            records {
                startAt
                endAt
                message
                createdAt
                type { canAccessPlatform, isPermanent, canBeAuditor, label, type }
            }
            transactions (
                order_by: [{ type: desc }, { amount: desc }]
                distinct_on: [type]
                where: { userId: { _eq:2814 }, type: { _like: "skill_%" } }
            ) {
                type
                amount
            }
        }
    }
            `,
        })
    });
    
    const result = await response.json();
    console.log(result.data)
   
    const firstName = result.data.user.firstName;
    console.log('First Name:', firstName);

    const lastName = result.data.user.lastName;
    console.log('First Name:', lastName);

    document.getElementById('username').innerText = firstName + " " + lastName ;
    // document.getElementById('xp').innerText = user.xp;
    // document.getElementById('grades').innerText = user.grades.join(', ');
    // document.getElementById('skills').innerText = user.skills.join(', ');
    
    // drawGraphs(user);
});
