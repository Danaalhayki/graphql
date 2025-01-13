document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('jwt');
    
    // if (!token) {
    //     window.location.href = 'login.html';
    //     return;
    // }

 
    
    // const response = await fetch('https://learn.reboot01.com/api/graphql-engine/v1/graphql', {
    //     method: 'POST',
    //     headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': 'Bearer ' + token
    //     },
    //     body: JSON.stringify({
    //         query: `
    //             {

    //     user: user_by_pk(id: 2814) {
    //         id
    //         login
    //         attrs
    //         email
    //         campus
    //         profile
    //         lastName
    //         firstName
    //         auditRatio
    //         totalUp
    //         totalDown
    //         roles { slug }
    //         labels { labelName, labelId }
    //         records {
    //             startAt
    //             endAt
    //             message
    //             createdAt
    //             type { canAccessPlatform, isPermanent, canBeAuditor, label, type }
    //         }
    //         transactions (
    //             order_by: [{ type: desc }, { amount: desc }]
    //             distinct_on: [type]
    //             where: { userId: { _eq:2814 }, type: { _like: "skill_%" } }
    //         ) {
    //             type
    //             amount
    //         }
    //     }
    // }
    //         `,
    //     })
    // });
    
    // const result = await response.json();
    // console.log(result.data)

    // Function to decode JWT and extract the 'sub' (userId) claim
function getUserIdFromToken(token) {
    const payloadBase64 = token.split('.')[1]; // Extract the payload part of the JWT
    const payloadJson = atob(payloadBase64); // Decode from Base64 to JSON
    const payload = JSON.parse(payloadJson); // Parse JSON
    return payload.sub; // Return the 'sub' field (userId)
}

// Assuming the token is available

const userId = getUserIdFromToken(token); // Extract userId from token

const response = await fetch('https://learn.reboot01.com/api/graphql-engine/v1/graphql', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`, // Pass the token in the header
    },
    body: JSON.stringify({
        query: `
            query getUser($userId: Int!) {
                user: user_by_pk(id: $userId) {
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
                    roles {
                        slug
                    }
                    labels {
                        labelName
                        labelId
                    }
                    records {
                        startAt
                        endAt
                        message
                        createdAt
                        type {
                            canAccessPlatform
                            isPermanent
                            canBeAuditor
                            label
                            type
                        }
                    }
                    transactions(
                        order_by: [{ type: desc }, { amount: desc }]
                        distinct_on: [type]
                        where: { userId: { _eq: $userId }, type: { _like: "skill_%" } }
                    ) {
                        type
                        amount
                    }
                }
            }
        `,
        variables: { userId }, // Use the extracted userId
    }),
});

// Check for response status and parse JSON
if (!response.ok) {
    throw new Error(`GraphQL query failed: ${response.statusText}`);
}

const result = await response.json();
console.log(result);

const transactions = result.data.user.transactions;


transactions.forEach((transaction, index) => {
    const trans = document.createElement('div');
    trans.innerHTML = `<strong>Transaction ${index + 1}:</strong><br>`;
    
    // Dynamically append each key-value pair
    for (const key in transaction) {
        if (transaction.hasOwnProperty(key)) {
            trans.innerHTML += `${key}: ${transaction[key]}<br>`;
        }
    }

    // Append the `trans` div to the document (e.g., a parent container)
    document.body.appendChild(trans);

    console.log(`Transaction ${index + 1}:`, transaction); // For debugging
});

   
    const firstName = result.data.user.firstName;
    console.log('First Name:', firstName);

    const lastName = result.data.user.lastName;
    console.log('First Name:', lastName);

    document.getElementById('username').innerText = firstName + " " + lastName ;
    document.getElementById('xp').innerText = "your audit ratio is "+ parseFloat(result.data.user.auditRatio.toFixed(1)) + "  and your totalup is " + result.data.user.totalUp + "  and your totaldown is " + result.data.user.totalDown;
    // document.getElementById('grades').innerText = user.grades.join(', ');
    // document.getElementById('skills').innerText = user.skills.join(', ');
    
    // drawGraphs(user);
});
