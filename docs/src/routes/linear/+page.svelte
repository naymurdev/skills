<script>
  import Board from "#lib/Board.svelte";
  import ProjectControls from "#lib/ProjectControls.svelte";
  import ComponentLab from "#lib/ComponentLab.svelte";
  import Showcase from "#lib/Showcase.svelte";
  import DesignTools from "#lib/DesignTools.svelte";
  import Icon from "#lib/Icon.svelte";
  import Code from "#lib/Code.svelte";
</script>

<svelte:head>
  <title>Linear Taste — UI Skill for Agents</title>

  <meta
    name="description"
    content="Try Linear Taste’s interactive Base UI components, radial fade, 3D perspective, section blend, and entrance animation."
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
      <a href="#play">Playground</a><a href="#component-lab">Components</a>
      <a href="#radial-fade">Radial Fade</a>
      <a href="#3d-tilt">3D Perspective</a>
      <a href="#section-blend">Section Blend</a>
      <a href="#entrance-animation">Entrance Animation</a>
      <a href="#mix">Shade mixer</a>
      <a href="#type">Typography</a><a href="#motion">Motion</a>
      <a href="#palette">Palette</a>
    </nav>
  </header>
  <section class="rule">
    <Board />
    <p class="hint">Click a row to edit it. Changes stay in this preview.</p>
  </section>
  <ProjectControls />
  <ComponentLab />
  <details class="effect-settings">
    <summary>Effect settings and CSS</summary>
    <Showcase />
  </details>
  <DesignTools />
  <footer class="rule">
    <a href="../">All skills</a><a
      href="https://github.com/naymurdev/skills/blob/main/skills/linear/SKILL.md"
    >
      View SKILL.md ↗
    </a>
  </footer>
</main>

<style>
  .detail :global(.rule)::after {
    width: min(100vw - 24px, 990px);
  }

  .effect-settings > summary {
    padding-block: 12px;
    cursor: pointer;
    font-weight: 520;
  }
</style>
