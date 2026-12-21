export const perspectiveFade =
  "radial-gradient(ellipse 120% 115% at 13% 12%, black 28%, rgb(0 0 0 / 92%) 48%, rgb(0 0 0 / 48%) 72%, transparent 99%)";

export function layeredMask(solidArea, compact) {
  if (compact) {
    return `radial-gradient(ellipse 125% 62% at 3% 2%, black ${solidArea}%, rgb(0 0 0 / 75%) ${solidArea + 30}%, transparent 98%)`;
  }
  return `radial-gradient(ellipse 120% 104% at 2% 5%, black ${solidArea}%, rgb(0 0 0 / 92%) ${solidArea + 20}%, rgb(0 0 0 / 48%) ${solidArea + 43}%, transparent 98%)`;
}

export function edgeMask(solidArea) {
  return `linear-gradient(to right, black ${solidArea}%, transparent 98%),\n  linear-gradient(to bottom, black ${solidArea - 6}%, transparent 97%)`;
}

export function perspectivePose(angle, compact) {
  const depth = compact ? 850 : 1100;
  const offsetX = compact ? "0%" : "clamp(0px, 100cqw - 975px, 6%)";
  const scale = compact ? 0.81 : 0.91;
  return {
    depth: `${depth}px`,
    transform: `translate3d(${offsetX}, 5%, 34px) rotateZ(-4deg) rotateX(${angle}deg) rotateY(15deg) scale(${scale})`,
  };
}

export function blendMask(width) {
  const start = 50 - width / 2;
  const end = 50 + width / 2;
  return `linear-gradient(to bottom, transparent ${start}%, black ${end}%)`;
}
