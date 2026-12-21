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
const effects = {
  flat: ["Default for interactive UI. The full surface stays readable."],
  fade: [
    "Use a fade to soften a cropped edge. The mask changes opacity and keeps the upper left sharp.",
    "Solid area",
    0,
    95,
    40,
    "%",
  ],
  tilt: [
    "Tilt a static preview to show depth. Keep the angle low enough to read the far edge.",
    "Tilt",
    0,
    35,
    18,
    "°",
  ],
  blend: [
    "Blend two section backgrounds where the content continues. Set the width to zero to compare a hard boundary.",
    "Blend width",
    0,
    100,
    60,
    "%",
  ],
};
const art = $(".art"),
  amount = $("#amount");
let mode;
function drawEffect() {
  const v = amount.value;
  $("#strength output").textContent = v + (effects[mode][5] || "");
  art.removeAttribute("style");
  art.hidden = mode === "blend";
  const blend = $(".blendSample");
  blend.hidden = !art.hidden;
  let css = "transform: none; mask-image: none; filter: none;";
  if (mode === "fade") {
    css =
      "mask-image: radial-gradient(ellipse 80% 70% at 0% 0%, black " +
      v +
      "%, transparent 145%);";
  } else if (mode === "tilt") {
    css =
      "transform: perspective(900px) rotateX(" +
      v +
      "deg) rotateY(-" +
      v +
      "deg);";
  } else if (mode === "blend") {
    css = `background: linear-gradient(to bottom, #08090a ${50 - v / 2}%, #23252a ${50 + v / 2}%);`;
  }
  (mode === "blend" ? blend : art).style.cssText = css;
  snippet("#showcase", css);
}
switches("[data-mode]", "mode", (value) => {
  mode = value;
  const [description, label, min, max, initial] = effects[mode];
  $("#explain").textContent = description;
  $("#strength").hidden = !label;
  if (label) {
    $("#strength span").textContent = label;
    Object.assign(amount, { min, max, value: initial });
  }
  drawEffect();
});
amount.oninput = drawEffect;
$('[data-mode="fade"]').click();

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
