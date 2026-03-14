const FPS = 60;
const LOOP_SECONDS = 8;
const TOTAL = FPS * LOOP_SECONDS;
const N = 14;
const sharks = [];

function setup() {
  createCanvas(900, 900);
  frameRate(FPS);
  noStroke();
  for (let i = 0; i < N; i++) sharks.push(makeShark());
}

function draw() {
  const t = (frameCount % TOTAL) / TOTAL;
  background(8, 26, 40);
  drawWater();
  drawParticles(t);
  sharks.sort((a, b) => a.depth - b.depth);
  for (const s of sharks) drawShark(s, t);
}

function drawWater() {
  for (let y = 0; y < height; y++) {
    const n = y / height;
    stroke(lerpColor(color(14, 40, 60), color(4, 12, 22), n));
    line(0, y, width, y);
  }
}

function drawParticles(t) {
  noStroke();
  for (let i = 0; i < 220; i++) {
    const x = (i * 53 + t * 900) % width;
    const y = (i * 97 + t * 230) % height;
    fill(130, 168, 180, 20);
    circle(x, y, 2);
  }
}

function makeShark() {
  return {
    depth: random(),
    xPhase: random(),
    yPhase: random(),
    yBase: random(height * 0.15, height * 0.88),
    xCycles: random([1, 2]),
    yCycles: random([1, 2, 3]),
    dir: random() < 0.5 ? 1 : -1,
    len: random(140, 240),
    tall: random(38, 68)
  };
}

function drawShark(s, t) {
  const travel = (t * s.xCycles + s.xPhase) % 1;
  const margin = 280;
  const span = width + margin * 2;
  const x = s.dir === 1 ? -margin + travel * span : width + margin - travel * span;
  const y = s.yBase + 22 * sin(TWO_PI * (t * s.yCycles + s.yPhase));
  const wobble = 0.12 * sin(TWO_PI * (t * 2 + s.yPhase));
  const k = map(s.depth, 0, 1, 45, 120);

  push();
  translate(x, y);
  rotate((s.dir === 1 ? 0 : PI) + wobble);
  scale(lerp(0.5, 1.1, s.depth));
  fill(k, k + 10, k + 16, 240);

  ellipse(0, 0, s.len, s.tall);
  ellipse(s.len * 0.24, -s.tall * 0.04, s.len * 0.58, s.tall * 0.62);

  beginShape();
  vertex(-s.len * 0.5, 0);
  vertex(-s.len * 0.92, -s.tall * 0.26);
  vertex(-s.len * 0.85, 0);
  vertex(-s.len * 0.92, s.tall * 0.26);
  endShape(CLOSE);

  beginShape();
  vertex(-s.len * 0.03, -s.tall * 0.45);
  vertex(s.len * 0.1, -s.tall * 1.25);
  vertex(s.len * 0.24, -s.tall * 0.36);
  endShape(CLOSE);

  beginShape();
  vertex(-s.len * 0.1, s.tall * 0.25);
  vertex(s.len * 0.05, s.tall * 0.68);
  vertex(s.len * 0.12, s.tall * 0.2);
  endShape(CLOSE);

  beginShape();
  vertex(s.len * 0.14, s.tall * 0.2);
  vertex(s.len * 0.3, s.tall * 0.62);
  vertex(s.len * 0.36, s.tall * 0.17);
  endShape(CLOSE);
  pop();
}
