import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { Toast, Tooltip } from "@base-ui/react";
import { actions, blocks } from "./controls.jsx";
import { display, navigation, overlays, ToastStack } from "./patterns.jsx";
import { effects } from "./effects.jsx";
import { LabPortalContainer } from "./portal.jsx";
import sliderStyles from "../slider.css?inline";
import themeStyles from "./theme.css?inline";
import labStyles from "./lab.css?inline";
import effectStyles from "./effects.css?inline";

const [buttons, ...otherActions] = actions;
const [login, ...inputBlocks] = blocks;
const featured = [login, buttons, ...inputBlocks];
const components = [...otherActions, ...navigation, ...overlays, ...display];
const effectsById = new Map(effects.map((effect) => [effect.id, effect]));

function BentoGrid({ label, items, renderDemo = (Demo) => <Demo /> }) {
  return (
    <section className="bento-grid" aria-label={label}>
      {items.map(({ id, name, Demo, size = "sample" }) => (
        <article
          key={name}
          id={id ?? name.toLowerCase().replaceAll(" ", "-")}
          className={`bento-card bento-${size} highlight-edge`}
          aria-label={name}
        >
          {renderDemo(Demo)}
        </article>
      ))}
    </section>
  );
}

function ComponentGallery() {
  return (
    <Toast.Provider timeout={3600}>
      <Tooltip.Provider delay={250}>
        <div className="bento-layout">
          <BentoGrid label="Buttons and form blocks" items={featured} />
          <BentoGrid label="Component examples" items={components} />
        </div>
        <ToastStack />
      </Tooltip.Provider>
    </Toast.Provider>
  );
}

export function mountPreviews(container, onEffectChange) {
  const styles = new CSSStyleSheet();
  styles.replaceSync([themeStyles, labStyles, effectStyles, sliderStyles].join("\n"));
  const mounts = Array.from(container.querySelectorAll("[data-lab-preview]"), (host) => {
    const shadow = host.attachShadow({ mode: "open" });
    shadow.adoptedStyleSheets = [styles];
    const outlet = document.createElement("div");
    shadow.append(outlet);
    host.dataset.mounted = "";
    return { root: createRoot(outlet), shadow, name: host.getAttribute("data-lab-preview") };
  });

  flushSync(() => {
    for (const { name, root, shadow } of mounts) {
      const effect = effectsById.get(name);
      root.render(
        <LabPortalContainer.Provider value={shadow}>
          {effect ? (
            <div className="bento-layout">
              <BentoGrid
                label={effect.name}
                items={[effect]}
                renderDemo={(Demo) => (
                  <>
                    <Demo onEffectChange={(settings) => onEffectChange(name, settings)} />
                    <slot name="effect-settings" />
                  </>
                )}
              />
            </div>
          ) : (
            <ComponentGallery />
          )}
        </LabPortalContainer.Provider>,
      );
    }
  });

  return () => {
    for (const { root } of mounts) root.unmount();
  };
}
