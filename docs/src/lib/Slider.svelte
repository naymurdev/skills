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
  } = $props();
</script>

<label class="setting" for={id}>
  {label}<input
    type="range"
    {id}
    {min}
    {max}
    {step}
    {disabled}
    bind:value
  /><output for={id}>
    {value}{unit}
  </output>
</label>
