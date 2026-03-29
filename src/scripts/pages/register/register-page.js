import { register } from '../../data/api';

export default class RegisterPage {
  async render() {
    return `
      <section class="container">
        <div class="row justify-content-center">
          <h1 class="text-center">Register</h1>
          <form id="formReg" class="col-md-4">
            <div class="input-group mt-3">
              <label for="name" class="input-group-text">Name &nbsp;&nbsp;&nbsp; &nbsp;</label>
              <input id="name" type="text" required class="form-control" />
            </div>
            <div class="input-group mt-3">
              <label for="email" class="input-group-text">Email &nbsp; &nbsp; &nbsp;&nbsp;</label>
              <input id="email" type="text" required class="form-control" />
            </div>
            <div class="input-group mt-3">
              <label for="password" class="input-group-text">Password</label>
              <input id="password" type="password" required class="form-control" />
            </div>
            <div class="text-center mt-3">
              <button type="submit" class="btn btn-primary" id="reg-btn">
                Register
              </button>
            </div>
          </form>
        </div>
      </section>
    `;
  }

  async afterRender() {
    document.getElementById('formReg').addEventListener('submit', async () => {
      event.preventDefault();
      document.getElementById('reg-btn').disabled = true;
      document.getElementById('reg-btn').innerHTML = 'Processing..';
      const res = await register({
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value
      });
      alert(res.message);
      if (!res.error) {
        location.href = '';
      } else {
        document.getElementById('reg-btn').disabled = false;
        document.getElementById('reg-btn').innerHTML = 'Register';
      }
    });
  }
}
