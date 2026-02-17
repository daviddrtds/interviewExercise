const express = require("express");
const cors = require("cors");
const users = require("./sample_data.json");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get("/api/users", (req, res) => {
  const { search = "", page = 1, limit = 8 } = req.query;

  const pageNumber = Number(page);
  const limitNumber = Number(limit);

  const searchLowerCase = String(search).toLowerCase();

  const filteredUsers = users.filter((user) => {
    const name = user.name ? user.name.toLowerCase() : "";
    const email = user.email ? user.email.toLowerCase() : "";

    return name.includes(searchLowerCase) || email.includes(searchLowerCase);
  });

  const total = filteredUsers.length;

  const startIndex = (pageNumber - 1) * limitNumber;
  const paginatedUsers = filteredUsers.slice(
    startIndex,
    startIndex + limitNumber,
  );

  res.json({
    data: paginatedUsers,
    total,
    page: pageNumber,
    totalPages: Math.ceil(total / limitNumber) || 1,
  });
});

app.get("/api/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const user = users.find((u) => u.id === userId);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(user);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
