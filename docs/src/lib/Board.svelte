<script>
  import { tick, onMount, onDestroy } from "svelte";
  import { states, seed } from "./data.js";
  import Icon from "./Icon.svelte";
  import Picker from "./Picker.svelte";
  let { preview = false } = $props();
  const initial = () =>
    seed.map(([title, status, owner, color], i) => ({
      title,
      status,
      owner,
      color,
      id: "UI-" + (285 - i),
    }));
  let issues = $state(initial()),
    filter = $state(0),
    search = $state(false),
    query = $state("");
  let done = $derived(issues.filter((x) => x.status === 2).length);
  let height = $derived((77 * done) / issues.length);
  let shown = $derived(
    issues.filter(
      (issue) =>
        (!filter || issue.status === filter - 1) &&
        (issue.id + " " + issue.title)
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    ),
  );
  let completed = $derived(shown.filter((x) => x.status === 2).length);
  let summary = $derived(
    completed + " of " + shown.length + " visible issues complete",
  );
  let board,
    dialog = $state(),
    titleInput = $state(),
    queryInput = $state(),
    searchButton;
  let title = $state(""),
    status = $state(0),
    editing = $state(""),
    mod = $state("Ctrl"),
    notice = $state(""),
    timer;
  onMount(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) mod = "⌘";
  });
  onDestroy(() => clearTimeout(timer));
  function notify(msg) {
    clearTimeout(timer);
    notice = msg;
    timer = setTimeout(() => (notice = ""), 2000);
  }
  function clear() {
    filter = 0;
    query = "";
    search = false;
  }
  function reset() {
    issues = initial();
    clear();
    notify("Preview reset");
  }
  async function find() {
    search = true;
    await tick();
    queryInput.focus();
  }
  function closeSearch() {
    search = false;
    query = "";
    searchButton.focus();
  }
  async function edit(issue) {
    editing = issue?.id ?? "";
    title = issue?.title ?? "";
    status = issue?.status ?? 0;
    await tick();
    dialog.showModal();
    titleInput.focus();
  }
  async function save(e) {
    e.preventDefault();
    if (!title.trim()) return;
    const id = editing || "UI-" + (282 + issues.length);
    const data = { title: title.trim(), status };
    if (editing)
      issues = issues.map((issue) =>
        issue.id === editing ? { ...issue, ...data } : issue,
      );
    else issues.unshift({ ...data, id, owner: "NR", color: "#aab3fa" });
    dialog.close();
    clear();
    await tick();
    board.querySelector("#title-" + id).focus();
    notify(editing ? "Issue updated" : "Issue created");
  }
  async function statusChanged(issue) {
    await tick();
    (
      board.querySelector("#state-" + issue.id) ||
      board.querySelector("#filter")
    ).focus({ preventScroll: true });
    notify("Status updated");
  }
  function shortcut(e) {
    if (
      preview ||
      e.defaultPrevented ||
      e.repeat ||
      e.isComposing ||
      e.altKey ||
      e.shiftKey ||
      e.target.closest?.("[data-component-lab]")
    )
      return;
    if (dialog.open) {
      if (e.key === "Enter" && (mod === "⌘" ? e.metaKey : e.ctrlKey)) {
        e.preventDefault();
        dialog.querySelector("form").requestSubmit();
      }
      return;
    }
    if (e.ctrlKey || e.metaKey) return;
    if (e.key === "Escape" && search) {
      closeSearch();
      return;
    }
    if (e.target.closest("input,textarea,[contenteditable]")) return;
    if (e.key === "c" || e.key === "/") {
      e.preventDefault();
      if (e.key === "c") edit();
      else find();
    }
    if (["ArrowDown", "ArrowUp"].includes(e.key) && board.contains(e.target)) {
      const list = [...board.querySelectorAll(".issueTitle")];
      if (!list.length) return;
      e.preventDefault();
      const i = list.indexOf(e.target);
      list[
        Math.max(
          0,
          Math.min(list.length - 1, i + (e.key === "ArrowDown" ? 1 : -1)),
        )
      ].focus();
    }
  }
</script>

<svelte:window onkeydown={shortcut} />
{#if !preview}
  <div class="intro">
    <h2 id="play">Component playground</h2>
    <button id="reset" onclick={reset}><Icon name="reset" />Reset</button>
  </div>
  <p>Try creating an issue, changing its status, or filtering the list.</p>
{/if}
<div class="board" bind:this={board} inert={preview} aria-hidden={preview}>
  <div class="tools">
    <b>Design</b><span>/</span><span>Cycle 04</span>
    <button
      class="push searchBtn"
      bind:this={searchButton}
      onclick={find}
      aria-label="Search issues"
      aria-keyshortcuts="/"
    >
      <Icon name="search" /><kbd>/</kbd>
    </button>
    <button
      class="primary"
      id="new"
      onclick={() => edit()}
      aria-keyshortcuts="C"
    >
      <Icon name="plus" />New issue <kbd>C</kbd>
    </button>
  </div>
  <div class="stats">
    <div>
      <b>Cycle progress</b><strong id="percent">
        {Math.round((done * 100) / issues.length)}%
      </strong><small id="count">{done} of {issues.length} complete</small>
    </div>
    <svg
      class="graph"
      viewBox="0 0 360 100"
      aria-label="Cycle progress over time"
      role="img"
    >
      <path
        d="M0 12H360M0 49H360M0 86H360"
        stroke="#27292f"
        stroke-dasharray="3 4"
      />
      <path d="M0 86L360 9" stroke="#64666e" stroke-dasharray="5 5" />
      <path
        id="trend"
        visibility={done ? "visible" : "hidden"}
        transform={"translate(0 86) scale(1 " +
          height / 68 +
          ") translate(0 -86)"}
        vector-effect="non-scaling-stroke"
        d="M0 86L22 82L41 82L58 74L71 74L90 60L117 60L132 53L150 53L168 45L190 45L205 37L220 37L241 26L263 26L280 18"
        fill="none"
        stroke="#929fff"
        stroke-width="2.4"
      />
      <path
        id="flat"
        visibility={done ? "hidden" : "visible"}
        d="M0 86H280"
        stroke="#929fff"
        stroke-width="2"
      />
      <circle cx="280" cy={86 - height} r="4" fill="#a5afff" />
    </svg>
  </div>
  <div class="row group">
    <span>Issues</span><span class="muted" id="total">{shown.length}</span>
    <span
      id="ring"
      role="img"
      title={summary}
      aria-label={summary}
      hidden={!shown.length}
      style:--progress={(100 * completed) / (shown.length || 1) + "%"}
    ></span>
    <Picker
      id="filter"
      label="Filter by status"
      kind="filter"
      extra="push"
      items={["All statuses", ...states]}
      bind:value={filter}
    />
  </div>
  {#if search}<div class="row">
      <input
        id="query"
        bind:this={queryInput}
        bind:value={query}
        type="search"
        placeholder="Search issues…"
        aria-label="Search by title or ID"
      /><button
        id="closeSearch"
        onclick={closeSearch}
        aria-label="Close search"
      >
        <kbd>Esc</kbd>
      </button>
    </div>{/if}
  <div id="rows">
    {#each shown as issue (issue.id)}
      <div class="row">
        <span class="id">{issue.id}</span><button
          id={"title-" + issue.id}
          class="issueTitle"
          onclick={() => edit(issue)}
        >
          {issue.title}
        </button>
        <Picker
          id={"state-" + issue.id}
          extra="state"
          label={"Status for " + issue.id}
          items={states}
          bind:value={issue.status}
          onchange={() => statusChanged(issue)}
        />
        <span class="avatar" style:--bg={issue.color}>{issue.owner}</span>
      </div>
    {:else}<div class="row muted">No matching issues</div>{/each}
  </div>
</div>
{#if !preview}
  <div class="notice" role="status">{notice}</div>
  <dialog bind:this={dialog} aria-labelledby="dialogTitle">
    <form onsubmit={save}>
      <h2 id="dialogTitle">{editing ? "Edit " + editing : "New issue"}</h2>
      <label for="title">Issue title</label><input
        id="title"
        bind:this={titleInput}
        bind:value={title}
        required
        pattern={".*\\S.*"}
        maxlength="90"
        autocomplete="off"
      />
      <label for="status">Status</label><Picker
        id="status"
        label="Issue status"
        items={states}
        bind:value={status}
      />
      <div class="actions">
        <button type="button" class="secondary" onclick={() => dialog.close()}>
          Cancel
        </button>
        <button
          class="primary"
          aria-keyshortcuts={mod === "⌘" ? "Meta+Enter" : "Control+Enter"}
        >
          <span id="action">
            {editing ? "Save changes" : "Create issue"}
          </span><kbd>{mod} Enter</kbd>
        </button>
      </div>
    </form>
  </dialog>
{/if}
