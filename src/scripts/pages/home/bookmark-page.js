import { getAccessToken } from '../../data/api';
import { showFormattedDate } from '../../utils';
import DB from '../../data/database';

export default class BookmarkPage {
  async render() {
    const user = getAccessToken();
    if (user === null) return '';
    return `
      <section class="container">
        <h1 class="text-center">Bookmark Page</h1>
        <div id="story-list" class="row justify-content-center mt-3"></div>
      </section>
    `;
  }

  async afterRender() {
    const user = getAccessToken();
    if (user === null) return;
    // Initialize map
    const myMap = L.map('mapB', {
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
    document.getElementById('detailBookmark').addEventListener('shown.bs.modal', function() {
      myMap.invalidateSize();
    });
    let marker;
    const stories = await DB.getAllBookmarks();
    let html = '';
    if (stories.length == 0) html = '<div class="text-center">No bookmarks</div>';
    else
      stories.forEach((story) => {
        html += `
<div class="mb-2 story-item col-3" data-id="${story.id}">
  <button class="btn btn-outline-secondary float-end" title="Delete bookmark">X</button>
  <h2><i>"${story.description}"</i></h2>
  <h3>by ${story.name}</h3>
<p>created: ${showFormattedDate(story.createdAt)}</p>
<img src="${story.photoUrl}" height="200" alt="${story.description}" class="img-fluid" />
</div>
`;
      });
    document.getElementById('story-list').innerHTML = html;
    const el = document.querySelectorAll('.story-item');
    el.forEach((node) => {
      node.addEventListener('click', async (event) => {
        const story = stories.find((story) => story.id === node.getAttribute('data-id'));
        if (event.target.tagName == 'BUTTON') {
          const res = await DB.removeBookmark(story.id);
          document.querySelector(`[data-id="${story.id}"]`).remove();
          if (document.querySelectorAll('.story-item').length == 0)
            document.getElementById('story-list').innerHTML = 'No bookmarks';
          alert('bookmark is deleted');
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
          new bootstrap.Modal(document.getElementById('detailBookmark')).show();
        } else alert('Lokasi null');
      });
    });
  }
}
