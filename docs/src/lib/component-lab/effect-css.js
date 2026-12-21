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

function fitPerspectiveScale(frame, rotation, translation, depth, badgeDepth, maxScale) {
  const { width, height, rig, badge } = frame;
  const inset = 8;
  const centerX = rig.width / 2;
  const centerY = rig.height / 2;
  const originX = rig.left + centerX + translation.x - width / 2;
  const originY = rig.top + centerY + translation.y - height / 2;
  const corners = [
    { left: 0, top: 0, width: rig.width, height: rig.height, z: 0 },
    { ...badge, z: badgeDepth },
  ].flatMap(({ left, top, width, height, z }) => [
    [left, top, z],
    [left + width, top, z],
    [left, top + height, z],
    [left + width, top + height, z],
  ]);

  const fits = (scale) => corners.every(([x, y, z]) => {
    const point = rotation.transformPoint({
      x: (x - centerX) * scale,
      y: (y - centerY) * scale,
      z,
    });
    const zoom = depth / (depth - translation.z - point.z);
    return zoom > 0 &&
      Math.abs((originX + point.x) * zoom) <= width / 2 - inset &&
      Math.abs((originY + point.y) * zoom) <= height / 2 - inset;
  });

  if (fits(maxScale)) return maxScale;

  let lower = 0;
  let upper = maxScale;
  for (let step = 0; step < 12; step++) {
    const scale = (lower + upper) / 2;
    if (fits(scale)) lower = scale;
    else upper = scale;
  }
  return Math.floor(lower * 1000) / 1000;
}

export function perspectivePose({ rotationX, rotationY, rotationZ, offsetX, offsetY }, compact, frame) {
  const depth = compact ? 850 : 1100;
  const rigDepth = 34;
  const badgeDepth = compact ? 32 : 56;
  const positionX = compact
    ? `${offsetX}%`
    : `calc(clamp(0px, 100cqw - 975px, 6%) + ${offsetX}%)`;
  const positionY = 5 + offsetY;
  let scale = compact ? 0.81 : 0.91;

  if (frame?.width && frame?.height) {
    const framingX = compact
      ? 0
      : Math.min(Math.max(0, frame.contentWidth - 975), frame.rig.width * 0.06);
    const translation = {
      x: framingX + frame.rig.width * offsetX / 100,
      y: frame.rig.height * positionY / 100,
      z: rigDepth,
    };
    const rotation = new DOMMatrix()
      .rotate(0, 0, rotationZ)
      .rotate(rotationX, 0, 0)
      .rotate(0, rotationY, 0);
    scale = fitPerspectiveScale(frame, rotation, translation, depth, badgeDepth, scale);
  }

  return {
    depth: `${depth}px`,
    badgeDepth: `${badgeDepth}px`,
    transform: `translate3d(${positionX}, ${positionY}%, ${rigDepth}px) rotateZ(${rotationZ}deg) rotateX(${rotationX}deg) rotateY(${rotationY}deg) scale(${scale})`,
  };
}

export function blendMask(width) {
  const start = 50 - width / 2;
  const end = 50 + width / 2;
  return `linear-gradient(to bottom, transparent ${start}%, black ${end}%)`;
}
