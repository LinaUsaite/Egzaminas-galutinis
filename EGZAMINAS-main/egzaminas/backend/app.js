const express = require("express");
const cors = require("cors");
require("dotenv").config();
const sql = require("./db/db");
const errorHandler = require("./middleware/errorHandler");
const studentRoutes = require("./routes/studentRoutes");
const subjectRoutes = require("./routes/subjectRoutes");

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Backend running");
});

app.get("/db-test", async (req, res) => {
  const result = await sql`SELECT NOW()`;
  res.json(result);
});

app.get("/tables", async (req, res) => {
  const tables = await sql`
    SELECT table_name
    FROM information_schema.tables
    WHERE table_schema = 'public'
  `;

  res.json(tables);
});


app.use("/api/v1/students", studentRoutes);
app.use("/api/v1", subjectRoutes);

app.use(errorHandler);

module.exports = app;
