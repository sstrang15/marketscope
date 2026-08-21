// src/views/home.js


export function renderHome() {
  return `
    <main class="home">
      ${renderSearchForm()}
    </main>
  `;
}

function renderSearchForm() {
  return `
    <form id="channel-form">
      <div class="home-search">
        <label for="channel">Channel</label>
        <input id="channel" name="channel" type="text" placeholder="@channel">
        <button type="submit">Fetch</button>
      </div>
    </form>
  `;
}
