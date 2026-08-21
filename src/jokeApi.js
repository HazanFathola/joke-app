export async function getJoke() {
  const response = await fetch("https://witzapi.de/api/joke/");
  const jokes = await response.json();
  return jokes[0].text;
}
