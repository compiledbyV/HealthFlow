const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "healthflow",
  port: 3306
});

db.connect(err => {
  if (err) {
    console.log("Database connection failed ❌");
  } else {
    console.log("Database connected successfully ✅");
  }
});

app.post("/add-water", (req, res) => {
  const { intake_ml } = req.body;

  const query = `
    INSERT INTO hydration_log (intake_ml, log_time, log_date)
    VALUES (?, CURTIME(), CURDATE())
  `;

  db.query(query, [intake_ml], err => {
    if (err) {
      res.status(500).send("Error inserting data");
    } else {
      res.send("Water intake added successfully 💧");
    }
  });
});

app.get("/logs", (req, res) => {
  db.query("SELECT * FROM hydration_log", (err, result) => {
    if (err) {
      res.status(500).send("Error fetching data");
    } else {
      res.json(result);
    }
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000 🚀");
});
