<script>
  import { onMount } from "svelte";
  import { MediaQuery } from "svelte/reactivity";
  import Code from "./Code.svelte";
  import Slider from "./Slider.svelte";
  import {
    blendMask,
    edgeMask,
    layeredMask,
    perspectiveFade,
    perspectivePose,
  } from "./component-lab/effect-css.js";

  const previews = [
    { id: "component-lab", demo: "components", title: "Component Lab" },
    { id: "radial-fade", demo: "radial-fade", title: "Radial Fade" },
    { id: "3d-tilt", demo: "3d-tilt", title: "3D Perspective" },
    { id: "section-blend", demo: "section-blend", title: "Section Blend" },
    {
      id: "entrance-animation",
      demo: "entrance-animation",
      title: "Entrance Animation",
    },
  ];

  const poseControls = [
    {
      label: "Rotation",
      unit: "°",
      axes: [
        { key: "rotationX", label: "X rotation", min: 0, max: 35 },
        { key: "rotationY", label: "Y rotation", min: -25, max: 25 },
        { key: "rotationZ", label: "Z rotation", min: -12, max: 12 },
      ],
    },
    {
      label: "Position",
      unit: "%",
      axes: [
        { key: "offsetX", label: "X offset", min: -8, max: 8 },
        { key: "offsetY", label: "Y offset", min: -10, max: 10 },
      ],
    },
  ];

  let gallery;
  let failed = $state(false);
  const compact = new MediaQuery("(max-width: 760px)");
  const effectState = $state({
    "radial-fade": { active: true, layout: "layered" },
    "3d-tilt": { tilted: true, fade: true, frame: null },
    "section-blend": { active: true },
  });

  let radialArea = $state();
  let edgeArea = $state(57);
  let tiltSettings = $state({
    rotationX: 18,
    rotationY: 15,
    rotationZ: -4,
    offsetX: 0,
    offsetY: 0,
  });
  let blendWidth = $state(36);

  let solidArea = $derived(radialArea ?? (compact.current ? 28 : 22));
  let radialLayerMask = $derived(layeredMask(solidArea, compact.current));
  let radialEdgeMask = $derived(edgeMask(edgeArea));
  let sectionMask = $derived(blendMask(blendWidth));

  let radial = $derived(effectState["radial-fade"]);
  let tilt = $derived(effectState["3d-tilt"]);
  let blend = $derived(effectState["section-blend"]);
  let pose = $derived(perspectivePose(tiltSettings, compact.current, tilt.frame));
  let radialCode = $derived.by(() => {
    if (!radial.active) return "mask-image: none;";
    if (radial.layout === "edge")
      return `mask-image: ${radialEdgeMask};\nmask-composite: intersect;`;
    return `mask-image: ${radialLayerMask};`;
  });
  let tiltCode = $derived(
    `.tilt-stage { container-type: inline-size; perspective: ${pose.depth}; }\n.tilt-rig { transform-style: preserve-3d; transform: ${tilt.tilted ? pose.transform : "none"}; }\n.tilt-stage .operations-board { mask-image: ${tilt.fade ? perspectiveFade : "none"}; }`,
  );
  let blendCode = $derived(
    blend.active
      ? `clip-path: none;\nmask-image: ${sectionMask};`
      : "clip-path: inset(50% 0 0);\nmask-image: none;",
  );
  let effectCode = $derived({
    "radial-fade": radialCode,
    "3d-tilt": tiltCode,
    "section-blend": blendCode,
  });

  onMount(() => {
    let disposed = false;
    let unmount;
    const initialHash = location.hash;

    import("./component-lab/mount.jsx")
      .then(({ mountPreviews }) => {
        if (disposed) return;
        unmount = mountPreviews(gallery, (id, settings) => {
          effectState[id] = settings;
        });
        if (location.hash === initialHash && initialHash) {
          const target = document.getElementById(initialHash.slice(1));
          if (target && gallery.contains(target)) target.scrollIntoView();
        }
      })
      .catch((error) => {
        if (disposed) return;
        console.error(error);
        failed = true;
      });

    return () => {
      disposed = true;
      unmount?.();
    };
  });
</script>

<div
  class="gallery"
  data-component-lab
  bind:this={gallery}
  style:--lab-radial-mask={radialLayerMask}
  style:--lab-edge-mask={radialEdgeMask}
  style:--lab-perspective={pose.depth}
  style:--lab-transform={pose.transform}
  style:--lab-tilt-badge-depth={pose.badgeDepth}
  style:--lab-perspective-fade={perspectiveFade}
  style:--lab-blend-mask={sectionMask}
>
  {#if failed}
    <p role="alert">
      The interactive previews could not load. Refresh to try again.
    </p>
  {:else}
    {#each previews as { id, demo, title } (id)}
      <section {id} aria-labelledby={id + "-title"}>
        <h2 id={id + "-title"}>{title}</h2>
        <lab-preview data-lab-preview={demo}>
          {#if effectCode[demo]}
            <div class="demo-settings" slot="effect-settings">
              {#if demo === "radial-fade"}
                {#if radial.layout === "edge"}
                  <Slider
                    id="edge-solid-area"
                    label="Solid area"
                    min={6}
                    max={85}
                    unit="%"
                    bind:value={edgeArea}
                    disabled={!radial.active}
                  />
                {:else}
                  <Slider
                    id="radial-solid-area"
                    label="Solid area"
                    max={52}
                    unit="%"
                    bind:value={() => solidArea, (value) => (radialArea = value)}
                    disabled={!radial.active}
                  />
                {/if}
              {:else if demo === "3d-tilt"}
                <div class="pose-controls">
                  {#each poseControls as group (group.label)}
                    <fieldset disabled={!tilt.tilted}>
                      <legend>{group.label}</legend>
                      <div class="pose-axes">
                        {#each group.axes as axis (axis.key)}
                          <Slider
                            id={"tilt-" + axis.key}
                            label={axis.label}
                            min={axis.min}
                            max={axis.max}
                            unit={group.unit}
                            bind:value={tiltSettings[axis.key]}
                          />
                        {/each}
                      </div>
                    </fieldset>
                  {/each}
                </div>
              {:else if demo === "section-blend"}
                <Slider
                  id="blend-width"
                  label="Blend width"
                  unit="%"
                  bind:value={blendWidth}
                  disabled={!blend.active}
                />
              {/if}
              <Code text={effectCode[demo]} />
            </div>
          {/if}
        </lab-preview>
      </section>
    {/each}
  {/if}
</div>

<style>
  .gallery {
    --gallery-width: min(1160px, calc(100vw - 40px));
    width: var(--gallery-width);
    margin-inline: calc((100% - var(--gallery-width)) / 2);
  }

  .gallery:has(.pose-controls:focus-within) {
    --lab-tilt-transition: 0ms;
  }

  section {
    padding-block: 28px;
  }

  h2,
  p {
    max-width: 680px;
    margin-inline: auto;
  }

  .demo-settings {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    align-items: start;
    gap: 16px 24px;
    margin-top: 16px;
  }

  .pose-controls {
    display: grid;
    gap: 12px;
  }

  .pose-controls fieldset {
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
  }

  .pose-controls legend {
    margin-bottom: 4px;
    padding: 0;
    color: var(--muted);
    font-size: 12px;
    font-weight: 540;
  }

  .pose-axes {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 105px), 1fr));
    gap: 8px 12px;
  }

  .demo-settings :global(.snippet) {
    align-items: start;
    min-width: 0;
    margin: 0;
    background: var(--canvas);
    border-color: var(--line);
    color: var(--light);
  }

  .demo-settings :global(.snippet code) {
    min-width: 0;
    font-size: 12px;
    line-height: 1.55;
  }

  .demo-settings :global(.snippet button) {
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 0;
    background: var(--raised);
    border-color: var(--divider);
  }

  .demo-settings :global(.snippet button:hover) {
    background: var(--hover);
  }

  .demo-settings :global(.snippet button:focus-visible) {
    outline-color: var(--light);
  }

  .demo-settings :global(.snippet button.copied) {
    color: var(--success);
  }

  [data-lab-preview]:not([data-mounted]) > .demo-settings {
    display: none;
  }

  [data-lab-preview] {
    display: block;
    margin-top: 16px;
  }

  @media (max-width: 680px) {
    .gallery {
      --gallery-width: 100%;
    }

    .demo-settings {
      grid-template-columns: minmax(0, 1fr);
    }
  }
</style>
