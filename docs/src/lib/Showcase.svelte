<script>
  import Avatar from "./Avatar.svelte";
  import Status from "./Status.svelte";
  import Slider from "./Slider.svelte";
  import Code from "./Code.svelte";
  import { seed, states } from "./data.js";
  const examples = [
    ...seed,
    ["Draft release notes", 0],
    ["Check mobile layout", 1],
    ["Ship new filters", 2],
    ["Update type scale", 0],
    ["Test search", 1],
  ];
  let fade = $state(40),
    tilt = $state(18),
    width = $state(80),
    previous = 80;
  let mask = $derived(
    "radial-gradient(ellipse 80% 70% at 0% 0%, black " +
      fade +
      "%, transparent 145%)",
  );
  let transform = $derived(
    "perspective(900px) rotateX(" + tilt + "deg) rotateY(-" + tilt + "deg)",
  );
  let blend = $derived(
    "linear-gradient(to bottom, #404989 " +
      (50 - width / 2) +
      "%, #08090a " +
      (50 + width / 2) +
      "%)",
  );
  function compare() {
    if (width) {
      previous = width;
      width = 0;
    } else width = previous;
  }
</script>

<section class="rule" id="showcase">
  <h2>Radial Fade</h2>
  <p>
    Keep the first rows sharp while the rest of the list fades into the page.
  </p>
  <div class="stage" aria-hidden="true">
    <div class="art" style:mask-image={mask}>
      <div class="artTitle">Design issues <small>Cycle 04</small></div>
      {#each examples.slice(0, 6) as [title, status], i}<div>
          <Status i={status} /><small>UI-{285 - i}</small>{title}<Avatar
            i={i % 3}
          />
        </div>{/each}
    </div>
  </div>
  <Slider label="Solid area" id="fade" bind:value={fade} unit="%" />
  <Code text={"mask-image: " + mask + ";"} />
</section>
<section class="rule" id="perspective">
  <h2>3D Perspective</h2>
  <p>
    Adjust the angle of a project board. Set it to zero for a straight-on view.
  </p>
  <div class="stage" aria-hidden="true">
    <div class="kanban" style:transform>
      {#each states as name, i}<div>
          <b><Status {i} />{name}</b>
          {#each examples.filter((row) => row[1] === i) as row, n}
            <div>
              <small>UI-{285 - examples.indexOf(row)}</small>{row[0]}
              <div><Avatar i={(i + n) % 3} /><span>Design</span></div>
            </div>
          {/each}
        </div>{/each}
    </div>
  </div>
  <Slider label="Tilt" id="tilt" bind:value={tilt} max={35} unit="°" />
  <Code text={"transform: " + transform + ";"} />
</section>
<section class="rule" id="blend">
  <div class="intro">
    <h2>Section Blend</h2>
    <button id="compare" aria-pressed={width > 0} onclick={compare}>
      Turn blend {width ? "off" : "on"}
    </button>
  </div>
  <p>
    Compare the transition from a cycle overview to its release notes with and
    without a hard edge.
  </p>
  <div class="transitionSample" style:background={blend}>
    <div class="cycleTop">
      <small>Design · Cycle 04</small><strong>Ready for release</strong>
      <div class="milestones">
        <span>Design</span><span>Review</span><span>Shipped</span>
      </div>
    </div>
    <div class="notes">
      <small>Version 2.4</small><strong>Release notes</strong>
      <div>Keyboard navigation <span>Added</span></div>
      <div>Issue filters <span>Updated</span></div>
    </div>
  </div>

  <Slider label="Blend width" id="width" bind:value={width} unit="%" />
  <Code text={"background: " + blend + ";"} />
</section>
