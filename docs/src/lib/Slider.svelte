<script>
  let {
    id,
    label,
    value = $bindable(),
    unit = "",
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    variant = "default",
  } = $props();
  let grid = $derived(variant === "grid");
</script>

<label
  class={grid ? "grid-slider" : "setting"}
  for={id}
  style:--slider-fraction={grid ? (value - min) / (max - min) : undefined}
>
  <span id={grid ? id + "-label" : undefined}>{label}</span>
  <input
    type="range"
    {id}
    {min}
    {max}
    {step}
    {disabled}
    aria-labelledby={grid ? id + "-label" : undefined}
    aria-valuetext={grid ? value + unit : undefined}
    bind:value
  />
  <output for={id} aria-hidden={grid || undefined}>
    {grid ? ": " : ""}{value}{unit}
  </output>
  {#if grid}
    <span class="slider-track" aria-hidden="true"><span class="slider-fill"></span></span>
  {/if}
</label>

<style>
  .grid-slider {
    --thumb-width: 18px;
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr);
    align-items: center;
    row-gap: 4px;
    font-size: 14px;
    font-weight: 560;
  }

  .grid-slider output {
    font-variant-numeric: tabular-nums;
  }

  .grid-slider input,
  .slider-track {
    grid-area: 2 / 1 / 3 / -1;
  }

  .grid-slider input {
    z-index: 1;
    appearance: none;
    width: 100%;
    min-width: 0;
    height: 32px;
    margin: 0;
    padding: 0;
    border: 0;
    opacity: 0;
    cursor: grab;
  }

  .grid-slider input:active {
    cursor: grabbing;
  }

  .grid-slider input:disabled {
    cursor: default;
  }

  .grid-slider input::-webkit-slider-thumb {
    appearance: none;
    width: var(--thumb-width);
    height: 30px;
  }

  .grid-slider input::-moz-range-thumb {
    width: var(--thumb-width);
    height: 30px;
    border: 0;
  }

  .slider-track {
    height: 30px;
    overflow: hidden;
    border-radius: 6px;
    background:
      linear-gradient(to right, rgb(255 255 255 / 6%) 1px, transparent 1px) 0 0 / 5px 5px,
      linear-gradient(to bottom, rgb(255 255 255 / 6%) 1px, transparent 1px) 0 0 / 5px 5px,
      #191a1b;
    box-shadow: inset 0 0 0 1px rgb(255 255 255 / 5%);
    pointer-events: none;
  }

  .grid-slider input:focus-visible ~ .slider-track {
    outline: 2px solid currentColor;
    outline-offset: 3px;
  }

  .grid-slider input:disabled ~ .slider-track {
    opacity: 0.45;
  }

  .slider-fill {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    /* Match the native thumb's travel from one end of the track to the other. */
    width: calc(var(--thumb-width) + (100% - var(--thumb-width)) * var(--slider-fraction));
    height: 100%;
    padding-inline-end: 5px;
    border-radius: inherit;
    background: #f7f8f8;
    color: #171819;
  }

  .slider-fill::after {
    content: "";
    flex: 0 0 8px;
    height: 12px;
    background: radial-gradient(circle, currentColor 1px, transparent 1.3px) 0 0 / 4px 4px;
  }

  @media (pointer: coarse) {
    .grid-slider input {
      height: 44px;
    }
  }

  @media (forced-colors: active) {
    .slider-track {
      forced-color-adjust: none;
      border: 1px solid CanvasText;
      background: Canvas;
    }

    .slider-fill {
      background: Highlight;
      color: HighlightText;
    }
  }
</style>
