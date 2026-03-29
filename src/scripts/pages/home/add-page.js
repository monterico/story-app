import { getAccessToken, addStory } from '../../data/api';

export default class AddPage {
  async render() {
    const user = getAccessToken();
    if (user === null) return '';
    return `
      <section class="container">
        <h1 class="text-center">Add New Story</h1>
        <div class="row justify-content-center">
          <form id="formAdd" class="col-md-7" enctype="multipart/form-data">
            <div class="input-group mt-3">
              <label for="description" class="input-group-text">Description</label>
              <textarea name="description" required class="form-control"></textarea>
            </div>
            <div class="input-group mt-3">
              <label for="photo" class="input-group-text">Photo &nbsp; &nbsp; &nbsp; &nbsp;</label>
              <input id="photo" name="photo" type="file" required class="form-control" accept="image/*" />
            </div>
            <div id="map2" class="mt-3"></div>
            <div class="row mt-3">
              <div class="col-md-6">
                <input id="lat" name="lat" type="number" placeholder="Latitude" readonly class="form-control" />
              </div>
              <div class="col-md-6">
                <input id="lon" name="lon" type="number" placeholder="Longitude" readonly class="form-control" />
              </div>
            </div>
            <div class="text-center mt-3">
              <button type="submit" class="btn btn-primary">
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>
    `;
  }

  async afterRender() {
    const user = getAccessToken();
    if (user === null) return;
    document.getElementById('photo').addEventListener('change', function() {
      if(this.files[0].size > 1048576) { // 1MB
        alert("File is too large");
        this.value = "";
      }
    });
    // Initialize map
    const myMap = L.map('map2', {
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
    let marker;
    myMap.addEventListener('click', (e) => {
      if (marker) myMap.removeLayer(marker);
      marker = L.marker([
        e.latlng.lat,
        e.latlng.lng
      ]);
      marker.addTo(myMap);
      document.getElementById('lat').value = e.latlng.lat;
      document.getElementById('lon').value = e.latlng.lng;
    });
    document.getElementById('formAdd').addEventListener('submit', async () => {
      event.preventDefault();
      const formData = new FormData(document.getElementById('formAdd'));
      const res = await addStory(formData);
      alert(res.message);
      if (!res.error) {
        location.href = '';
      }
    });
  }
}
