const axios = require('axios');

/**
 * MACVerify.com API - Node.js Example
 * No API key required for 5,000 requests/day
 */
async function lookupMac(macAddress) {
    try {
        const response = await axios.get('https://macverify.com/api/v1/lookup', {
            params: { mac: macAddress }
        });
        
        console.log('Vendor Data:', response.data);
        return response.data;
    } catch (error) {
        console.error('Lookup failed:', error.message);
    }
}

// Example: Apple OUI
lookupMac('00:1A:2B:3C:4D:5E');
