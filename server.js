const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());


const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "6996",
  database: "movies_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected...");
});


app.get("/movies", (req, res) => {
  db.query("SELECT * FROM movies", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});


app.post("/movies", (req, res) => {
  const { title, director, genre, release_year, rating } = req.body;
  db.query(
    "INSERT INTO movies (title, director, genre, release_year, rating) VALUES (?, ?, ?, ?, ?)",
    [title, director, genre, release_year, rating],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "Movie added successfully", id: result.insertId });
    }
  );
});


app.put("/movies/:id", (req, res) => {
  const { id } = req.params;
  const { title, director, genre, release_year, rating } = req.body;
  db.query(
    "UPDATE movies SET title=?, director=?, genre=?, release_year=?, rating=? WHERE id=?",
    [title, director, genre, release_year, rating, id],
    (err, result) => {
      if (err) throw err;
      res.json({ message: "Movie updated successfully" });
    }
  );
});


app.delete("/movies/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM movies WHERE id=?", [id], (err) => {
    if (err) throw err;
    res.json({ message: "Movie deleted successfully" });
  });
});

app.listen(8081, () => {
  console.log("Server running on port 8081");
});