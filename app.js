const express = require('express');
const axios = require('axios');
const app = express();

app.get('/*', async (req, res) => {
    try {
        const path = req.params[0] || '';
        // Forward the request to AWS metadata service
        const response = await axios.get(`http://169.254.169.254/${path}`, {
            timeout: 5000
        });
        res.send(response.data);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

app.listen(3000, () => console.log('Proxy running on port 3000'));