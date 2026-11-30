
const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('frontend'));

app.post('/api/chat', async (req, res) => {
  const userMsg = req.body.message;
  const apiKey = process.env.GEMINI_API_KEY;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: userMsg }] }] })
  });
  const data = await response.json();
  res.json(data);
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log("Server chal gaya"));
