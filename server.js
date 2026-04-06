// server.js
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const githubRoutes = require("./src/routes/github.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "GitHub Connector is running!" });
});

app.use("/", githubRoutes);

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
