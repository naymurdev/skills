<script>
  import Board from "#lib/Board.svelte";
  import ProjectControls from "#lib/ProjectControls.svelte";
  import Showcase from "#lib/Showcase.svelte";
  import DesignTools from "#lib/DesignTools.svelte";
  import Icon from "#lib/Icon.svelte";
  import Code from "#lib/Code.svelte";
</script>

<svelte:head>
  <title>Linear Taste — UI Skill for Agents</title>

  <meta
    name="description"
    content="Install Linear Taste and try an interactive UI with working keyboard shortcuts, issue menus and design tokens."
  />
</svelte:head>
<main class="detail">
  <a class="back" href="../"><Icon name="left" />UI Skill for Agents</a>
  <header class="rule">
    <h1>Linear Taste</h1>
    <p>
      A design skill for building compact, keyboard-first interfaces inspired by
      Linear.
    </p>
    <Code install />
    <p class="usage">
      Use <code>$linear</code> in Codex or <code>/linear</code> in Claude Code.
    </p>
    <nav aria-label="Explore Linear Taste">
      <a href="#play">Playground</a><a href="#components">Components</a>
      <a href="#showcase">Radial Fade</a><a href="#perspective">
        3D Perspective
      </a><a href="#blend">Section Blend</a><a href="#mix">Shade mixer</a>
      <a href="#type">Typography</a><a href="#motion">Motion</a>
      <a href="#palette">Palette</a>
    </nav>
  </header>
  <section class="rule">
    <Board />
    <p class="hint">Click a row to edit it. Changes stay in this preview.</p>
  </section>
  <ProjectControls /><Showcase /><DesignTools />
  <footer class="rule">
    <a href="../">All skills</a><a
      href="https://github.com/naymurdev/skills/blob/main/skills/linear/SKILL.md"
    >
      View SKILL.md ↗
    </a>
  </footer>
</main>
