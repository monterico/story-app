export default class AboutPage {
  async render() {
    return `
      <section class="container text-center">
        <h1>About Author</h1>
        <p>Monterico Adrian is an oldschool coder who codes since 2009 and still uses Notepad++ :)) :))
      </section>
    `;
  }

  async afterRender() {
    // Do your job here
  }
}
