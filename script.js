const world = document.getElementById('world');
const cube = document.getElementById('cube');
const stage = document.getElementById('stage');
const planets = document.querySelectorAll('.planet');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let rx = -20, ry = 30, t = 0, drag = null;

// Sichqoncha yoki barmoq bilan aylantirish
stage.onpointerdown = e => { drag = e; stage.setPointerCapture(e.pointerId); };
stage.onpointerup = stage.onpointercancel = () => drag = null;
stage.onpointermove = e => {
  if (!drag) return;
  ry += (e.clientX - drag.clientX) * 0.5;
  rx -= (e.clientY - drag.clientY) * 0.5;
  drag = e;
};

// Yulduzlar
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];
function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  stars = Array.from({ length: 160 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    s: Math.random() * 2 + 0.3
  }));
}
addEventListener('resize', resize);
resize();

function animate() {
  if (!calm) { t += 0.015; if (!drag) ry += 0.25; }
  world.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  cube.style.transform = `rotateX(${t * 30}deg) rotateZ(${t * 20}deg)`;

  // Sayyoralar orbita bo'ylab yuradi va doim bizga qarab turadi
  const face = `rotateY(${-ry}deg) rotateX(${-rx}deg)`;
  const a = t, b = -t * 1.4, tilt = 55 * Math.PI / 180;
  const pos = [
    [150 * Math.cos(a), 0, 150 * Math.sin(a)],
    [115 * Math.cos(b) * Math.cos(tilt), 115 * Math.sin(b), -115 * Math.cos(b) * Math.sin(tilt)],
    [150 * Math.cos(a + 3), 0, 150 * Math.sin(a + 3)]
  ];
  planets.forEach((p, i) => {
    const [x, y, z] = pos[i];
    p.style.transform = `translate3d(${x}px,${y}px,${z}px) ${face}`;
  });

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  stars.forEach(s => {
    if (!calm) s.y = (s.y + s.s * 0.15) % canvas.height;
    ctx.globalAlpha = s.s / 2.3;
    ctx.fillRect(s.x, s.y, s.s, s.s);
  });
  requestAnimationFrame(animate);
}
animate();

// Kartalar sichqoncha tomonga egiladi
document.querySelectorAll('.card').forEach(card => {
  card.onpointermove = e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateY(${x * 20}deg) rotateX(${-y * 20}deg)`;
  };
  card.onpointerleave = () => card.style.transform = '';
});

// Rang almashtirish
const themes = [['#8b5cf6','#22d3ee','#f472b6'], ['#f97316','#facc15','#ef4444'], ['#10b981','#38bdf8','#a3e635']];
let n = 0;
document.getElementById('color').onclick = () => {
  n = (n + 1) % themes.length;
  ['--a','--b','--c'].forEach((v, i) => document.documentElement.style.setProperty(v, themes[n][i]));
};
