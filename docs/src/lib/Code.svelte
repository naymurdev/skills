<script>
  import Icon from "./Icon.svelte";
  import { onDestroy } from "svelte";
  let {
    text = "npx skills add naymurdev/skills --skill linear",
    install = false,
    sample = undefined,
  } = $props();
  let copied = $state(""),
    timer;
  let label = $derived(install ? "Copy install command" : "Copy CSS");
  async function copy() {
    const value = text;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      window.prompt("Copy this text", value);
      return;
    }
    clearTimeout(timer);
    copied = value;
    timer = setTimeout(() => (copied = ""), 2000);
  }
  onDestroy(() => clearTimeout(timer));
</script>

<div class={install ? "install" : "snippet"} style:--sample={sample}>
  <code>
    {#if install}{text.split(" --")[0]}
      <span>--{text.split(" --")[1]}</span>{:else}{text}{/if}
  </code>
  <button
    id={install ? "copy" : undefined}
    class={{ copied: copied === text }}
    onclick={copy}
    title={label}
    aria-label={copied === text ? "Copied" : label}
  >
    <Icon name={copied === text ? "copied" : "copy"} />
  </button>
</div>
