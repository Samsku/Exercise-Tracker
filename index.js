const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();

const users = [];

app.use(cors());
app.use(express.static("public"));
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/views/index.html");
});

app.post("/api/users", function (req, res) {
  const username = req.body.username;
  if (!username) res.json({error: "username is required"});
  users.push(username);
  res.json({username: username, _id: Date.now().toString()});
});

app.get("/api/users", function (req, res) {
  res.json(users);
})

app.get("/api/users/:_id/exercises", (req, res) => {
  const { _id } = req.params;
  const user = users.find(u => u._id === _id);
  if (!user) return res.status(404).json({ error: "User not found" });

  const { description, duration, date } = req.query;
  res.json({
    username: user.username,
    description,
    duration,
    date: date || new Date().toISOString().slice(0, 10),
  });
});

app.get("/api/users/:id/logs", (req, res) => {
  const { id } = req.params;
  const user = users.find(u => u._id === id);
  if (!user) return res.status(404).json({ error: "User not found" });

  const { from, to, limit } = req.query;
  res.json({
    username: user.username,
    from,
    to,
    count: limit,
  });
});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log("Your app is listening on port " + listener.address().port);
});
