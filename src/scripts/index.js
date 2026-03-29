// CSS imports
import '../styles/styles.css';

import App from './pages/app';
import { getAccessToken, deleteToken } from './data/api';
import { registerServiceWorker } from './utils';

document.addEventListener('DOMContentLoaded', async () => {
  const app = new App({
    content: document.querySelector('#main-content'),
    drawerButton: document.querySelector('#drawer-button'),
    navigationDrawer: document.querySelector('#navigation-drawer'),
  });
  await app.renderPage();
  
  await registerServiceWorker();

  window.addEventListener('hashchange', async () => {
    await app.renderPage();
  });
  
  const user = getAccessToken();
  if (user === null) {
    document.querySelector('.noauth').style.display = 'inline';
    document.querySelectorAll('.isauth').forEach((el) => el.style.display = 'none' );
  } else {
    document.querySelector('.noauth').style.display = 'none';
    document.querySelectorAll('.isauth').forEach((el) => el.style.display = 'inline' );
  }
  document.getElementById('logout-btn').addEventListener('click', () => {
    deleteToken();
    location.href = '';
  });
});
