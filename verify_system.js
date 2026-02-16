const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function runVerification() {
    try {
        console.log('--- Starting Verification ---');

        // 1. Register Alice
        console.log('1. Registering Alice...');
        const aliceEmail = `alice_${Date.now()}@example.com`;
        const aliceRes = await axios.post(`${API_URL}/auth/register`, {
            name: 'Alice',
            email: aliceEmail,
            password: 'password123'
        });
        const aliceToken = aliceRes.data.token;
        const aliceAccount = aliceRes.data.user.accountNumber;
        console.log(`   Alice registered. Account: ${aliceAccount}, Balance: ${aliceRes.data.user.balance}`);

        // 2. Register Bob
        console.log('2. Registering Bob...');
        const bobEmail = `bob_${Date.now()}@example.com`;
        const bobRes = await axios.post(`${API_URL}/auth/register`, {
            name: 'Bob',
            email: bobEmail,
            password: 'password123'
        });
        const bobToken = bobRes.data.token;
        console.log(`   Bob registered. Balance: ${bobRes.data.user.balance}`);

        // 3. Bob transfers 500 to Alice
        console.log('3. Bob transferring 500 to Alice...');
        const transferRes = await axios.post(`${API_URL}/transactions/transfer`, {
            accountNumber: aliceAccount,
            amount: 500,
            description: 'Test Transfer'
        }, {
            headers: { 'x-auth-token': bobToken }
        });
        console.log(`   Transfer successful. Bob's new balance: ${transferRes.data.balance}`);

        // 4. Verify Alice's Balance
        console.log("4. Verifying Alice's Balance...");
        const aliceMe = await axios.get(`${API_URL}/auth/me`, {
            headers: { 'x-auth-token': aliceToken }
        });
        console.log(`   Alice's new balance: ${aliceMe.data.balance}`);

        if (aliceMe.data.balance === 1500) {
            console.log('--- Verification SUCCESS ---');
        } else {
            console.log('--- Verification FAILED: Balance mismatch ---');
        }

    } catch (err) {
        console.error('--- Verification FAILED ---');
        console.error('Error Message:', err.message);
        if (err.response) {
            console.error('Error Status:', err.response.status);
            console.error('Error Data:', JSON.stringify(err.response.data, null, 2));
        } else if (err.request) {
            console.error('No response received:', err.request);
        } else {
            console.error('Error Config:', err.config);
        }
    }
}

runVerification();
