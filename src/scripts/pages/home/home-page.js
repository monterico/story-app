import { getAccessToken, login, getStories } from '../../data/api';
import { showFormattedDate } from '../../utils';
import DB from '../../data/database';

export default class HomePage {
  async render() {
    const user = getAccessToken();
    if (user === null) {
      return `
        <section class="container">
          <div class="row justify-content-center">
            <h1 class="text-center">Login</h1>
            <form class="col-md-4" id="formLogin">
              <div class="input-group mt-3">
                <label for="email" class="input-group-text">Email &nbsp; &nbsp; &nbsp;&nbsp;</label>
                <input id="email" type="email" required class="form-control" />
              </div>
              <div class="input-group mt-3">
                <label for="password" class="input-group-text">Password</label>
                <input id="password" type="password" required class="form-control" />
              </div>
              <div class="text-center mt-3">
                <button type="submit" class="btn btn-primary" id="login-btn">
                  Login
                </button>
              </div>
            </form>
          </div>
        </section>
      `;
    } else {
      return `
        <section class="container">
          <h1 class="text-center">Home Page</h1>
          <div class="text-center"><a href="#/add" class="btn btn-secondary">Add Story</a></div>
          <div id="story-list" class="row justify-content-center mt-3"></div>
        </section>
      `;
    }
  }

  async afterRender() {
    const user = getAccessToken();
    if (user === null) {
      document.getElementById('formLogin').addEventListener('submit', async () => {
        event.preventDefault();
        document.getElementById('login-btn').disabled = true;
        document.getElementById('login-btn').innerHTML = 'Authenticating..';
        const res = await login({
          email: document.getElementById('email').value,
          password: document.getElementById('password').value
        });
        if (!res.error) {
          alert('Welcome, ' + res.loginResult.name);
          location.reload();
        } else {
          document.getElementById('login-btn').disabled = false;
          document.getElementById('login-btn').innerHTML = 'Login';
          alert(res.message);
        }
      });
    } else {
      // Initialize map
      const myMap = L.map('map', {
        zoom: 5,
        center: [-2.548926, 118.0148634],
      });
      // Set base map
      const rasterTileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
      const baseTile = L.tileLayer(rasterTileUrl, {
        attribution:
          '&copy; <a href="http://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>',
      });
      baseTile.addTo(myMap);
      document.getElementById('detailStory').addEventListener('shown.bs.modal', function() {
        myMap.invalidateSize();
      });
      let marker;
      const data = await getStories();
      if (!data.res) {
        const stories = data.listStory;
        let html = '';
        if (stories.length == 0) html = '<div class="text-center">No stories</div>';
        else {
          let bookmarks = await DB.getAllBookmarks();
          bookmarks = bookmarks.map(bm => bm.id);
          stories.forEach((story) => {
            html += `
<div class="mb-2 story-item col-3" data-id="${story.id}">` +
  (bookmarks.includes(story.id) ? '' :
  `<button class="btn btn-outline-secondary float-end" title="Bookmark">&prod;</button>`) +
  `<h2><i>"${story.description}"</i></h2>
  <h3>by ${story.name}</h3>
  <p>created: ${showFormattedDate(story.createdAt)}</p>
  <img src="${story.photoUrl}" height="200" alt="${story.description}" class="img-fluid" />
</div>
`;
          });
        }
        document.getElementById('story-list').innerHTML = html;
        const el = document.querySelectorAll('.story-item');
        el.forEach((node) => {
          node.addEventListener('click', async (event) => {
            const story = stories.find((story) => story.id === node.getAttribute('data-id'));
            if (event.target.tagName == 'BUTTON') {
              const res = await DB.addBookmark(story);
              if (res) {
                document.querySelector(`[data-id="${story.id}"] button`).remove();
                alert('story is bookmarked');
              } else alert('Problem in adding bookmark');
              return;
            }
            if (story.lat != null && story.lon != null) {
              if (marker) myMap.removeLayer(marker);
              marker = L.marker([
                parseFloat(story.lat),
                parseFloat(story.lon),
              ]);
              marker.addTo(myMap);
              marker.bindPopup(story.description);
              new bootstrap.Modal(document.getElementById('detailStory')).show();
            } else alert('Lokasi null');
          });
        });
      }
    }
  }
}
