import "./styles/main.scss";
import "./jokeApi.js";
import { getJoke } from "./jokeApi.js";

const nextJokeBtnEl = document.querySelector(".current-joke__button--next");
const currentJokeTextEl = document.querySelector(".current-joke__text");

nextJokeBtnEl.addEventListener("click", () => {
  fetchJoke();
});

async function fetchJoke() {
  const joke = await getJoke();
  currentJokeTextEl.textContent = joke;
}

console.log(currentJokeTextEl);
