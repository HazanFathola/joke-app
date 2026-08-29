import "./styles/main.scss";
import { getJoke } from "./jokeApi.js";
import {
  getJokesFromLocalStorage,
  saveJokeToLocalStorage,
} from "./localeStorage.js";

const savedJokes = getJokesFromLocalStorage();
const nextJokeBtnEl = document.querySelector(".current-joke__button--next");
const currentJokeTextEl = document.querySelector(".current-joke__text");
const saveJokeBtnEl = document.querySelector(".current-joke__button--save");

nextJokeBtnEl.addEventListener("click", () => {
  loadNewJoke();
});

saveJokeBtnEl.addEventListener("click", () => {
  saveNewJoke();
});
async function loadNewJoke() {
  const joke = await getJoke();
  currentJokeTextEl.textContent = joke;
}

function saveNewJoke() {
  const newJoke = currentJokeTextEl;
  savedJokes.push(newJoke.textContent);

  console.log(savedJokes);
  saveJokeToLocalStorage(savedJokes);
}
