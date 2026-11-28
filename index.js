const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const app = express();
app.use(bodyParser.json());
const VERIFY_TOKEN = "professor123";
const ACCESS_TOKEN = "EAAQNuV...";
const PHONE_NUMBER_ID = "1443878672148863";
app.get('/webhook', (req, res) => {
  let mode = req.query["hub.mode"];
  let token = req.query["hub.verify_token"];
  let challenge = req.query["hub.challenge"];
  if (mode && token && mode === "subscribe" && token === VERIFY_TOKEN) {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});
app.post('/webhook', (req, res) => {
  console.log(JSON.stringify(req.body, null, 2));
  res.sendStatus(200);
});
app.get('/', (req, res) => {
  res.send('Professor Bot is running');
});
app.listen(10000, () => console.log('Server running'));
