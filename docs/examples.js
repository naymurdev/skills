// Each example displays the CSS it applies to its sample.
function snippet(section, css) {
  const box = $(section + " .snippet");
  if (!box.children.length) {
    box.innerHTML =
      '<code></code><button aria-label="Copy CSS" title="Copy CSS">' +
      icon("copy") +
      "</button>";
    const button = box.querySelector("button");
    button.onclick = () => copy(box.firstChild.textContent, button);
  }
  box.firstChild.textContent = css;
}
function switches(selector, key, change) {
  const buttons = document.querySelectorAll(selector);
  for (const button of buttons) {
    button.onclick = () => {
      for (const el of buttons) el.setAttribute("aria-pressed", el === button);
      change(button.dataset[key]);
    };
  }
}
const members = [
  ["NR", "Naymur Rahman", "Admin", "#aab3fa"],
  ["AM", "Alex Morgan", "Design", "#eac6a4"],
  ["JS", "Jo Silva", "Engineering", "#a8d7c5"],
];
function face(i) {
  const [initials, , , color] = members[i];
  return (
    '<span class="avatar" style="--bg:' + color + '">' + initials + "</span>"
  );
}
members.forEach(([, name, role], i) => {
  $("#people").insertAdjacentHTML(
    "beforeend",
    "<div>" + face(i) + name + "<span>" + role + "</span></div>",
  );
});
picker(
  $("#assignee"),
  members.map((m, i) => face(i) + m[1].split(" ")[0]),
  0,
  "Assignee",
);
picker(
  $("#priority"),
  ["Urgent", "High", "Medium", "Low"].map(
    (s, i) =>
      '<span class="level level' +
      i +
      '">' +
      ["!", "▂▄▆", "▂▄", "▂"][i] +
      "</span>" +
      s,
  ),
  2,
  "Priority",
);
$("#alerts").onclick = (e) => {
  const b = e.currentTarget;
  b.setAttribute("aria-checked", b.getAttribute("aria-checked") !== "true");
};
function checkTasks() {
  const done = document.querySelectorAll(".lab input:checked").length;
  $("#tasks").textContent = done + " / 4";
  $(".track div").style.width = done * 25 + "%";
}
document
  .querySelectorAll(".lab input")
  .forEach((el) => (el.onchange = checkTasks));
checkTasks();
[3, 5, 2, 7, 8, 4, 5, 6, 3, 9, 10, 6, 7, 11].forEach((count, i) => {
  const bar = document.createElement("button");
  bar.style.height = count * 8 + "px";
  const text = "Day " + (i + 1) + " · " + count + " issues";
  bar.setAttribute("aria-label", text);
  bar.onclick =
    bar.onfocus =
    bar.onmouseenter =
      () => {
        $(".bars .active")?.classList.remove("active");
        bar.classList.add("active");
        $("#activity").textContent = text;
      };
  $(".bars").append(bar);
});
$(".bars button:last-child").click();

const examples = [
  ...seed,
  ["Draft release notes", 0],
  ["Check mobile layout", 1],
  ["Ship new filters", 2],
  ["Update type scale", 0],
  ["Test search", 1],
];
$(".art").innerHTML =
  '<div class="artTitle">Design issues <small>Cycle 04</small></div>' +
  examples
    .slice(0, 6)
    .map(
      ([title, status], i) =>
        "<div>" +
        statusIcon(status) +
        "<small>UI-" +
        (285 - i) +
        "</small>" +
        title +
        face(i % 3) +
        "</div>",
    )
    .join("");
$(".kanban").innerHTML = states
  .map(
    (name, i) =>
      "<div><b>" +
      statusIcon(i) +
      name +
      "</b>" +
      examples
        .filter((row) => row[1] === i)
        .map(
          ([title], n) =>
            "<div><small>UI-" +
            (285 - i * 3 - n) +
            "</small>" +
            title +
            "<div>" +
            face((i + n) % 3) +
            "<span>Design</span></div></div>",
        )
        .join("") +
      "</div>",
  )
  .join("");

function example(section, control, target, property, unit, make) {
  const slider = $(control);
  slider.oninput = () => {
    const v = Number(slider.value);
    $(section + " output").textContent = v + unit;
    const value = make(v);
    $(target).style.setProperty(property, value);
    snippet(section, property + ": " + value + ";");
  };
  slider.oninput();
}
example(
  "#showcase",
  "#fade",
  ".art",
  "mask-image",
  "%",
  (v) =>
    "radial-gradient(ellipse 80% 70% at 0% 0%, black " +
    v +
    "%, transparent 145%)",
);
example(
  "#perspective",
  "#tilt",
  ".kanban",
  "transform",
  "°",
  (v) => "perspective(900px) rotateX(" + v + "deg) rotateY(-" + v + "deg)",
);
let previous = 80;
example("#blend", "#width", ".transitionSample", "background", "%", (v) => {
  if (v) previous = v;
  $("#compare").textContent = v ? "Turn blend off" : "Turn blend on";
  $("#compare").setAttribute("aria-pressed", v > 0);
  return (
    "linear-gradient(to bottom, #404989 " +
    (50 - v / 2) +
    "%, #08090a " +
    (50 + v / 2) +
    "%)"
  );
});
$("#compare").onclick = () => {
  const input = $("#width");
  input.value = Number(input.value) ? 0 : previous;
  input.oninput();
};
const ratio = $("#ratio");
let base;
function shade(percent) {
  return "color-mix(in srgb, #5e6ad2 " + percent + "%, " + base + ")";
}
function mix() {
  $("#mix output").textContent = ratio.value + "%";
  for (const step of $(".ramp").children) {
    step.style.backgroundColor = shade(step.value);
    step.setAttribute("aria-pressed", step.value === ratio.value);
  }
  $("#mix .snippet").style.setProperty("--sample", shade(ratio.value));
  snippet("#mix", "background: " + shade(ratio.value) + ";");
}
for (let v = 0; v <= 100; v += 10) {
  const step = document.createElement("button");
  step.value = v;
  step.title = v + "% indigo";
  step.setAttribute("aria-label", step.title);
  step.onclick = () => {
    ratio.value = v;
    mix();
  };
  $(".ramp").append(step);
}
switches("[data-base]", "base", (value) => {
  base = value;
  mix();
});
ratio.oninput = mix;
$("[data-base]").click();

function typography() {
  const weight = $("#weight").value,
    gap = $("#padding").value + "px";
  $("#type output[for=weight]").textContent = weight;
  $("#type output[for=padding]").textContent = gap;
  const css =
    "font: " + weight + " 14px/1.5 Inter, sans-serif; padding: " + gap + ";";
  document
    .querySelectorAll(".typeDemo div")
    .forEach((el) => (el.style.cssText = css));
  snippet("#type", css);
}
$("#weight").oninput = $("#padding").oninput = typography;
typography();

const pick = $("#pick"),
  choices = $("#choices");
function showChoices(open, pointer) {
  const animated =
    pointer && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timing = animated ? (open ? "150ms ease-out" : "100ms ease-in") : "0ms";
  const css = "transition: opacity " + timing + ";";
  choices.style.cssText = css;
  choices.inert = !open;
  pick.setAttribute("aria-expanded", open);
  $("#timing").textContent = timing;
  snippet("#motion", css);
}
pick.onclick = (e) => showChoices(choices.inert, e.detail > 0);
choices.onclick = (e) => {
  if (e.target.tagName !== "BUTTON") return;
  pick.textContent = "Status · " + e.target.textContent + " ⌄";
  showChoices(false, e.detail > 0);
  pick.focus();
};
$(".motionDemo").onkeydown = (e) => {
  if (e.key === "Escape") {
    showChoices(false, false);
    pick.focus();
  }
};
showChoices(false, false);
