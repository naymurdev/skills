<script>
  import Slider from "./Slider.svelte";
  import Code from "./Code.svelte";
  import { palette } from "./data.js";
  import { onDestroy } from "svelte";
  let base = $state(palette.Canvas),
    ratio = $state(30),
    weight = $state(510),
    padding = $state(12);
  const shade = (p) => "color-mix(in srgb, #5e6ad2 " + p + "%, " + base + ")";
  let typeStyle = $derived(
    "font: " +
      weight +
      " 14px/1.5 Inter, sans-serif; padding: " +
      padding +
      "px;",
  );
  let copied = $state(""),
    timer;
  async function copy(value) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      window.prompt("Copy this text", value);
      return;
    }
    copied = value;
    clearTimeout(timer);
    timer = setTimeout(() => (copied = ""), 1800);
  }
  onDestroy(() => clearTimeout(timer));
</script>

<section class="rule" id="mix">
  <h2>Color shade mixer</h2>
  <p>
    Mix indigo into the canvas, or lighten it with white. Pick a step to inspect
    its color.
  </p>
  <div class="switches" role="group" aria-label="Mix base">
    {#each ["Canvas", "White"] as name}<button
        data-base={palette[name]}
        aria-pressed={base === palette[name]}
        onclick={() => (base = palette[name])}
      >
        {name}
      </button>{/each}
  </div>
  <div class="ramp">
    {#each Array(11) as _, i}
      <button
        value={i * 10}
        aria-pressed={i * 10 === ratio}
        aria-label={i * 10 + "% indigo"}
        title={i * 10 + "% indigo"}
        style:background-color={shade(i * 10)}
        onclick={() => (ratio = i * 10)}
      ></button>{/each}
  </div>
  <Slider label="Indigo" id="ratio" bind:value={ratio} unit="%" />
  <Code sample={shade(ratio)} text={"background: " + shade(ratio) + ";"} />
</section>
<section class="rule" id="type">
  <h2>Typography and spacing</h2>
  <p>
    Compare a compact app row with a roomier layout using the same 4px spacing
    scale.
  </p>
  <div class="typeDemo">
    <div style={typeStyle}>Design review <span>Today</span></div>
    <div style={typeStyle}>Product updates <span>Friday</span></div>
  </div>
  <Slider
    label="Inter weight"
    id="weight"
    min={300}
    max={700}
    step={10}
    bind:value={weight}
  />
  <Slider
    label="Padding"
    id="padding"
    min={4}
    max={24}
    step={4}
    bind:value={padding}
    unit="px"
  />
  <Code text={typeStyle} />
</section>
<section id="palette">
  <h2>Color palette</h2>
  <p>Click a swatch to copy its hex value.</p>
  <div class="swatches">
    {#each Object.entries(palette) as [name, color]}
      <button onclick={() => copy(color)}>
        <i style:--color={color}></i>{name}<code>{color}</code>
      </button>
    {/each}
  </div>
  <div class="notice" role="status">{copied ? "Copied " + copied : ""}</div>
</section>
