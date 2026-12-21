<script>
  import "./slider.css";

  let {
    id,
    label,
    value = $bindable(),
    unit = "",
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
  } = $props();
</script>

<label
  class="grid-slider"
  for={id}
  style:--slider-fraction={(value - min) / (max - min)}
>
  <span id={id + "-label"}>{label}</span>
  <output class="slider-value" for={id} aria-hidden="true">: {value}{unit}</output>
  <input
    class="slider-input slider-native"
    type="range"
    {id}
    {min}
    {max}
    {step}
    {disabled}
    aria-labelledby={id + "-label"}
    aria-valuetext={value + unit}
    bind:value
  />
  <span class="slider-track" aria-hidden="true"><span class="slider-fill"></span></span>
</label>
