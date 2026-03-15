const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000; 

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let jokes = [
  { id: 1, text: "Why don't programmers like nature? It has too many bugs." },
  { id: 2, text: "Debugging: Removing the needle from the haystack." },
  { id: 3, text: "There are only 10 kinds of people: those who understand binary and those who don’t." }
];

let nextJokeId = 4;

//Get all jokes
app.get("/api/jokes", (req, res) => {
  res.json(jokes);
});

// GET random joke
app.get("/api/jokes/random", (req, res) => {
  if (jokes.length === 0) {
    return res.status(404).json({ error: "No jokes present" });
  }

  const randomIndex = Math.floor(Math.random() * jokes.length);
  res.json(jokes[randomIndex]);
});

// POST new joke
app.post("/api/jokes", (req, res) => {
  const { text } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Joke text is required" });
  }

  const joke = {
    id: nextJokeId++,
    text: text.trim()
  };

  jokes.push(joke);
  res.status(201).json(joke);
});

app.listen(PORT, () => {
  console.log(`Jokes Running on port ${PORT}`);
});