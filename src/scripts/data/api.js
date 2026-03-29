import { BASE_URL } from '../config';

function getAccessToken() {
  return localStorage.getItem('accessToken');
}

function putAccessToken(accessToken) {
  return localStorage.setItem('accessToken', accessToken);
}

function deleteToken() {
  localStorage.removeItem('accessToken');
}

async function fetchWithToken(url, options = {}) {
  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${getAccessToken()}`,
    },
  });
}

async function login({ email, password }) {
  const response = await fetch(`${BASE_URL}login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  const responseJson = await response.json();
  console.log(responseJson);
  if (!responseJson.error) {
    putAccessToken(responseJson.loginResult.token);
  }

  return responseJson;
}

async function register({ name, email, password }) {
  const response = await fetch(`${BASE_URL}register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password }),
  });

  const responseJson = await response.json();
  console.log(responseJson);

  return responseJson;
}

async function addStory(formData) {
  const response = await fetchWithToken(`${BASE_URL}stories`, {
    method: 'POST',
    body: formData,
  });

  const responseJson = await response.json();
  console.log(responseJson);

  return responseJson;
}

async function getStories() {
  const response = await fetchWithToken(`${BASE_URL}stories`);
  const responseJson = await response.json();
  console.log(responseJson);

  return responseJson;
}

async function subscribePushNotif({ endpoint, keys: { p256dh, auth } }) {
  const response = await fetchWithToken(`${BASE_URL}notifications/subscribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      endpoint,
      keys: { p256dh, auth },
    }),
  });
  const responseJson = await response.json();
  console.log(responseJson);

  return responseJson;
}
 
async function unsubscribePushNotif({ endpoint }) {
  const response = await fetchWithToken(`${BASE_URL}notifications/subscribe`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ endpoint }),
  });
  const responseJson = await response.json();
  console.log(responseJson);

  return responseJson;
}

export {
  getAccessToken,
  putAccessToken,
  deleteToken,
  login,
  register,
  addStory,
  getStories,
  subscribePushNotif,
  unsubscribePushNotif
};