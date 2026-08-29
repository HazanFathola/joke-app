const LOCAL_STORAGE_KEY = "saved-jokes";

export function saveJokeToLocalStorage(jokesArray) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(jokesArray));
}

export function getJokesFromLocalStorage() {
  return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)) || [];
}
