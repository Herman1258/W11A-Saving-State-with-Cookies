// Shared cookie helpers: complex data is stored as JSON in the cookie.
function setCookie(name, value, days = 7) {
  const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
  // Turn the data into JSON, then store the JSON in the cookie
  document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))}; expires=${expires}; path=/`;
}

function getCookie(name) {
  const pair = document.cookie.split('; ').find((c) => c.startsWith(name + '='));
  if (!pair) return null;
  // Get the JSON string from the cookie, then parse it into a variable
  try {
    return JSON.parse(decodeURIComponent(pair.substring(name.length + 1)));
  } catch (e) {
    return null;
  }
}
