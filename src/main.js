import "./styles/main.scss";
import { getJoke } from "./jokeApi.js";
import {
  getJokesFromLocalStorage,
  saveJokeToLocalStorage,
} from "./jokeStore.js";

let savedJokes = getJokesFromLocalStorage();
const nextJokeBtnEl = document.querySelector(".current-joke__button--next");
const currentJokeTextEl = document.querySelector(".current-joke__text");
const saveJokeBtnEl = document.querySelector(".current-joke__button--save");
const savedJokeListEl = document.querySelector(".saved-jokes__list");

nextJokeBtnEl.addEventListener("click", loadNewJoke);

saveJokeBtnEl.addEventListener("click", saveNewJoke);

renderSavedJokes();

async function loadNewJoke() {
  const joke = await getJoke();
  saveJokeBtnEl.classList.remove("current-joke__button--hidden");
  currentJokeTextEl.textContent = joke;
}

function saveNewJoke() {
  const newJoke = currentJokeTextEl.textContent;
  if (savedJokes.includes(newJoke)) {
    alert("this joke is already saved");
  } else {
    savedJokes.push(newJoke);

    saveJokeToLocalStorage(savedJokes);
    renderSavedJokes();
  }
}

function renderSavedJokes() {
  let html = "";
  savedJokes.forEach((joke, index) => {
    // hier entsteht genau EIN kompletter gespeicherter Witz
    html += `
    <div class="saved-joke">
            <p class="saved-joke__text">
              ${joke}
            </p>
            <button
              class="saved-joke__remove"
              type="button"
              data-index="${index}"
              aria-label="Remove saved joke"
            >
              <svg
                class="saved-joke__remove-icon"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="m3 3 1.664 1.664M21 21l-1.5-1.5m-5.485-1.242L12 17.25 4.5 21V8.742m.164-4.078a2.15 2.15 0 0 1 1.743-1.342 48.507 48.507 0 0 1 11.186 0c1.1.128 1.907 1.077 1.907 2.185V19.5M4.664 4.664 19.5 19.5"
                />
              </svg>
            </button>
          </div>`;
  });

  if (!html) html = "<em>No jokes saved yet.</em>";

  savedJokeListEl.innerHTML = html;

  if (savedJokes.length > 0) {
    const deleteJokeBtns = document.querySelectorAll(".saved-joke__remove");
    deleteJokeBtns.forEach((btn) => {
      btn.addEventListener("click", deleteJoke);
    });
  }
}
function deleteJoke(event) {
  const currentIndex = Number(event.currentTarget.dataset.index);

  const newJokeList = savedJokes.filter((_, index) => {
    return index !== currentIndex;
  });

  savedJokes = newJokeList;
  saveJokeToLocalStorage(savedJokes);
  renderSavedJokes();
}
