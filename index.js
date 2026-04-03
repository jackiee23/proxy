const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/following/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
        const response = await axios.get(
            `https://friends.roblox.com/v1/users/${userId}/following?limit=100`
        );
        res.json(response.data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => console.log('Proxy running on port', PORT));