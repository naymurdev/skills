<script>
  let { i } = $props();
</script>

<i class={"status s" + i} aria-hidden="true">{i === 2 ? "✓" : ""}</i>
