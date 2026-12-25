const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const root = document.documentElement;
const icons = {
  "using-wayline": "M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  menu: "M3 5h18M3 12h18M3 19h18",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  moon: "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
  arrow: "M3 12h18m-7-7 7 7-7 7",
  check: "m4 12 5 5L20 6",
  eye: "M2 12Q12-4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  code: "m7 6-6 6 6 6m10-12 6 6-6 6m-3-15-4 18",
  filter: "M3 8h4m4 0h10M3 16h10m4 0h4M7 6h4v4H7zM13 14h4v4h-4z",
  overview: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  playground: "m12 2 10 6-10 6L2 8zM2 12l10 6 10-6M2 16l10 6 10-6",
  colors: "M12 2Q4 11 4 14a8 8 0 0 0 16 0q0-3-8-12Z",
  type: "M4 8V4h16v4M12 4v16m-4 0h8",
  space: "M4 4v16M20 4v16M7 12h10m-7-3-3 3 3 3m4-6 3 3-3 3",
  actions: "M4 3l16 8-7 2-2 7Z",
  fields: "M2 5h20v14H2zM7 9v6",
  navigation: "M3 4h18v16H3zM9 4v16",
  feedback: "M3 3h18v14H9l-6 5zM12 7v4m0 2v.2",
  products: "M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5m-10 5v10",
};
const groups = {
  "Start here": ["Overview", "Use Wayline", "Playground"],
  Foundations: ["Colors", "Typography", "Spacing & shape"],
  Components: [
    "Buttons & links",
    "Form controls",
    "Navigation",
    "Status & feedback",
  ],
  Patterns: ["Product themes"],
};
let n = 0;
for (const [title, labels] of Object.entries(groups)) {
  $("#nav").innerHTML +=
    `<small>${title.toUpperCase()}</small>` +
    labels
      .map((label) => {
        const id = all("main section")[n++].id;
        return `<a href="#${id}"><i data-icon="${id}"></i>${label}</a>`;
      })
      .join("");
}
all("i").forEach(
  (i) =>
    (i.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[i.dataset.icon]}"/></svg>`),
);
// Survey contours and a highlighted route, drawn locally.
let terrain = "";
for (let j = -16; j < 52; j++) {
  let path = "";
  for (let x = 0; x <= 630; x += 5) {
    const y =
      145 +
      j * 7 +
      44 * Math.sin(x / 76 + j * 0.07) +
      24 * Math.sin(x / 45 - j * 0.06) -
      78 * Math.exp(-((x - 460) ** 2) / 8400) +
      0.14 * (400 - x);
    path += (x ? "L" : "M") + x + " " + y.toFixed(1);
  }
  terrain += `<path d="${path}" stroke="#69d9b1" stroke-opacity="${j % 5 ? 0.34 : 0.65}" fill="none"/>`;
}
$("#terrain").innerHTML =
  terrain +
  `<path d="M64 330Q152 280 208 219T352 176C461 185 393 66 495 71Q555 79 630 -18" fill="none" stroke="#91ffd4" stroke-width="3"/>` +
  [
    [208, 219],
    [352, 176],
    [495, 71],
  ]
    .map(
      ([x, y]) =>
        `<g transform="translate(${x} ${y})"><circle r="17" fill="#8fffd4" opacity=".22"/><circle r="7" stroke="#092329" stroke-width="3" fill="#9fffd9"/></g>`,
    )
    .join("");
function drawer(open) {
  $("#sidebar").classList.toggle("show", open);
  $("#menu").setAttribute("aria-expanded", open);
  if (open) $(".logo").focus();
}
$("#menu").onclick = () => drawer(!$("#sidebar").classList.contains("show"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) drawer(false);
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("aside,#menu")) drawer(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if ($("aside.show")) {
    drawer(false);
    $("#menu").focus();
  }
  if (e.target.closest("details[open]")) {
    const disclosure = e.target.closest("details");
    disclosure.open = false;
    disclosure.querySelector("summary").focus();
  }
});
function track() {
  const index = all("main section").findLastIndex(
    (s) => s.getBoundingClientRect().top <= 125,
  );
  all("#nav a").forEach((a, i) => {
    if (i === Math.max(0, index)) {
      a.setAttribute("aria-current", "location");
      $("#where").textContent = a.textContent;
    } else a.removeAttribute("aria-current");
  });
}
onscroll = track;
const products = {
  portfolio: [
    "Portfolio",
    "Project",
    "Projects",
    "Engineering Lab",
    "Relay Engineering",
    "Gridiron",
    "Atlas",
    "Feature case studies and keep the lab easy to find.",
  ],
  relay: [
    "Relay Engineering",
    "Issue",
    "Delivery queue",
    "Review evidence",
    "Route checks",
    "Release notes",
    "API contract",
    "Keep issue IDs, filters and verification status visible.",
  ],
  gridiron: [
    "Gridiron",
    "Board",
    "Competition boards",
    "Championship",
    "Sunday pool",
    "Final round",
    "Practice",
    "Signed out, explain invitation access. Signed in, prioritize the board and picks.",
  ],
  optimizer: [
    "PoE Upgrade Optimizer",
    "Candidate",
    "Upgrade ranking",
    "1 · Ring",
    "2 · Helmet",
    "3 · Gloves",
    "4 · Boots",
    "Keep build goals beside ranked upgrades and explain invalid imports.",
  ],
  atlas: [
    "Trail of Tears Atlas",
    "Route",
    "Route cards",
    "Northern Route",
    "Water Route",
    "Bell Route",
    "Benge Route",
    "Keep editorial text, source notes and map controls legible. Status refers to editorial work.",
  ],
};
const states = ["In progress", "Ready", "Draft", "Ready"];
const form = $("#sample form");
function showRows() {
  const items = products[root.dataset.product].slice(3, 7);
  items[0] = $("#name").defaultValue;
  $("tbody").replaceChildren();
  items.forEach((item, i) => {
    const status = states[i];
    if ($("#choice").value !== "All" && $("#choice").value !== status) return;
    const row = $("tbody").insertRow();
    row.insertCell().textContent = item;
    row.insertCell().innerHTML = `<span class="badge ${status === "Ready" ? "good" : status === "Draft" ? "" : "warn"}">${status}</span>`;
  });
  $("#none").hidden = !!$("tbody").rows.length;
  $("#html").textContent = $("#sample").outerHTML.replace(
    'id="sample" hidden=""',
    'id="sample"',
  );
}
function applyProduct(key) {
  root.dataset.product = $("#product").value = key;
  const [, unit, list, name] = products[key];
  $("#formTitle").textContent = unit + " settings";
  $("#column").textContent = unit;
  $("#queue").textContent = list;
  $("#field").textContent = unit + " name";
  $("#name").defaultValue = name;
  states[0] = "In progress";
  all("#status option").forEach((o, i) => (o.defaultSelected = i === 0));
  $("#choice").selectedIndex = 0;
  form.reset();
  $("#dest").replaceChildren();
  for (const k of ["relay", "gridiron", "atlas"].filter((k) => k !== key)) {
    const a = document.createElement("a");
    a.href = "#playground";
    a.textContent = products[k][0];
    a.onclick = () => {
      view(false);
      applyProduct(k);
      $("details").open = false;
    };
    $("#dest").append(a);
  }
  showRows();
  palette();
}
for (const [k, [name, , , , , , , description]] of Object.entries(products)) {
  const card = document.createElement("article");
  card.dataset.mode = root.dataset.mode;
  card.dataset.product = k;
  card.innerHTML = `<h3>${name}</h3><p>${description}</p><button class="primary">Try ${name}</button>`;
  if (k === "gridiron") {
    const session = document.createElement("details");
    session.innerHTML =
      "<summary>Compare access states</summary><p><strong>Signed out</strong> · Invitation required. Sign in to see your boards.</p><p><strong>Signed in</strong> · My boards · Championship · View picks</p>";
    card.append(session);
  }
  $("#themes").append(card);
  card.querySelector("button").onclick = () => {
    view(false);
    applyProduct(k);
    location.hash = "playground";
    $("#name").focus({ preventScroll: true });
  };
}
$("#product").onchange = (e) => applyProduct(e.target.value);
$("#navigation a").onclick = () => applyProduct("portfolio");
$("#choice").onchange = showRows;
form.onsubmit = (e) => {
  e.preventDefault();
  $("#name").defaultValue = $("#name").value.trim();
  states[0] = $("#status").value;
  all("#status option").forEach(
    (o) => (o.defaultSelected = o.value === states[0]),
  );
  form.reset();
  $("#choice").selectedIndex = 0;
  showRows();
  toast("Sample updated");
};
function view(code) {
  $("#sample").hidden = code;
  $("#html").hidden = !code;
  $("#source").setAttribute("aria-pressed", code);
  $("#preview").setAttribute("aria-pressed", !code);
}
$("#source").onclick = () => view(true);
$("#preview").onclick = () => view(false);
function palette() {
  $("#palette").replaceChildren();
  for (const name of "accent paper canvas text muted control border focus success warning danger info".split(
    " ",
  )) {
    const token = "--wl-" + name;
    const button = document.createElement("button");
    button.innerHTML = `<b style="background:var(${token})"></b>${name}<small>${getComputedStyle(root).getPropertyValue(token).trim()}</small>`;
    button.onclick = async () => {
      const css = "var(" + token + ")";
      try {
        await navigator.clipboard.writeText(css);
        toast("Copied " + css);
      } catch {
        window.prompt("Copy this token", css);
      }
    };
    $("#palette").append(button);
  }
}
all("[data-mode-btn]").forEach(
  (btn) =>
    (btn.onclick = () => {
      root.dataset.mode = btn.dataset.modeBtn;
      all("#themes article").forEach(
        (card) => (card.dataset.mode = root.dataset.mode),
      );
      all("[data-mode-btn]").forEach((b) =>
        b.setAttribute("aria-pressed", b === btn),
      );
      palette();
    }),
);
for (const size of ["display", "title", "body", "label", "small"]) {
  $("#scale").innerHTML +=
    `<div style="font-size:var(--wl-${size})">Wayline <code style="font-size:.85rem">--wl-${size}</code></div>`;
}
for (let i = 1; i <= 7; i++)
  $("#bars").innerHTML +=
    `<div><code>--wl-${i}</code><b style="width:var(--wl-${i})"></b></div>`;
$("#open").onclick = () => $("dialog").showModal();
let timer;
function toast(text) {
  clearTimeout(timer);
  $("#toast").textContent = text;
  timer = setTimeout(() => ($("#toast").textContent = ""), 3200);
}
$("#notify").onclick = () => toast("Sample changes saved");
$("#demo").oninput = (e) => {
  const invalid = !e.target.value.trim();
  e.target.setAttribute("aria-invalid", invalid);
  $("#help").textContent = invalid ? "Enter a label." : "Label accepted.";
};
const listState = $("#state");
const message = $("#message");
const retry = $("#retry");
listState.onchange = () => {
  message.innerHTML = [
    '<progress aria-label="Loading"></progress> Loading items…',
    "No items yet. Create an item to begin.",
    "Could not load items.",
  ][listState.selectedIndex];
  retry.hidden = listState.value !== "Error";
};
retry.onclick = () => {
  $("#feedback-title").focus();
  message.textContent = "Sample loaded.";
  retry.hidden = true;
};
listState.onchange();
applyProduct("portfolio");
track();
