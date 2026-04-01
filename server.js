const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

let messages = [];

// Receive SMS
app.post("/sms", (req, res) => {
  const msg = req.body.Body;
  const from = req.body.From;

  const code = msg.match(/\d{4,6}/)?.[0] || "No code";

  messages.push({
    from,
    msg,
    code,
    time: new Date()
  });

  res.sendStatus(200);
});

// View messages
app.get("/messages", (req, res) => {
  res.json(messages);
});

app.listen(3000, () => console.log("Server running"));
