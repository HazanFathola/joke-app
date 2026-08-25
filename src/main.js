import "./styles/main.scss";
import { getJoke } from "./jokeApi.js";

const nextJokeBtnEl = document.querySelector(".current-joke__button--next");
const currentJokeTextEl = document.querySelector(".current-joke__text");

nextJokeBtnEl.addEventListener("click", () => {
  loadNewJoke();
});

async function loadNewJoke() {
  const joke = await getJoke();
  currentJokeTextEl.textContent = joke;
}
