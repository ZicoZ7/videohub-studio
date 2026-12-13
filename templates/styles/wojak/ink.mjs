export const ink = '#24221f';

export function pen(ctx) {
  function path(commands, fill, stroke = ink, line = 2.3) {
    const shape = new Path2D(commands);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(shape);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = line;
      ctx.stroke(shape);
    }
  }

  function oval(x, y, rx, ry, fill, stroke = ink, line = 2.3) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = line;
      ctx.stroke();
    }
  }

  function label(value, x, y, size = 22, align = 'center', color = ink) {
    ctx.fillStyle = color;
    ctx.font = `${size}px "Segoe Print", "Comic Sans MS", cursive`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(value, x, y);
  }

  return {path, oval, label};
}
