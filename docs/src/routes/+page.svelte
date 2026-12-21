<script>
  import Board from "#lib/Board.svelte";
  import Icon from "#lib/Icon.svelte";
  import Code from "#lib/Code.svelte";
</script>

<svelte:head>
  <title>UI Skill for Agents — UI Layouts</title>
  <meta
    name="description"
    content="Explore and install UI design skills for coding agents by Naimur Rahman at UI Layouts."
  />
</svelte:head>
<main>
  <header class="rule">
    <div>
      <h1>UI Skill for Agents</h1>
      <p>
        UI design skills for coding agents by Naimur Rahman at
        <a href="https://www.ui-layouts.com/">UI Layouts</a>.
      </p>
    </div>
    <a class="github" href="https://github.com/naymurdev/skills">
      <Icon name="git" />GitHub
    </a>
  </header>
  <ul class="skills">
    <li>
      <div class="entry">
        <div class="intro">
          <h2>Linear Taste</h2>
          <a href="linear/" aria-label="Explore Linear Taste">
            Explore skill <i><Icon name="arrow" /></i>
          </a>
        </div>
        <p>
          Near-black surfaces, indigo accents, and keyboard-first interactions.
        </p>
        <Board preview />
      </div>
      <Code install />
    </li>
  </ul>
</main>
