<script>
  import Status from "./Status.svelte";
  import Avatar from "./Avatar.svelte";
  let {
    id,
    label,
    items,
    kind = "status",
    value = $bindable(0),
    extra = "",
    onchange = () => {},
  } = $props();
  let button,
    menu,
    open = $state(false);
  $effect(() => {
    if (!open) return;
    const top = button.getBoundingClientRect().top;
    const close = () => menu.hidePopover();
    const onScroll = () => {
      if (button.getBoundingClientRect().top !== top) close();
    };
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", close);
    };
  });
  function toggle() {
    if (open) {
      menu.hidePopover();
      return;
    }
    menu.showPopover();
    const rect = button.getBoundingClientRect();
    menu.style.left =
      Math.max(
        8,
        Math.min(
          innerWidth - menu.offsetWidth - 8,
          rect.right - menu.offsetWidth,
        ),
      ) + "px";
    menu.style.top =
      (rect.bottom + menu.offsetHeight + 8 < innerHeight
        ? rect.bottom + 5
        : Math.max(6, rect.top - menu.offsetHeight - 5)) + "px";
    menu.children[value].focus({ preventScroll: true });
  }
  function choose(i) {
    value = i;
    menu.hidePopover();
    button.focus({ preventScroll: true });
    onchange(i);
  }
  function navigate(e, i) {
    e.stopPropagation();
    const next = {
      ArrowDown: (i + 1) % items.length,
      ArrowUp: (i + items.length - 1) % items.length,
      Home: 0,
      End: items.length - 1,
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      menu.children[next].focus();
    }
    if (e.key === "Escape" || e.key === "Tab") {
      if (e.key === "Escape") e.preventDefault();
      menu.hidePopover();
      button.focus({ preventScroll: true });
    }
  }
  function trigger(e) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      e.stopPropagation();
      toggle();
    }
  }
</script>

{#snippet item(i)}
  {#if kind === "priority"}<span class={"level level" + i}>
      {["!", "▂▄▆", "▂▄", "▂"][i]}
    </span>
  {:else if kind === "member"}<Avatar {i} />
  {:else if kind === "status"}<Status {i} />
  {:else if i > 0}<Status i={i - 1} />{/if}
  {items[i]}
{/snippet}
<button
  type="button"
  bind:this={button}
  {id}
  class={"picker " + extra}
  aria-label={label + ", " + items[value]}
  aria-haspopup="menu"
  aria-expanded={open}
  onkeydown={trigger}
  onclick={toggle}
>
  {@render item(value)}
  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M2 4l4 4 4-4"
      fill="none"
      stroke="currentColor"
      stroke-width="1.4"
    />
  </svg>
</button>
<div
  bind:this={menu}
  class="pickerMenu"
  popover="auto"
  role="menu"
  aria-label={label}
  onbeforetoggle={(e) => (open = e.newState === "open")}
>
  {#each items as name, i}
    <button
      type="button"
      tabindex="-1"
      role="menuitemradio"
      aria-checked={value === i}
      onclick={() => choose(i)}
      onkeydown={(e) => navigate(e, i)}
    >
      {@render item(i)}
    </button>
  {/each}
</div>
