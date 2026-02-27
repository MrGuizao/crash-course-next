const cors = require('cors');
const express = require('express');

const app = express();
app.use(cors());

const users = [
  { id: 1, name: "João" },
  { id: 2, name: "Maria" },
  { id: 3, name: "Carlos" },
  { id: 4, name: "foda-se" },
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id === Number(req.params.id));
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
});

app.listen(3001, () => {
  console.log("API rodando em http://localhost:3001");
});
