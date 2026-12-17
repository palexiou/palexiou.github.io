// The full lists and links remain available without JavaScript.
const filters = document.querySelector(".filters");
const search = filters.querySelector("input");
const category = filters.querySelector("select");
const count = filters.querySelector("output");
const groups = document.querySelectorAll(".directory section");

function normalise(text) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

for (const group of groups) {
  const heading = group.querySelector("h2").textContent;
  category.add(new Option(heading, heading));
}

function filterEntries() {
  const terms = normalise(search.value.trim()).split(/\s+/);
  let total = 0;

  for (const group of groups) {
    const heading = group.querySelector("h2").textContent;
    let visible = 0;
    for (const item of group.querySelectorAll("li")) {
      const text = normalise(heading + " " + item.textContent);
      item.hidden = (category.value !== "" && category.value !== heading)
        || !terms.every(term => text.includes(term));
      if (!item.hidden) visible++;
    }
    group.hidden = visible === 0;
    total += visible;
  }

  count.value = total === 0 ? "No matches" : total + (total === 1 ? " result" : " results");
}

search.addEventListener("input", filterEntries);
category.addEventListener("change", filterEntries);
window.addEventListener("pageshow", filterEntries);
filters.hidden = false;
