/*
 * 华丽国风封面背景：金色星河 + 明月光晕下的水墨夜空。
 * Canvas 负责闪烁星辰、点点流萤、飘落樱花；
 * 月亮、祥云、远山由 CSS / SVG 绘制（见 _config.stellar.yml）。
 */
(function () {
  'use strict';
  var cv = document.getElementById('sc-ink');
  if (!cv) return;
  var ctx = cv.getContext('2d');
  var W = 0, H = 0, last = 0;
  var stars = [], petals = [], fireflies = [];

  function rnd(a, b) { return a + Math.random() * (b - a); }

  function init() {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;

    stars = [];
    var ns = Math.min(900, Math.floor(W * H / 2400));
    for (var i = 0; i < ns; i++) {
      stars.push({
        x: rnd(0, W), y: rnd(0, H * 0.82),
        r: rnd(0.3, 1.6), ph: rnd(0, 6.28), sp: rnd(0.008, 0.03),
        gold: Math.random() < 0.32
      });
    }

    petals = [];
    var np = Math.min(52, Math.floor(W / 26));
    for (var i = 0; i < np; i++) {
      petals.push({
        x: rnd(0, W), y: rnd(-H, H), s: rnd(0.6, 1.9),
        vy: rnd(0.25, 0.7), vx: rnd(-0.25, 0.25),
        rot: rnd(0, 6.28), vr: rnd(-0.02, 0.02),
        sw: rnd(0.004, 0.015), ph: rnd(0, 6.28)
      });
    }

    fireflies = [];
    for (var i = 0; i < 22; i++) {
      fireflies.push({
        x: rnd(0, W), y: rnd(H * 0.45, H),
        r: rnd(1, 2.6), ph: rnd(0, 6.28), sp: rnd(0.006, 0.02),
        vx: rnd(-0.18, 0.18), vy: rnd(-0.14, 0.14)
      });
    }
  }

  function drawStar(s, time) {
    var tw = 0.45 + 0.55 * Math.abs(Math.sin(time * s.sp + s.ph));
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, 6.283);
    ctx.fillStyle = s.gold
      ? 'rgba(255,224,152,' + (tw * 0.92) + ')'
      : 'rgba(236,243,255,' + (tw * 0.85) + ')';
    ctx.fill();
    if (s.r > 1.2) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * 3.2, 0, 6.283);
      ctx.fillStyle = s.gold
        ? 'rgba(255,210,130,' + (tw * 0.12) + ')'
        : 'rgba(200,220,255,' + (tw * 0.1) + ')';
      ctx.fill();
    }
  }

  function drawFirefly(f, time, dt) {
    f.x += f.vx * dt * 0.045; f.y += f.vy * dt * 0.045;
    if (f.x < -12) f.x = W + 12; if (f.x > W + 12) f.x = -12;
    if (f.y < H * 0.4) f.y = H; if (f.y > H + 12) f.y = H * 0.4;
    var glow = 0.4 + 0.6 * Math.abs(Math.sin(time * f.sp + f.ph));
    var g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 9);
    g.addColorStop(0, 'rgba(255,232,150,' + (glow * 0.9) + ')');
    g.addColorStop(0.3, 'rgba(255,200,90,' + (glow * 0.32) + ')');
    g.addColorStop(1, 'rgba(255,190,80,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 9, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 0.7, 0, 6.283);
    ctx.fillStyle = 'rgba(255,250,215,' + glow + ')'; ctx.fill();
  }

  function drawPetal(p, time, dt) {
    p.y += p.vy * dt * 0.06;
    p.x += (p.vx + Math.sin(time * 0.001 + p.ph) * p.sw * 10) * dt * 0.06;
    p.rot += p.vr * dt * 0.06;
    if (p.y > H + 20) { p.y = -20; p.x = rnd(0, W); }
    ctx.save();
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.globalAlpha = 0.78;
    var g = ctx.createLinearGradient(-6 * p.s, -4 * p.s, 6 * p.s, 6 * p.s);
    g.addColorStop(0, 'rgba(255,228,238,0.96)');
    g.addColorStop(1, 'rgba(232,146,173,0.88)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -5 * p.s);
    ctx.bezierCurveTo(5 * p.s, -4 * p.s, 5 * p.s, 4 * p.s, 0, 6 * p.s);
    ctx.bezierCurveTo(-5 * p.s, 4 * p.s, -5 * p.s, -4 * p.s, 0, -5 * p.s);
    ctx.fill();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function frame(time) {
    if (!document.getElementById('stellar-cover')) return;
    var dt = Math.min(50, time - last); last = time;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < stars.length; i++) drawStar(stars[i], time);
    for (var i = 0; i < fireflies.length; i++) drawFirefly(fireflies[i], time, dt);
    for (var i = 0; i < petals.length; i++) drawPetal(petals[i], time, dt);
    requestAnimationFrame(frame);
  }

  addEventListener('resize', init);
  init();
  requestAnimationFrame(frame);
})();
