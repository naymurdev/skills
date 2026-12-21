<script>
  let { name } = $props();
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
</script>

<svg
  width="17"
  height="17"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.7"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
>
  <path d={paths[name]} />
</svg>
