// NusaStat bootstrap: hash router. A route is #/overview, #/population,
// #/economy, #/health, #/education or #/sources; anything else opens
// the overview. Renders the section, marks the active nav link, then
// wires that section's controls.
import { VIEWS, bindControls } from "./views.js";

const NAV = ["overview", "population", "economy", "health", "education", "sources"];
const TITLES = {
  overview: "Overview",
  population: "Population",
  economy: "Economy",
  health: "Health",
  education: "Education",
  sources: "Sources",
};

function routeFromHash() {
  const name = window.location.hash.replace(/^#\/?/, "").split("/")[0];
  return NAV.includes(name) ? name : "overview";
}

function render() {
  const route = routeFromHash();
  const main = document.getElementById("view");
  main.innerHTML = VIEWS[route]();
  document.querySelectorAll("nav a").forEach((a) => {
    const on = a.getAttribute("href") === "#/" + route;
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.title = "NusaStat — " + TITLES[route] + " | Indonesia in Numbers";
  bindControls(main, render);
}

window.addEventListener("hashchange", render);
render();
