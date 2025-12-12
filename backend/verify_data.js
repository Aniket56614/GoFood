
import http from 'http';

function fetchRestaurants() {
    return new Promise((resolve, reject) => {
        http.get('http://localhost:5000/api/restaurants', (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    resolve(JSON.parse(data));
                } catch (e) {
                    reject(e);
                }
            });
        }).on('error', reject);
    });
}

async function verify() {
    try {
        console.log('Fetching data from http://localhost:5000/api/restaurants ...');
        const data = await fetchRestaurants();
        console.log('\n--- Data from Backend API ---');
        console.log(`Found ${data.length} restaurants:`);
        data.forEach(r => {
            console.log(`- ${r.name} (${r.cuisine})`);
        });
        console.log('-----------------------------\n');
    } catch (e) {
        console.error('Failed to fetch:', e.message);
    }
}

verify();
