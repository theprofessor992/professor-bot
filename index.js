
```javascript
const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(bodyParser.json());

const VERIFY_TOKEN = "professor123";
const ACCESS_TOKEN = "EAAQNuV...";
const PHONE_NUMBER_ID = "1443878672148863";

app.get('/', (req, res) => {
  res.send('Professor Bot is running');
});

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('WEBHOOK_VERIFIED');
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

app.post('/webhook', async (req, res) => {
  try {
    const entry = req.body.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const messages = value?.messages;

    if (messages && messages[0]) {
      const msg = messages[0];
      const from = msg.from;
      const text = msg.text?.body || "";
      const lower = text.toLowerCase().trim();
      let reply = "";

      if (lower.startsWith(",play ")) {
        const query = text.slice(6).trim();
        reply = `🔍 YouTube search for "${query}": https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
      } else if (lower.startsWith(",video ")) {
        const query = text.slice(7).trim();
        reply = `🎥 YouTube search for "${query}": https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
      } else if (lower.startsWith(",app ")) {
        const query = text.slice(5).trim();
        reply = `📱 Play Store search for "${query}": https://play.google.com/store/search?q=${encodeURIComponent(query)}&c=apps`;
      } else {
        reply = `What can I help you with today?\n\nCommands:\n,play <song name>\n,video <video name>\n,app <app name>`;
      }

      await axios.post(`https://graph.facebook.com/v18.0/${PHONE_NUMBER_ID}/messages`, {
        messaging_product: "whatsapp",
        to: from,
        text: { body: reply }
      }, {
        headers: { Authorization: `Bearer ${ACCESS_TOKEN}` }
      });
    }
    res.sendStatus(200);
  } catch (e) {
    console.log(e.response?.data || e.message);
    res.sendStatus(200);
  }
});

app.listen(10000, () => console.log('Bot running on port 10000'));
```
