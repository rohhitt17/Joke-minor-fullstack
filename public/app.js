document.addEventListener("DOMContentLoaded", () => {

  const BASE_URL = "http://localhost:3000";

  const randomJokeBtn = document.getElementById("random-joke-btn");
  const loadAllJokesBtn = document.getElementById("load-all-jokes-btn");
  const jokeDisplay = document.getElementById("joke-display"); 
  const jokesList = document.getElementById("jokes-list");
  const newJokeText = document.getElementById("new-joke-text");
  const addJokeBtn = document.querySelector(".add-joke-btn");
  const addJokeMessage = document.getElementById("add-joke-message");

  async function fetchRandomJokes() {
    const res = await fetch(`${BASE_URL}/api/jokes/random`);
    const joke = await res.json();
    jokeDisplay.textContent = joke.text;
  }

  async function fetchAllJokes() {
    const res = await fetch(`${BASE_URL}/api/jokes`);
    const jokes = await res.json();

    jokesList.innerHTML = "";
    jokes.forEach(joke => {
      const div = document.createElement("div");
      div.textContent = joke.text;
      jokesList.appendChild(div);
    });
  }

  async function addNewJoke() {
    const text = newJokeText.value.trim();
    if (!text) return;

    const res = await fetch(`${BASE_URL}/api/jokes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    if (!res.ok) {
      addJokeMessage.textContent = "Failed to add joke ❌";
      return;
    }

    addJokeMessage.textContent = "Joke added successfully ✅";
    newJokeText.value = "";
    fetchAllJokes();
  }
  randomJokeBtn.addEventListener("click", fetchRandomJokes);
  loadAllJokesBtn.addEventListener("click", fetchAllJokes);
  addJokeBtn.addEventListener("click", addNewJoke);

  fetchAllJokes();
});