const API_ENDPOINT = "https://witzapi.de/api/joke/";

export async function getJoke() {
  const response = await fetch(API_ENDPOINT);
  const jokes = await response.json();
  return jokes[0].text;
}
