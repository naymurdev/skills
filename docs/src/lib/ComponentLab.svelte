<script>
  import { onMount } from "svelte";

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

  let gallery;
  let failed = $state(false);

  onMount(() => {
    let disposed = false;
    let unmount;
    const initialHash = location.hash;

    import("./component-lab/mount.jsx")
      .then(({ mountPreviews }) => {
        if (disposed) return;
        unmount = mountPreviews(gallery);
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

<div class="gallery" bind:this={gallery}>
  {#if failed}
    <p role="alert">The interactive previews could not load. Refresh to try again.</p>
  {:else}
    {#each previews as { id, demo, title } (id)}
      <section {id} aria-labelledby={id + "-title"}>
        <h2 id={id + "-title"}>{title}</h2>
        <div data-lab-preview={demo}></div>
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

  section {
    padding-block: 28px;
  }

  h2, p {
    max-width: 680px;
    margin-inline: auto;
  }

  [data-lab-preview] {
    margin-top: 16px;
  }

  @media (max-width: 680px) {
    .gallery {
      --gallery-width: 100%;
    }
  }
</style>
