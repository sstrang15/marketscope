import "./styles/main.css";
import "./styles/home.css";

import { renderHome } from "./views/home.js";
import { getChannel } from "./response.js"

const app = document.querySelector("#app");

app.innerHTML = renderHome();

document.querySelector("#channel-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const form = new FormData(event.target);
  const channel = form.get("channel");

  getChannel(channel);
});