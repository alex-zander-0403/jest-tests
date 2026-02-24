import express from "express";

const app = express();
const port = 3000;

const users = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Carl" },
];

app.get("/", (req, res) => {
  res.send(users);
});

app.listen(port, () => {
  console.log(`Сервер запущен - порт: ${port}`);
});
