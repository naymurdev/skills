const $ = (selector) => document.querySelector(selector);
const interactive = Boolean($(".detail"));
const mod = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl";
const paths = {
  copied: "M1 12l5 5 10-11 M9 13l4 4L23 6",
  git: "M9 19c-5 1.5-5-2.5-7-3m13 6v-4a3.4 3.4 0 0 0-1-2.6c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 5 5 5 0 0 0 19.1 1.6S18 1.2 15.5 3a13 13 0 0 0-7 0C6 1.2 4.9 1.6 4.9 1.6A5 5 0 0 0 4.7 5a5.4 5.4 0 0 0-1.5 3.4c0 5.4 3.5 6.6 6.8 7A3.4 3.4 0 0 0 9 18v4",
  left: "m15 5-7 7 7 7",
  arrow: "M4 12h16m-7-7 7 7-7 7",
  copy: "M9 9h11v12H9zM15 6V3H4v12h2",
  reset: "M3 4v6h6M4 9a8.5 8.5 0 1 1 0 7",
  search: "M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
  plus: "M12 4v16M4 12h16",
};
function icon(name) {
  return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
let timer;
function notify(message) {
  clearTimeout(timer);
  $(".notice").textContent = message;
  timer = setTimeout(() => ($(".notice").textContent = ""), 2100);
}
async function copy(value, button) {
  try {
    await navigator.clipboard.writeText(value);
    if (button) {
      clearTimeout(button.restoreTimer);
      button.innerHTML = icon("copied");
      button.classList.add("copied");
      button.restoreTimer = setTimeout(() => {
        button.innerHTML = icon("copy");
        button.classList.remove("copied");
      }, 2000);
    }
    notify("Copied to clipboard");
  } catch {
    window.prompt("Copy this text", value);
  }
}
$("#copy").onclick = () => copy($(".install code").textContent, $("#copy"));

const states = ["Todo", "In progress", "Done"];
const seed = [
  ["Polish keyboard focus", 1, "NR", "#aab3fa"],
  ["Update navigation icons", 0, "AM", "#eac6a4"],
  ["Refine empty states", 2, "JS", "#a8d7c5"],
  ["Audit color contrast", 2, "NR", "#aab3fa"],
];
let issues;
const board = $(".board");
const statusIcon = (i) =>
  '<i class="status s' +
  i +
  '" aria-hidden="true">' +
  (i === 2 ? "✓" : "") +
  "</i>";
const statusItems = states.map((name, i) => statusIcon(i) + name);
const caret =
  '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
// One shared top-layer menu also works inside the issue dialog.
const menu = document.createElement("div");
menu.popover = "manual";
menu.className = "pickerMenu";
menu.setAttribute("role", "menu");
let trigger, anchorTop;
document.addEventListener("pointerdown", (e) => {
  if (!menu.contains(e.target) && !trigger?.contains(e.target)) closeMenu();
});
function closeMenu() {
  if (menu.matches(":popover-open")) menu.hidePopover();
}
menu.addEventListener("beforetoggle", (event) => {
  if (event.newState === "closed")
    trigger?.setAttribute("aria-expanded", "false");
});
window.addEventListener("resize", closeMenu);
document.addEventListener(
  "scroll",
  (event) => {
    if (
      menu.matches(":popover-open") &&
      !menu.contains(event.target) &&
      trigger.getBoundingClientRect().top !== anchorTop
    )
      closeMenu();
  },
  true,
);
function picker(button, items, index, label, change) {
  button.value = index;
  button.type = "button";
  button.classList.add("picker");
  button.setAttribute("aria-label", label);
  button.setAttribute("aria-haspopup", "menu");
  button.setAttribute("aria-expanded", "false");
  function paint() {
    button.innerHTML = items[button.value] + caret;
    button.setAttribute("aria-label", label + ", " + button.textContent.trim());
  }
  paint();
  button.onclick = () => {
    if (trigger === button && menu.matches(":popover-open")) return closeMenu();
    closeMenu();
    trigger = button;
    (button.closest("dialog") || document.body).append(menu);
    menu.setAttribute("aria-label", label);
    menu.replaceChildren();
    items.forEach((item, i) => {
      const option = document.createElement("button");
      option.type = "button";
      option.setAttribute("role", "menuitemradio");
      option.setAttribute("aria-checked", Number(button.value) === i);
      option.tabIndex = -1;
      option.innerHTML = item;
      option.onclick = () => {
        button.value = i;
        paint();
        closeMenu();
        button.focus({ preventScroll: true });
        change?.(i);
      };
      menu.append(option);
    });
    button.setAttribute("aria-expanded", "true");
    menu.showPopover();
    const r = button.getBoundingClientRect();
    anchorTop = r.top;
    const h = menu.offsetHeight;
    menu.style.left =
      Math.max(
        8,
        Math.min(innerWidth - menu.offsetWidth - 8, r.right - menu.offsetWidth),
      ) + "px";
    menu.style.top =
      (r.bottom + h + 8 < innerHeight
        ? r.bottom + 5
        : Math.max(6, r.top - h - 5)) + "px";
    menu.children[button.value].focus({ preventScroll: true });
  };
  button.onkeydown = (e) => {
    if (["ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      button.click();
    }
  };
}
menu.onkeydown = (e) => {
  e.stopPropagation();
  const list = [...menu.children],
    i = list.indexOf(document.activeElement);
  const next = {
    ArrowDown: (i + 1) % list.length,
    ArrowUp: (i + list.length - 1) % list.length,
    Home: 0,
    End: list.length - 1,
  }[e.key];
  if (next !== undefined) {
    e.preventDefault();
    list[next].focus();
  }
  if (e.key === "Escape" || e.key === "Tab") {
    if (e.key === "Escape") e.preventDefault();
    closeMenu();
    trigger.focus({ preventScroll: true });
  }
};
const graph = `<svg class="graph" viewBox="0 0 360 100" aria-label="Cycle progress over time" role="img">
  <path d="M0 12H360M0 49H360M0 86H360" stroke="#27292f" stroke-dasharray="3 4"/>
  <path d="M0 86L360 9" stroke="#64666e" stroke-dasharray="5 5"/>
  <path id="trend" d="M0 86L22 82L41 82L58 74L71 74L90 60L117 60L132 53L150 53L168 45L190 45L205 37L220 37L241 26L263 26L280 18" fill="none" stroke="#929fff" stroke-width="2.4"/>
  <path id="flat" d="M0 86H280" stroke="#929fff" stroke-width="2"/>
  <circle cx="280" cy="18" r="4" fill="#a5afff"/>
</svg>`;
board.innerHTML = `
  <div class="tools"><b>Design</b><span>/</span><span>Cycle 04</span>
    <button class="push searchBtn" aria-label="Search issues" aria-keyshortcuts="/">${icon("search")}<kbd>/</kbd></button>
    <button class="primary" id="new" aria-keyshortcuts="C">${icon("plus")} New issue <kbd>C</kbd></button>
  </div>
  <div class="stats"><div><b>Cycle progress</b><strong id="percent"></strong><small id="count"></small></div>${graph}</div>
  <div class="row group"><span>Issues</span><span class="muted" id="total"></span><span id="ring" role="img"></span>
    <button class="push" id="filter"></button>
  </div>
  <div id="search" hidden><div class="row"><input id="query" type="search" placeholder="Search issues…" aria-label="Search by title or ID"><button id="closeSearch" aria-label="Close search"><kbd>Esc</kbd></button></div></div>
  <div id="rows"></div>`;
const query = $("#query"),
  filter = $("#filter");
function setFilter() {
  picker(
    filter,
    ["All statuses", ...statusItems],
    0,
    "Filter by status",
    render,
  );
}
function render() {
  const done = issues.filter((issue) => issue.status === 2).length;
  $("#percent").textContent = Math.round((100 * done) / issues.length) + "%";
  const height = (77 * done) / issues.length;
  $("#flat").style.display = done ? "none" : "";
  $("#trend").style.display = done ? "" : "none";
  $("#trend").setAttribute(
    "transform",
    "translate(0 86) scale(1 " + height / 68 + ") translate(0 -86)",
  );
  $("#trend").setAttribute("vector-effect", "non-scaling-stroke");
  $(".graph circle").setAttribute("cy", 86 - height);
  $("#count").textContent = done + " of " + issues.length + " complete";
  const shown = issues.filter(
    (issue) =>
      (filter.value === "0" || issue.status === Number(filter.value) - 1) &&
      (issue.id + " " + issue.title)
        .toLowerCase()
        .includes(query.value.trim().toLowerCase()),
  );
  $("#total").textContent = shown.length;
  const completed = shown.filter((issue) => issue.status === 2).length;
  const ring = $("#ring");
  ring.hidden = !shown.length;
  ring.title = completed + " of " + shown.length + " visible issues complete";
  ring.setAttribute("aria-label", ring.title);
  ring.style.setProperty(
    "--progress",
    (100 * completed) / (shown.length || 1) + "%",
  );
  $("#rows").replaceChildren();
  for (const issue of shown) {
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `<span class="id">${issue.id}</span><button class="issueTitle"></button>
      <button class="state" id="state-${issue.id}"></button><span class="avatar" style="--bg:${issue.color}">${issue.owner}</span>`;
    const btn = row.querySelector(".issueTitle");
    btn.textContent = issue.title;
    btn.onclick = () => edit(issue);
    picker(
      row.querySelector(".state"),
      statusItems,
      issue.status,
      "Status for " + issue.id,
      (i) => {
        issue.status = i;
        render();
        ($("#state-" + issue.id) || filter).focus({ preventScroll: true });
        notify("Status updated");
      },
    );
    $("#rows").append(row);
  }
  if (!interactive) {
    board.querySelectorAll("button,select").forEach((el) => (el.tabIndex = -1));
  }
  if (!shown.length)
    $("#rows").innerHTML = '<div class="row muted">No matching issues</div>';
}
function reset() {
  issues = seed.map(([title, status, owner, color], i) => ({
    id: "UI-" + (285 - i),
    title,
    status,
    owner,
    color,
  }));
  query.value = "";
  setFilter();
  $("#search").hidden = true;
  render();
}
reset();

function edit(issue) {
  const dialog = $("dialog");
  const title = $("#title");
  dialog.querySelector("h2").textContent = issue
    ? "Edit " + issue.id
    : "New issue";
  $("#action").textContent = issue ? "Save changes" : "Create issue";
  title.value = issue?.title || "";
  picker($("#status"), statusItems, issue?.status ?? 0, "Issue status");
  dialog.querySelector("form").onsubmit = (event) => {
    event.preventDefault();
    const data = {
      title: title.value.trim(),
      status: Number($("#status").value),
    };
    if (issue) Object.assign(issue, data);
    else
      issues.unshift({
        ...data,
        id: "UI-" + (282 + issues.length),
        owner: "NR",
        color: "#aab3fa",
      });
    dialog.close();
    query.value = "";
    setFilter();
    $("#search").hidden = true;
    render();
    document
      .querySelectorAll("#rows .issueTitle")
      [issue ? issues.indexOf(issue) : 0].focus();
    notify(issue ? "Issue updated" : "Issue created");
  };
  dialog.showModal();
  title.focus();
}
if (interactive) {
  document.body.insertAdjacentHTML(
    "beforeend",
    `<dialog aria-labelledby="dialogTitle"><form>
    <h2 id="dialogTitle"></h2>
    <label for="title">Issue title</label><input id="title" required pattern=".*\\S.*" maxlength="90" autocomplete="off">
    <label for="status">Status</label><button id="status" type="button"></button>
    <div class="actions"><button type="button" class="secondary">Cancel</button>
    <button class="primary" aria-keyshortcuts="${mod === "⌘" ? "Meta" : "Control"}+Enter"><span id="action"></span><kbd>${mod} Enter</kbd></button></div>
  </form></dialog>`,
  );
  $("dialog .secondary").onclick = () => $("dialog").close();
  $("#new").onclick = () => edit();
  $("#reset").onclick = () => {
    reset();
    notify("Preview reset");
  };
  query.oninput = render;
  $(".searchBtn").onclick = () => {
    $("#search").hidden = false;
    query.focus();
  };
  $("#closeSearch").onclick = () => {
    query.value = "";
    $("#search").hidden = true;
    render();
    $(".searchBtn").focus();
  };
  document.addEventListener("keydown", (event) => {
    if (
      menu.matches(":popover-open") ||
      event.isComposing ||
      event.repeat ||
      event.altKey ||
      event.shiftKey
    )
      return;
    const key = event.key;
    if ($("dialog").open) {
      if (key === "Enter" && (mod === "⌘" ? event.metaKey : event.ctrlKey)) {
        event.preventDefault();
        $("dialog form").requestSubmit();
      }
      return;
    }
    if (event.metaKey || event.ctrlKey) return;
    if (key === "Escape" && !$("#search").hidden) {
      event.preventDefault();
      $("#closeSearch").click();
      return;
    }
    if (event.target.closest("input,textarea,[contenteditable]")) return;
    if (key === "c" || key === "/") {
      event.preventDefault();
      $(key === "c" ? "#new" : ".searchBtn").click();
    }
    if (
      ["ArrowDown", "ArrowUp"].includes(key) &&
      board.contains(event.target)
    ) {
      const buttons = [...document.querySelectorAll("#rows .issueTitle")];
      if (!buttons.length) return;
      event.preventDefault();
      const i = buttons.indexOf(event.target);
      buttons[
        i < 0
          ? 0
          : Math.max(
              0,
              Math.min(buttons.length - 1, i + (key === "ArrowDown" ? 1 : -1)),
            )
      ].focus();
    }
  });
  for (const [name, color] of Object.entries({
    Canvas: "#08090a",
    Panel: "#0f1011",
    Raised: "#161718",
    Border: "#23252a",
    Divider: "#323334",
    Field: "#383b3f",
    Muted: "#62666d",
    Secondary: "#8a8f98",
    Neutral: "#d0d6e0",
    Detail: "#e5e5e6",
    Text: "#f7f8f8",
    White: "#ffffff",
    Indigo: "#5e6ad2",
    Focus: "#a5afff",
    Success: "#55bd84",
    Error: "#ff8585",
  })) {
    const button = document.createElement("button");
    button.innerHTML = `<i style="--color:${color}"></i>${name}<code>${color}</code>`;
    button.onclick = () => copy(color);
    $(".swatches").append(button);
  }
}
