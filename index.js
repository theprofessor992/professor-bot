```javascript
const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(bodyParser.json());

const VERIFY_TOKEN = "professor123";
const ACCESS_TOKEN = "EAAQNuV...Apna pura token yahan paste karo";
const PHONE_NUMBER_ID = "1443878672148863";

app.get('/', (req, res) => {
  res.send('Professor Bot is running');
});

app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];
  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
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
    const msg = value?.messages?.[0];

    if (msg && msg.text) {
      const from = msg.from;
      const text = msg.text.body.trim();
      const lower = text.toLowerCase();
      let reply = "";

      if (lower.startsWith(",play ")) {
        const q = text.slice(6).trim();
        reply = `🎵 *${q}* ke liye YouTube search:\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
      } else if (lower.startsWith(",video ")) {
        const q = text.slice(7).trim();
        reply = `🎬 *${q}* video search:\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
      } else if (lower.startsWith(",app ")) {
        const q = text.slice(5).trim();
        reply = `📱 *${q}* Play Store search:\nhttps://play.google.com/store/search?q=${encodeURIComponent(q)}`;
      } else if (lower.startsWith(",search ") || lower.startsWith(",google ") || lower.startsWith(",g ")) {
        const q = text.replace(/^\,(search|google|g)\s+/i, "").trim();
        reply = `🔍 Google search *${q}*:\nhttps://www.google.com/search?q=${encodeURIComponent(q)}`;
      } else if (lower.startsWith(",image ")) {
        const q = text.slice(7).trim();
        reply = `🖼️ Image search *${q}*:\nhttps://www.google.com/search?tbm=isch&q=${encodeURIComponent(q)}`;
      } else if (lower.startsWith(",yt ")) {
        const q = text.slice(4).trim();
        reply = `▶️ YouTube search *${q}*:\nhttps://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
      } else {
        reply = `What can I help you with today?\n\nCommands:\n,play <song> - song search\n,video <name> - video search\n,app <name> - app search\n,search <kuch bhi> - Google search\n,image <kuch bhi> - image search\n,yt <kuch bhi> - YouTube search`;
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

app.listen(10000, () => console.log("Bot running on 10000"));
```
