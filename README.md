# 🚀 MACVerify Node.js Client

![Node.js Version](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![API Status](https://img.shields.io/badge/API-Online-success)

The official Node.js integration for **[MACVerify.com](https://macverify.com)**. Identify network device manufacturers instantly with a high-performance, daily-updated OUI database.

### ✨ Features
* **Zero Config:** No API keys or registration required for the free tier.
* **Daily Updates:** Access over 77,100+ IEEE manufacturer records.
* **Asynchronous:** Built with `axios` for non-blocking I/O.

### 📦 Installation
```bash
npm install axios

const axios = require('axios');

async function getVendor(mac) {
    const res = await axios.get(`https://macverify.com/api/v1/lookup?mac=${mac}`);
    console.log(res.data);
}

getVendor('00:1A:2B:3C:4D:5E');

