const colors = ["#813947", "#d37789", "#e8a3b5", "#d7a356", "#f2a93b", "#9db17c"];
const random = (min, max) => min + Math.random() * (max - min);

export function celebrate(section, from) {
  section.querySelector(".celebration")?.remove();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const box = section.getBoundingClientRect();
  const originX = from.left + from.width / 2 - box.left;
  const originY = from.top + from.height / 2 - box.top;
  const clearLeft = from.left - box.left - 12;
  const clearRight = from.right - box.left + 12;
  const clearTop = from.top - box.top - 12;
  const clearBottom = from.bottom - box.top + 12;
  const layer = document.createElement("div");
  layer.className = "celebration";
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = `--ox:${originX}px;--oy:${originY}px`;

  const columns = box.width < 380 ? 10 : 12;
  const rows = 11;
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = (column + random(.25, .75)) * box.width / columns;
      const y = (row + random(.25, .75)) * box.height / rows;
      if (x > clearLeft && x < clearRight && y > clearTop && y < clearBottom) continue;

      const piece = document.createElement("span");
      const flake = document.createElement("span");
      piece.className = "confetti-piece";
      flake.className = "confetti-float";
      piece.style.cssText = [
        `--x:${x - originX}px`, `--y:${y - originY}px`, `--turn:${random(-540, 540)}deg`,
        `--color:${colors[Math.floor(random(0, colors.length))]}`, `--size:${random(7, 12)}px`,
        `--delay:${random(0, .12)}s`, `--drift:${random(6, 11) * (column % 2 ? 1 : -1)}px`,
        `--bob:${random(5, 9)}px`, `--float-time:${random(2.8, 4.8)}s`,
        `--rest:${random(.56, .87)}`,
      ].join(";");
      piece.append(flake);
      layer.append(piece);
    }
  }

  section.append(layer);
  navigator.vibrate?.([18, 40, 26]);
}
