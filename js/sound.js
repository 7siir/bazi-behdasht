/* =========================================================
   SOUND ENGINE (Web Audio API - 100% Offline) & CONFETTI
   ========================================================= */
const SoundFX = (() => {
  let ctx = null;
  let muted = false;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function playTone(freq, type = 'sine', duration = 0.15, vol = 0.15, delay = 0, slideTo = null) {
    if (muted) return;
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    toggle() { muted = !muted; return !muted; },
    isMuted() { return muted; },
    click() { playTone(580, 'sine', 0.08, 0.12, 0, 780); },
    pop() { playTone(350 + Math.random()*250, 'sine', 0.12, 0.16, 0, 880); },
    squish() {
      playTone(220, 'sine', 0.16, 0.15, 0, 520);
      playTone(440, 'triangle', 0.14, 0.12, 0.08, 760);
    },
    sparkle() {
      playTone(880, 'triangle', 0.12, 0.12, 0);
      playTone(1174, 'triangle', 0.14, 0.12, 0.06);
      playTone(1568, 'sine', 0.2, 0.1, 0.12);
    },
    brush() { playTone(260 + Math.random()*140, 'triangle', 0.07, 0.08, 0, 420); },
    snip() {
      playTone(1200, 'square', 0.04, 0.08, 0, 400);
      playTone(900, 'sine', 0.08, 0.1, 0.04, 1400);
    },
    splash() {
      for (let i = 0; i < 4; i++) {
        playTone(400 + i*140, 'sine', 0.1, 0.08, i*0.04, 260);
      }
    },
    shield() {
      playTone(523, 'sine', 0.18, 0.14, 0, 1046);
      playTone(784, 'triangle', 0.25, 0.12, 0.1, 1568);
    },
    oops() {
      playTone(300, 'sawtooth', 0.18, 0.09, 0, 180);
    },
    stageWin() {
      const notes = [523, 659, 784, 1046];
      notes.forEach((n, i) => playTone(n, 'triangle', 0.22, 0.16, i * 0.1));
    },
    fanfare() {
      const melody = [
        [523, 0], [659, 0.12], [784, 0.24], [1046, 0.36],
        [784, 0.52], [1046, 0.66], [1318, 0.82]
      ];
      melody.forEach(([n, t]) => playTone(n, 'triangle', 0.28, 0.16, t));
    }
  };
})();

const Confetti = (() => {
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let running = false;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function launch(count = 90) {
    const colors = ['#ff5fa2', '#ffd166', '#4cc9f0', '#9b6bff', '#38d39f', '#ff9f1c'];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        w: 8 + Math.random() * 8,
        h: 5 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 5,
        vy: 2.5 + Math.random() * 4.5,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 10
      });
    }
    if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter(p => p.y < canvas.height + 30);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (particles.length > 0) {
      requestAnimationFrame(loop);
    } else {
      running = false;
    }
  }

  return { launch };
})();
