
function drawHeart(ctx, x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 30, size / 30);

  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.bezierCurveTo(-30, -10, -15, -30, 0, -12);
  ctx.bezierCurveTo(15, -30, 30, -10, 0, 10);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.restore();
}

function drawStar(ctx, x, y, size, color) {
  ctx.save();
  ctx.beginPath();

  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const radius = i % 2 === 0 ? size : size * 0.45;

    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;

    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }

  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function drawFlower(ctx, x, y, size, color) {
  ctx.save();

  for (let i = 0; i < 5; i++) {
    const angle = (Math.PI * 2 * i) / 5;

    ctx.beginPath();
    ctx.arc(
      x + Math.cos(angle) * size * 0.65,
      y + Math.sin(angle) * size * 0.65,
      size * 0.45,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = color;
    ctx.fill();
  }

  ctx.beginPath();
  ctx.arc(x, y, size * 0.4, 0, Math.PI * 2);
  ctx.fillStyle = "#FFE29A";
  ctx.fill();

  ctx.restore();
}

function drawBow(ctx, x, y, size, color) {
  ctx.save();

  ctx.fillStyle = color;

  ctx.beginPath();
  ctx.ellipse(
    x - size * 0.45,
    y,
    size * 0.5,
    size * 0.32,
    -0.5,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(
    x + size * 0.45,
    y,
    size * 0.5,
    size * 0.32,
    0.5,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x, y, size * 0.18, 0, Math.PI * 2);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();

  ctx.restore();
}

function drawCloud(ctx, x, y, size, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();

  ctx.arc(x, y, size * 0.35, 0, Math.PI * 2);
  ctx.arc(x + size * 0.35, y - size * 0.2, size * 0.42, 0, Math.PI * 2);
  ctx.arc(x + size * 0.75, y, size * 0.35, 0, Math.PI * 2);

  ctx.fill();
  ctx.restore();
}

function drawLeaf(ctx, x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.6);

  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.4, size, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.lineTo(0, size);
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.restore();
}

function drawDoodle(ctx, pattern, width, height, frame) {
  const positions = [
    [25, 110],
    [width - 25, 150],
    [25, 390],
    [width - 25, 520],
    [25, 720],
    [width - 25, 850],
  ];

  const types = {
    love: ["bow", "heart", "flower", "star", "heart", "bow"],
    sky: ["cloud", "star", "star", "cloud", "star", "cloud"],
    garden: ["flower", "leaf", "leaf", "flower", "leaf", "flower"],
    night: ["star", "heart", "star", "star", "heart", "star"],
    minimal: ["flower", "star", "heart", "flower", "star", "heart"],
  };

  const selected = types[pattern] || types.love;

  positions.forEach(([x, y], index) => {
    const type = selected[index];
    const color = index % 2 === 0
      ? frame.primary
      : frame.secondary;

    const size = 17 + (index % 3) * 4;

    if (type === "bow") {
      drawBow(ctx, x, y, size, color);
    }

    if (type === "heart") {
      drawHeart(ctx, x, y, size, color);
    }

    if (type === "flower") {
      drawFlower(ctx, x, y, size, color);
    }

    if (type === "star") {
      drawStar(ctx, x, y, size, color);
    }

    if (type === "cloud") {
      drawCloud(ctx, x - 20, y, size, color);
    }

    if (type === "leaf") {
      drawLeaf(ctx, x, y, size, color);
    }
  });
}

// Menggambar ilustrasi emoji sebagai dekorasi tambahan
function drawCharacters(ctx, frame, character, width, height) {
  const emojis = [
    { emoji: frame.decorations[0], x: 85, y: 85 },
    { emoji: frame.decorations[1], x: width - 85, y: 85 },
    { emoji: character.emoji, x: width / 2, y: height - 60 },
    { emoji: frame.decorations[2], x: 85, y: height - 60 },
    { emoji: frame.decorations[3], x: width - 85, y: height - 60 },
  ];

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  emojis.forEach((item) => {
    ctx.font = "38px Arial";
    ctx.fillText(item.emoji, item.x, item.y);
  });

  ctx.restore();
}

export function drawFrame(ctx, frame, character, width, height) {
  ctx.fillStyle = frame.background;
  ctx.fillRect(0, 0, width, height);

  // Garis dekoratif luar
  ctx.strokeStyle = frame.primary;
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, width - 24, height - 24);

  // Garis dekoratif dalam
  ctx.strokeStyle = frame.secondary;
  ctx.lineWidth = 2;
  ctx.strokeRect(22, 22, width - 44, height - 44);

  drawDoodle(
    ctx,
    frame.pattern,
    width,
    height,
    frame
  );

  drawCharacters(
    ctx,
    frame,
    character,
    width,
    height
  );
}
