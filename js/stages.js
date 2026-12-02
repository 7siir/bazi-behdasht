/* =========================================================
   THE 12 INTERACTIVE HYGIENE STAGES (MOBILE-FIRST + REAL OBJECTS)
   ========================================================= */
const STAGES = [
  /* 1. HAND WASHING */
  {
    shortName: 'شستن دست‌ها',
    icon: '🧼',
    title: 'مرحله ۱: شستن دست‌ها',
    instruction: 'صابون صورتی رو روی دست‌ها بکش تا همه میکروب‌ها کف‌آلود بشن!',
    init(box, bar) {
      let mode = 'soap';
      let cleanedGerms = 0;
      const totalGerms = 8;
      let rinsed = 0;
      const rinseNeeded = 16;

      box.innerHTML = `
        <svg viewBox="0 0 600 360" style="width:100%;height:100%;pointer-events:none;">
          <ellipse cx="300" cy="330" rx="250" ry="60" fill="#d9f4ff"/>
          <g transform="translate(115, 90)">
            <rect x="35" y="95" width="90" height="95" rx="35" fill="#ffe1c6" stroke="#f0b892" stroke-width="4"/>
            <rect x="20" y="55" width="22" height="65" rx="11" fill="#ffe1c6" stroke="#f0b892" stroke-width="3" transform="rotate(-18 31 85)"/>
            <rect x="44" y="25" width="22" height="80" rx="11" fill="#ffe1c6" stroke="#f0b892" stroke-width="3"/>
            <rect x="70" y="15" width="22" height="88" rx="11" fill="#ffe1c6" stroke="#f0b892" stroke-width="3"/>
            <rect x="96" y="26" width="22" height="78" rx="11" fill="#ffe1c6" stroke="#f0b892" stroke-width="3"/>
            <rect x="118" y="48" width="20" height="64" rx="10" fill="#ffe1c6" stroke="#f0b892" stroke-width="3" transform="rotate(14 128 80)"/>
          </g>
          <g transform="translate(330, 90)">
            <rect x="35" y="95" width="90" height="95" rx="35" fill="#ffe1c6" stroke="#f0b892" stroke-width="4"/>
            <rect x="118" y="55" width="22" height="65" rx="11" fill="#ffe1c6" stroke="#f0b892" stroke-width="3" transform="rotate(18 129 85)"/>
            <rect x="94" y="25" width="22" height="80" rx="11" fill="#ffe1c6" stroke="#f0b892" stroke-width="3"/>
            <rect x="68" y="15" width="22" height="88" rx="11" fill="#ffe1c6" stroke="#f0b892" stroke-width="3"/>
            <rect x="42" y="26" width="22" height="78" rx="11" fill="#ffe1c6" stroke="#f0b892" stroke-width="3"/>
            <rect x="22" y="48" width="20" height="64" rx="10" fill="#ffe1c6" stroke="#f0b892" stroke-width="3" transform="rotate(-14 32 80)"/>
          </g>
        </svg>
        <div class="tool-cursor" id="handTool" style="left:50%;top:50%;">${OBJ.soap()}</div>
      `;

      const germCoords = [[27,42],[35,58],[24,62],[39,40],[63,40],[71,56],[60,64],[74,42]];
      const germs = [];
      germCoords.forEach(([px, py], i) => {
        const g = document.createElement('div');
        g.className = 'germ';
        g.textContent = i % 2 === 0 ? '🦠' : '👾';
        g.style.left = px + '%';
        g.style.top = py + '%';
        box.appendChild(g);
        germs.push(g);
      });

      bar.innerHTML = `
        <button class="tool-btn active" id="soapBtn"><span class="btn-svg-icon">${OBJ.soap()}</span> صابون بزن</button>
        <button class="tool-btn" id="waterBtn" disabled style="opacity:0.5;"><span class="btn-svg-icon">${OBJ.shower()}</span> آبکشی کن</button>
      `;

      const toolEl = document.getElementById('handTool');
      const soapBtn = document.getElementById('soapBtn');
      const waterBtn = document.getElementById('waterBtn');

      soapBtn.onclick = () => {
        SoundFX.click();
        mode = 'soap';
        toolEl.innerHTML = OBJ.soap();
        soapBtn.classList.add('active');
        waterBtn.classList.remove('active');
      };
      waterBtn.onclick = () => {
        if (waterBtn.disabled) return;
        SoundFX.splash();
        mode = 'water';
        toolEl.innerHTML = OBJ.shower();
        waterBtn.classList.add('active');
        waterBtn.classList.remove('pulse');
        soapBtn.classList.remove('active');
        document.getElementById('stageInstruction').textContent = 'عالیه! حالا با دوش آب همه کف‌ها رو بشور! 💧';
      };

      let dragging = false, lastFx = 0;
      function handleMove(e) {
        if (!dragging && e.type !== 'pointerdown') return;
        const { x, y } = getBoxCoords(e, box);
        toolEl.style.left = x + 'px';
        toolEl.style.top = y + 'px';
        const now = Date.now();
        if (mode === 'soap') {
          if (now - lastFx > 90) { spawnBubble(x, y); lastFx = now; }
          germs.forEach(g => {
            if (g.classList.contains('cleaned')) return;
            const gr = g.getBoundingClientRect(), br = box.getBoundingClientRect();
            const gx = gr.left - br.left + gr.width / 2, gy = gr.top - br.top + gr.height / 2;
            if (Math.hypot(x - gx, y - gy) < 48) {
              g.classList.add('cleaned');
              cleanedGerms++;
              SoundFX.pop();
              spawnSparkle(gx, gy, '🫧');
              addScore(10, gx, gy);
              setStageMeter((cleanedGerms / totalGerms) * 65);
              if (cleanedGerms === totalGerms) {
                waterBtn.disabled = false;
                waterBtn.style.opacity = '1';
                waterBtn.classList.add('pulse');
                document.getElementById('stageInstruction').textContent = 'آفرین! حالا روی دکمه «آبکشی کن» بزن!';
                SoundFX.sparkle();
              }
            }
          });
        } else {
          if (now - lastFx > 75) {
            spawnSparkle(x, y, '💧');
            SoundFX.brush();
            rinsed++;
            lastFx = now;
            setStageMeter(65 + (rinsed / rinseNeeded) * 35);
            if (rinsed >= rinseNeeded) {
              setStageMeter(100);
              showStageComplete('🙌✨', 'آفرین {name}!', 'دست‌هات برق افتادن! قبل از غذا و بعد از بازی همیشه دست‌هات رو ۲۰ ثانیه با صابون بشور.');
            }
          }
        }
      }
      box.onpointerdown = (e) => { dragging = true; handleMove(e); };
      box.onpointermove = handleMove;
      window.onpointerup = () => { dragging = false; };
    }
  },

  /* 2. BRUSHING TEETH (TOOTHPASTE + TOOTHBRUSH) */
  {
    shortName: 'مسواک زدن',
    icon: '🪥',
    title: 'مرحله ۲: مسواک و خمیر دندان',
    instruction: 'اول روی تیوپ خمیر دندان بزن، بعد همه دندان‌ها رو مسواک بزن!',
    init(box, bar) {
      let hasPaste = false, cleaned = 0;
      const totalSpots = 10;

      box.innerHTML = `
        <svg viewBox="0 0 600 360" style="width:100%;height:100%;pointer-events:none;">
          <rect x="85" y="55" width="430" height="250" rx="120" fill="#ff6b9d" stroke="#e03e7d" stroke-width="10"/>
          <rect x="115" y="85" width="370" height="190" rx="90" fill="#7a1b3d"/>
          <ellipse cx="300" cy="255" rx="110" ry="38" fill="#ff85a2"/>
          <g fill="#ffffff" stroke="#e2e8f0" stroke-width="3">
            <rect x="140" y="92" width="52" height="58" rx="14"/>
            <rect x="196" y="92" width="52" height="62" rx="14"/>
            <rect x="252" y="92" width="46" height="64" rx="14"/>
            <rect x="302" y="92" width="46" height="64" rx="14"/>
            <rect x="352" y="92" width="52" height="62" rx="14"/>
            <rect x="408" y="92" width="52" height="58" rx="14"/>
          </g>
          <g fill="#ffffff" stroke="#e2e8f0" stroke-width="3">
            <rect x="155" y="206" width="50" height="54" rx="14"/>
            <rect x="210" y="204" width="50" height="58" rx="14"/>
            <rect x="265" y="204" width="70" height="58" rx="14"/>
            <rect x="340" y="204" width="50" height="58" rx="14"/>
            <rect x="395" y="206" width="50" height="54" rx="14"/>
          </g>
        </svg>
        <button class="real-prop-btn" id="toothpasteProp" style="right:14px;bottom:14px;">
          <div style="width:76px;height:54px;">${OBJ.toothpaste()}</div>
          <span>خمیر دندان بزن!</span>
        </button>
        <div class="tool-cursor" id="brushTool" style="left:28%;top:52%;width:110px;height:95px;">
          ${OBJ.toothbrush(false)}
        </div>
      `;

      const spotsCoords = [[26,31],[36,33],[45,33],[54,33],[63,33],[72,31],[30,63],[41,63],[52,63],[67,63]];
      const spots = [];
      spotsCoords.forEach(([px, py], i) => {
        const s = document.createElement('div');
        s.className = 'germ';
        s.textContent = i % 3 === 0 ? '👾' : '🟡';
        s.style.left = px + '%';
        s.style.top = py + '%';
        s.style.fontSize = '1.55rem';
        box.appendChild(s);
        spots.push(s);
      });

      bar.innerHTML = `
        <button class="tool-btn pulse" id="applyPasteBtn"><span class="btn-svg-icon">${OBJ.toothpaste()}</span> زدن خمیر دندان</button>
        <button class="tool-btn" id="brushModeBtn" disabled style="opacity:0.5;"><span class="btn-svg-icon">${OBJ.toothbrush(true)}</span> مسواک زدن</button>
      `;

      const toolEl = document.getElementById('brushTool');
      const pasteProp = document.getElementById('toothpasteProp');
      const applyPasteBtn = document.getElementById('applyPasteBtn');
      const brushModeBtn = document.getElementById('brushModeBtn');

      function applyToothpaste() {
        if (hasPaste) return;
        hasPaste = true;
        SoundFX.squish();
        toolEl.innerHTML = OBJ.toothbrush(true);
        pasteProp.remove();
        applyPasteBtn.classList.remove('pulse');
        applyPasteBtn.disabled = true;
        applyPasteBtn.style.opacity = '0.55';
        brushModeBtn.disabled = false;
        brushModeBtn.style.opacity = '1';
        brushModeBtn.classList.add('active');
        addScore(20, 180, 140);
        setStageMeter(15);
        document.getElementById('stageInstruction').textContent = 'عالیه! حالا مسواک رو روی همه دندان‌ها بکش!';
      }

      pasteProp.onclick = (e) => { e.stopPropagation(); applyToothpaste(); };
      applyPasteBtn.onclick = applyToothpaste;

      let dragging = false, lastFx = 0;
      function move(e) {
        if (!dragging && e.type !== 'pointerdown') return;
        const { x, y } = getBoxCoords(e, box);
        toolEl.style.left = x + 'px';
        toolEl.style.top = y + 'px';
        if (!hasPaste) {
          if (e.type === 'pointerdown') SoundFX.oops();
          return;
        }
        const now = Date.now();
        if (now - lastFx > 110) { spawnBubble(x, y); SoundFX.brush(); lastFx = now; }
        spots.forEach(sp => {
          if (sp.classList.contains('cleaned')) return;
          const sr = sp.getBoundingClientRect(), br = box.getBoundingClientRect();
          const sx = sr.left - br.left + sr.width / 2, sy = sr.top - br.top + sr.height / 2;
          if (Math.hypot(x - sx, y - sy) < 46) {
            sp.classList.add('cleaned');
            cleaned++;
            SoundFX.sparkle();
            spawnSparkle(sx, sy, '✨');
            addScore(10, sx, sy);
            setStageMeter(15 + (cleaned / totalSpots) * 85);
            if (cleaned >= totalSpots) {
              setStageMeter(100);
              showStageComplete('😁✨', 'دندان‌های الماسی، {name}!', 'صبح و شب با مسواک و خمیر دندان، دندان‌هات رو تمیز کن!');
            }
          }
        });
      }
      box.onpointerdown = (e) => { dragging = true; move(e); };
      box.onpointermove = move;
      window.onpointerup = () => { dragging = false; };
    }
  },

  /* 3. DENTAL FLOSSING (DRAG ACROSS SCREEN!) */
  {
    shortName: 'نخ دندان',
    icon: '🧵',
    title: 'مرحله ۳: نخ دندان کشیدن',
    instruction: 'انگشتت رو روی صفحه بکش تا نخ دندان همه خرده غذاهای بین دندان‌ها رو پاک کنه!',
    init(box, bar) {
      let cleaned = 0;
      const totalBits = 6;

      box.innerHTML = `
        <svg viewBox="0 0 600 360" style="width:100%;height:100%;pointer-events:none;">
          <rect x="85" y="75" width="430" height="210" rx="100" fill="#ff85a2" stroke="#e03e7d" stroke-width="8"/>
          <rect x="115" y="102" width="370" height="156" rx="75" fill="#7a1b3d"/>
          <g fill="#ffffff" stroke="#e2e8f0" stroke-width="3">
            <rect x="135" y="112" width="60" height="136" rx="18"/>
            <rect x="205" y="112" width="60" height="136" rx="18"/>
            <rect x="275" y="112" width="60" height="136" rx="18"/>
            <rect x="345" y="112" width="60" height="136" rx="18"/>
            <rect x="415" y="112" width="55" height="136" rx="18"/>
          </g>
        </svg>
        <div class="tool-cursor" id="flossTool" style="left:50%;top:22%;">${OBJ.floss()}</div>
      `;

      const bitCoords = [
        [33, 38], [45, 52], [56, 39], [68, 54], [33, 58], [56, 60]
      ];
      const bitIcons = ['🥬', '🍫', '🌽', '🍓', '🥬', '🍫'];
      const bits = [];
      bitCoords.forEach(([px, py], i) => {
        const el = document.createElement('div');
        el.className = 'germ';
        el.style.cssText = `left:${px}%;top:${py}%;background:#fff3b0;border:2.5px solid #ff9f1c;border-radius:50%;width:40px;height:40px;font-size:1.35rem;display:flex;align-items:center;justify-content:center;pointer-events:none;`;
        el.textContent = bitIcons[i];
        box.appendChild(el);
        bits.push(el);
      });

      bar.innerHTML = `<div class="tool-btn active" style="cursor:default;"><span class="btn-svg-icon">${OBJ.floss()}</span> نخ دندان رو روی دندان‌ها بکش!</div>`;

      const flossEl = document.getElementById('flossTool');
      let dragging = false, lastFx = 0;

      function move(e) {
        if (!dragging && e.type !== 'pointerdown') return;
        const { x, y } = getBoxCoords(e, box);
        flossEl.style.left = x + 'px';
        flossEl.style.top = y + 'px';

        const now = Date.now();
        if (now - lastFx > 120) {
          SoundFX.brush();
          lastFx = now;
        }

        bits.forEach(bit => {
          if (bit.classList.contains('cleaned')) return;
          const r = bit.getBoundingClientRect(), br = box.getBoundingClientRect();
          const cx = r.left - br.left + r.width / 2, cy = r.top - br.top + r.height / 2;
          if (Math.hypot(x - cx, y - cy) < 52) {
            bit.classList.add('cleaned');
            cleaned++;
            SoundFX.sparkle();
            spawnSparkle(cx, cy, '✨');
            addScore(15, cx, cy);
            setStageMeter((cleaned / totalBits) * 100);
            if (cleaned >= totalBits) {
              setTimeout(() => showStageComplete('🦷✨', 'عالی بود {name}!', 'نخ دندان با کمک مامان و بابا خرده غذاهای بین دندان‌ها رو پاک می‌کنه!'), 450);
            }
          }
        });
      }

      box.onpointerdown = (e) => { dragging = true; move(e); };
      box.onpointermove = move;
      window.onpointerup = () => { dragging = false; };
    }
  },

  /* 4. MORNING FACE WASH (NEW!) */
  {
    shortName: 'شستن صورت',
    icon: '💦',
    title: 'مرحله ۴: شستن صورت صبحگاهی',
    instruction: 'آب خنک رو روی صورت خواب‌آلود بکش و بعد با حوله نرم خشکش کن!',
    init(box, bar) {
      let mode = 'water', cleaned = 0, dried = 0;
      const totalDrops = 6, dryNeeded = 12;

      box.innerHTML = `
        <div id="faceGirlWrap" style="width:215px;height:230px;margin:20px auto 0;pointer-events:none;">
          ${getGirlSVG(Game.style, 'sad', false, false)}
        </div>
        <div class="tool-cursor" id="faceTool" style="left:22%;top:48%;">${OBJ.waterSpray()}</div>
      `;

      const sleepCoords = [[38,34],[58,34],[42,46],[54,46],[48,28],[48,54]];
      const sleeps = [];
      sleepCoords.forEach(([px, py]) => {
        const s = document.createElement('div');
        s.className = 'germ';
        s.textContent = '💤';
        s.style.left = px + '%';
        s.style.top = py + '%';
        box.appendChild(s);
        sleeps.push(s);
      });

      bar.innerHTML = `
        <button class="tool-btn active" id="faceWaterBtn"><span class="btn-svg-icon">${OBJ.waterSpray()}</span> شستن با آب</button>
        <button class="tool-btn" id="faceTowelBtn" disabled style="opacity:0.5;"><span class="btn-svg-icon">${OBJ.towel()}</span> خشک کردن با حوله</button>
      `;

      const toolEl = document.getElementById('faceTool');
      const faceWaterBtn = document.getElementById('faceWaterBtn');
      const faceTowelBtn = document.getElementById('faceTowelBtn');

      faceTowelBtn.onclick = () => {
        if (faceTowelBtn.disabled) return;
        SoundFX.click();
        mode = 'towel';
        toolEl.innerHTML = OBJ.towel();
        faceTowelBtn.classList.add('active');
        faceTowelBtn.classList.remove('pulse');
        faceWaterBtn.classList.remove('active');
        document.getElementById('stageInstruction').textContent = 'حالا با حوله صورتی صورتت رو خشک کن! 🩷';
      };

      let dragging = false, lastFx = 0;
      function move(e) {
        if (!dragging && e.type !== 'pointerdown') return;
        const { x, y } = getBoxCoords(e, box);
        toolEl.style.left = x + 'px';
        toolEl.style.top = y + 'px';
        const now = Date.now();
        if (mode === 'water') {
          if (now - lastFx > 95) { spawnSparkle(x, y, '💧'); lastFx = now; }
          sleeps.forEach(s => {
            if (s.classList.contains('cleaned')) return;
            const sr = s.getBoundingClientRect(), br = box.getBoundingClientRect();
            const sx = sr.left - br.left + sr.width / 2, sy = sr.top - br.top + sr.height / 2;
            if (Math.hypot(x - sx, y - sy) < 48) {
              s.classList.add('cleaned');
              cleaned++;
              SoundFX.splash();
              addScore(12, sx, sy);
              setStageMeter((cleaned / totalDrops) * 65);
              if (cleaned >= totalDrops) {
                document.getElementById('faceGirlWrap').innerHTML = getGirlSVG(Game.style, 'happy', false, false);
                faceTowelBtn.disabled = false;
                faceTowelBtn.style.opacity = '1';
                faceTowelBtn.classList.add('pulse');
                document.getElementById('stageInstruction').textContent = 'سرحال شدی! حالا روی دکمه «خشک کردن با حوله» بزن!';
              }
            }
          });
        } else {
          if (now - lastFx > 85) {
            spawnSparkle(x, y, '✨');
            SoundFX.brush();
            dried++;
            lastFx = now;
            setStageMeter(65 + (dried / dryNeeded) * 35);
            if (dried >= dryNeeded) {
              setStageMeter(100);
              showStageComplete('☀️😊', 'صبح بخیر {name} سرحال!', 'شستن صورت هر صبح و خشک کردن با حوله شخصی باعث شادابی و تمیزی می‌شه!');
            }
          }
        }
      }
      box.onpointerdown = (e) => { dragging = true; move(e); };
      box.onpointermove = move;
      window.onpointerup = () => { dragging = false; };
    }
  },

  /* 5. COMBING HAIR (REALISTIC COMB + CLIPS) */
  {
    shortName: 'شانه زدن مو',
    icon: '🪮',
    title: 'مرحله ۵: شانه زدن و مرتب کردن موها',
    instruction: 'شانه صورتی واقعی رو روی گره‌ها و برگ‌های توی مو بکش و بعد گل‌سر بزن!',
    init(box, bar) {
      let cleaned = 0, clipsAdded = false;
      const totalTangles = 7;

      box.innerHTML = `
        <div id="hairGirlWrap" style="width:225px;height:240px;margin:18px auto 0;pointer-events:none;">
          ${getGirlSVG(Game.style, 'sad', false, true)}
        </div>
        <div class="tool-cursor" id="combTool" style="left:22%;top:50%;width:115px;height:95px;">
          ${OBJ.comb()}
        </div>
      `;

      const tangleCoords = [[34,32],[42,20],[52,18],[62,28],[66,44],[31,46],[50,27]];
      const tangleIcons = ['➰','🍂','➰','🌿','➰','🍂','➰'];
      const tangles = [];
      tangleCoords.forEach(([px, py], i) => {
        const t = document.createElement('div');
        t.className = 'germ';
        t.textContent = tangleIcons[i];
        t.style.left = px + '%';
        t.style.top = py + '%';
        box.appendChild(t);
        tangles.push(t);
      });

      bar.innerHTML = `
        <button class="tool-btn active" id="combBtn"><span class="btn-svg-icon">${OBJ.comb()}</span> شانه زدن موها</button>
        <button class="tool-btn" id="clipBtn" disabled style="opacity:0.5;"><span class="btn-svg-icon">${OBJ.hairClip()}</span> زدن گل‌سر</button>
      `;

      const toolEl = document.getElementById('combTool');
      const clipBtn = document.getElementById('clipBtn');
      let dragging = false, lastFx = 0;

      function move(e) {
        if (clipsAdded) return;
        if (!dragging && e.type !== 'pointerdown') return;
        const { x, y } = getBoxCoords(e, box);
        toolEl.style.left = x + 'px';
        toolEl.style.top = y + 'px';
        const now = Date.now();
        if (now - lastFx > 130) { SoundFX.brush(); lastFx = now; }
        tangles.forEach(t => {
          if (t.classList.contains('cleaned')) return;
          const tr = t.getBoundingClientRect(), br = box.getBoundingClientRect();
          const tx = tr.left - br.left + tr.width / 2, ty = tr.top - br.top + tr.height / 2;
          if (Math.hypot(x - tx, y - ty) < 50) {
            t.classList.add('cleaned');
            cleaned++;
            SoundFX.pop();
            spawnSparkle(tx, ty, '🌸');
            addScore(12, tx, ty);
            setStageMeter((cleaned / totalTangles) * 80);
            if (cleaned >= totalTangles) {
              document.getElementById('hairGirlWrap').innerHTML = getGirlSVG(Game.style, 'happy', false, false);
              clipBtn.disabled = false;
              clipBtn.style.opacity = '1';
              clipBtn.classList.add('pulse');
              document.getElementById('stageInstruction').textContent = 'واو چه موهای صافی! حالا روی دکمه «زدن گل‌سر» بزن!';
              SoundFX.sparkle();
            }
          }
        });
      }

      clipBtn.onclick = () => {
        if (clipBtn.disabled || clipsAdded) return;
        clipsAdded = true;
        SoundFX.sparkle();
        const c1 = document.createElement('div');
        c1.innerHTML = OBJ.hairClip();
        c1.style.cssText = 'position:absolute;left:32%;top:22%;width:48px;height:48px;animation:bounceHero 1.5s infinite;pointer-events:none;';
        const c2 = document.createElement('div');
        c2.innerHTML = OBJ.hairClip();
        c2.style.cssText = 'position:absolute;left:58%;top:22%;width:48px;height:48px;animation:bounceHero 1.5s infinite;pointer-events:none;';
        box.appendChild(c1);
        box.appendChild(c2);
        addScore(20, 200, 100);
        setStageMeter(100);
        setTimeout(() => showStageComplete('🎀✨', 'چه خوشگل شدی {name}!', 'شانه زدن هر روز موها باعث می‌شه همیشه مرتب، تمیز و شاداب باشی!'), 750);
      };

      box.onpointerdown = (e) => { dragging = true; move(e); };
      box.onpointermove = move;
      window.onpointerup = () => { dragging = false; };
    }
  },

  /* 6. TRIMMING NAILS (DRAG CLIPPER ONTO EACH NAIL TO CUT!) */
  {
    shortName: 'کوتاه کردن ناخن',
    icon: '✂️',
    title: 'مرحله ۶: کوتاه کردن ناخن‌ها',
    instruction: 'ناخن‌گیر رو روی هر ناخن بلند بکش تا خودش ناخن‌ها رو کوتاه و تمیز کنه!',
    init(box, bar) {
      let trimmed = 0;
      const totalNails = 5;

      box.innerHTML = `
        <svg viewBox="0 0 600 360" style="width:100%;height:100%;pointer-events:none;">
          <rect x="195" y="180" width="210" height="170" rx="65" fill="#ffe1c6" stroke="#f0b892" stroke-width="5"/>
          <rect x="125" y="150" width="44" height="105" rx="22" fill="#ffe1c6" stroke="#f0b892" stroke-width="4" transform="rotate(-24 147 200)"/>
          <rect x="195" y="72" width="44" height="135" rx="22" fill="#ffe1c6" stroke="#f0b892" stroke-width="4"/>
          <rect x="268" y="48" width="46" height="150" rx="23" fill="#ffe1c6" stroke="#f0b892" stroke-width="4"/>
          <rect x="342" y="72" width="44" height="135" rx="22" fill="#ffe1c6" stroke="#f0b892" stroke-width="4"/>
          <rect x="410" y="115" width="40" height="115" rx="20" fill="#ffe1c6" stroke="#f0b892" stroke-width="4" transform="rotate(14 430 172)"/>
        </svg>
        <div class="tool-cursor" id="clipperTool" style="left:50%;top:72%;width:102px;height:92px;">
          ${OBJ.nailClipper()}
        </div>
      `;

      const nailPositions = [
        { left: '20%', top: '38%' },
        { left: '33%', top: '18%' },
        { left: '45%', top: '11%' },
        { left: '58%', top: '18%' },
        { left: '70%', top: '29%' }
      ];

      const nails = [];
      nailPositions.forEach((pos) => {
        const nail = document.createElement('div');
        nail.className = 'interactive-spot';
        nail.style.cssText = `
          left:${pos.left}; top:${pos.top};
          width:40px; height:44px; border-radius:20px 20px 10px 10px;
          background:linear-gradient(180deg, #b8a38c 0%, #fff0f5 55%);
          border:3px solid #d4a373; font-size:1.15rem; display:flex; align-items:flex-start; justify-content:center;
          padding-top:2px; box-shadow:0 4px 10px rgba(0,0,0,0.12); pointer-events:none;
          transition: all 0.22s ease;
        `;
        nail.innerHTML = '🦠';
        box.appendChild(nail);
        nails.push(nail);
      });

      bar.innerHTML = `<div class="tool-btn active" style="cursor:default;"><span class="btn-svg-icon">${OBJ.nailClipper()}</span> ناخن‌گیر رو روی هر ۵ تا ناخن بکش!</div>`;

      const clipperEl = document.getElementById('clipperTool');
      let dragging = false;

      function move(e) {
        if (!dragging && e.type !== 'pointerdown') return;
        const { x, y } = getBoxCoords(e, box);
        clipperEl.style.left = x + 'px';
        clipperEl.style.top = y + 'px';

        nails.forEach(nail => {
          if (nail.dataset.done) return;
          const rect = nail.getBoundingClientRect(), br = box.getBoundingClientRect();
          const cx = rect.left - br.left + rect.width / 2;
          const cy = rect.top - br.top + rect.height / 2;
          if (Math.hypot(x - cx, y - cy) < 48) {
            nail.dataset.done = '1';
            SoundFX.snip();
            clipperEl.classList.add('snip-anim');
            setTimeout(() => clipperEl.classList.remove('snip-anim'), 160);

            nail.style.height = '22px';
            nail.style.marginTop = '20px';
            nail.style.background = '#ffd6e7';
            nail.style.borderColor = '#ff85b3';
            nail.innerHTML = '✨';
            trimmed++;
            spawnSparkle(cx, cy, '✨');
            addScore(18, cx, cy);
            setStageMeter((trimmed / totalNails) * 100);
            if (trimmed === totalNails) {
              setTimeout(() => showStageComplete('💅✨', 'آفرین {name} باسلیقه!', 'زیر ناخن‌های بلند میکروب جمع می‌شه؛ همیشه با کمک مامان و بابا ناخن‌هات رو کوتاه کن!'), 500);
            }
          }
        });
      }

      box.onpointerdown = (e) => { dragging = true; move(e); };
      box.onpointermove = move;
      window.onpointerup = () => { dragging = false; };
    }
  },

  /* 7. BUBBLE BATH */
  {
    shortName: 'حمام کردن',
    icon: '🛁',
    title: 'مرحله ۷: حمام کردن و شامپو',
    instruction: 'اسفنج کف‌آلود رو روی لکه‌های بازی بکش و بعد دوش آب گرم رو باز کن!',
    init(box, bar) {
      let mode = 'sponge', cleaned = 0, showerCount = 0;
      const totalDirt = 7, showerNeeded = 14;

      box.innerHTML = `
        <div style="position:relative;width:100%;height:100%;pointer-events:none;">
          <div style="width:195px;height:205px;margin:10px auto 0;">
            ${getGirlSVG(Game.style, 'happy', false, false)}
          </div>
          <div style="position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:90%;max-width:380px;height:102px;background:linear-gradient(180deg,#ffffff,#d8f3ff);border:5px solid #72c8f0;border-radius:30px 30px 90px 90px;display:flex;align-items:center;justify-content:center;gap:20px;">
            <span style="font-size:1.8rem;">🫧</span>
            <div style="width:62px;height:62px;">${OBJ.rubberDuck()}</div>
            <span style="font-size:1.8rem;">🫧</span>
          </div>
        </div>
        <div class="tool-cursor" id="bathTool" style="left:22%;top:45%;">${OBJ.sponge()}</div>
      `;

      const dirtCoords = [[43,22],[52,19],[48,34],[40,39],[56,38],[46,48],[53,52]];
      const dirts = [];
      dirtCoords.forEach(([px, py]) => {
        const d = document.createElement('div');
        d.className = 'germ';
        d.textContent = '🟤';
        d.style.left = px + '%';
        d.style.top = py + '%';
        d.style.fontSize = '1.5rem';
        box.appendChild(d);
        dirts.push(d);
      });

      bar.innerHTML = `
        <button class="tool-btn active" id="spongeBtn"><span class="btn-svg-icon">${OBJ.sponge()}</span> اسفنج و شامپو</button>
        <button class="tool-btn" id="showerBtn" disabled style="opacity:0.5;"><span class="btn-svg-icon">${OBJ.shower()}</span> دوش آب گرم</button>
      `;

      const toolEl = document.getElementById('bathTool');
      const spongeBtn = document.getElementById('spongeBtn');
      const showerBtn = document.getElementById('showerBtn');

      showerBtn.onclick = () => {
        if (showerBtn.disabled) return;
        SoundFX.splash();
        mode = 'shower';
        toolEl.innerHTML = OBJ.shower();
        showerBtn.classList.add('active');
        showerBtn.classList.remove('pulse');
        spongeBtn.classList.remove('active');
        document.getElementById('stageInstruction').textContent = 'حالا دوش آب رو حرکت بده تا همه کف‌ها شسته بشن! 💦';
      };

      let dragging = false, lastFx = 0;
      function move(e) {
        if (!dragging && e.type !== 'pointerdown') return;
        const { x, y } = getBoxCoords(e, box);
        toolEl.style.left = x + 'px';
        toolEl.style.top = y + 'px';
        const now = Date.now();
        if (mode === 'sponge') {
          if (now - lastFx > 95) { spawnBubble(x, y); lastFx = now; }
          dirts.forEach(d => {
            if (d.classList.contains('cleaned')) return;
            const dr = d.getBoundingClientRect(), br = box.getBoundingClientRect();
            const dx = dr.left - br.left + dr.width / 2, dy = dr.top - br.top + dr.height / 2;
            if (Math.hypot(x - dx, y - dy) < 50) {
              d.classList.add('cleaned');
              cleaned++;
              SoundFX.pop();
              spawnSparkle(dx, dy, '🫧');
              addScore(12, dx, dy);
              setStageMeter((cleaned / totalDirt) * 65);
              if (cleaned >= totalDirt) {
                showerBtn.disabled = false;
                showerBtn.style.opacity = '1';
                showerBtn.classList.add('pulse');
                document.getElementById('stageInstruction').textContent = 'آفرین! حالا روی دکمه «دوش آب گرم» بزن!';
                SoundFX.sparkle();
              }
            }
          });
        } else {
          if (now - lastFx > 80) {
            spawnSparkle(x, y, '💧');
            SoundFX.brush();
            showerCount++;
            lastFx = now;
            setStageMeter(65 + (showerCount / showerNeeded) * 35);
            if (showerCount >= showerNeeded) {
              setStageMeter(100);
              showStageComplete('🛁🌈', 'بوی گل می‌دی {name}!', 'حمام کردن منظم بدن رو تمیز، خوشبو و پرانرژی نگه می‌داره!');
            }
          }
        }
      }
      box.onpointerdown = (e) => { dragging = true; move(e); };
      box.onpointermove = move;
      window.onpointerup = () => { dragging = false; };
    }
  },

  /* 8. CLEAN CLOTHES AFTER BATH (NEW!) */
  {
    shortName: 'لباس تمیز',
    icon: '👗',
    title: 'مرحله ۸: پوشیدن لباس تمیز',
    instruction: 'بعد از حمام کدوم لباس رو بپوشیم؟ لباس تمیز و خوشبو رو انتخاب کن!',
    init(box, bar) {
      let step = 1;
      function render() {
        if (step === 1) {
          box.innerHTML = `
            <div style="width:140px;height:148px;margin:6px auto 4px;">${getGirlSVG(Game.style, 'happy')}</div>
            <div style="display:flex;gap:14px;justify-content:center;margin-top:8px;">
              <button class="choice-card" id="optClean">
                <span class="prop-icon">${OBJ.cleanDress()}</span>
                <span>لباس تمیز و اتوکشیده</span>
              </button>
              <button class="choice-card" id="optDirty">
                <span class="prop-icon">${OBJ.dirtyDress()}</span>
                <span>لباس کثیف دیروز</span>
              </button>
            </div>
          `;
          document.getElementById('optClean').onclick = () => {
            SoundFX.sparkle();
            addScore(45, 180, 140);
            setStageMeter(50);
            step = 2;
            render();
          };
          document.getElementById('optDirty').onclick = () => {
            SoundFX.oops();
            document.getElementById('stageInstruction').textContent = 'اوه نه! بعد از حمام باید لباس تمیز بپوشیم!';
          };
        } else {
          document.getElementById('stageInstruction').textContent = 'عالیه! حالا لباس‌های کثیف رو کجا بذاریم؟';
          box.innerHTML = `
            <div style="width:100px;height:100px;margin:18px auto 8px;animation:bounceHero 1.5s infinite;">${OBJ.dirtyDress()}</div>
            <div style="display:flex;gap:14px;justify-content:center;margin-top:12px;">
              <button class="choice-card" id="optLaundry">
                <span class="prop-icon" style="font-size:2.8rem;">🧺</span>
                <span>توی سبد لباسشویی</span>
              </button>
              <button class="choice-card" id="optBed">
                <span class="prop-icon" style="font-size:2.8rem;">🛏️</span>
                <span>روی تختخواب</span>
              </button>
            </div>
          `;
          document.getElementById('optLaundry').onclick = () => {
            SoundFX.sparkle();
            addScore(45, 180, 140);
            setStageMeter(100);
            showStageComplete('👗✨', 'آفرین {name} مرتب!', 'پوشیدن لباس تمیز بعد از حمام و گذاشتن لباس کثیف در سبد لباسشویی نشانه تمیزی توئه!');
          };
          document.getElementById('optBed').onclick = () => {
            SoundFX.oops();
            document.getElementById('stageInstruction').textContent = 'اوه نه! لباس کثیف نباید روی تخت بمونه؛ بذارش توی سبد لباسشویی 🧺';
          };
        }
      }
      render();
    }
  },

  /* 9. WASHING FRUITS BEFORE EATING (NEW!) */
  {
    shortName: 'شستن میوه‌ها',
    icon: '🍎',
    title: 'مرحله ۹: شستن میوه‌ها قبل از خوردن',
    instruction: 'آب خنک رو روی میوه‌ها بکش تا گرد و خاک و میکروب‌هاشون پاک بشه!',
    init(box, bar) {
      let cleaned = 0;
      const totalGerms = 6;

      box.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:center;gap:16px;height:100%;font-size:4.4rem;pointer-events:none;padding-bottom:20px;">
          <span>🍎</span><span>🍓</span><span>🍇</span>
        </div>
        <div style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);width:78%;height:48px;background:linear-gradient(180deg,#ffbe0b,#e09f3e);border-radius:10px 10px 35px 35px;border:3px solid #bc6c25;pointer-events:none;"></div>
        <div class="tool-cursor" id="fruitTool" style="left:22%;top:28%;">${OBJ.waterSpray()}</div>
      `;

      const coords = [[22,42],[28,54],[46,40],[52,55],[70,42],[74,54]];
      const germs = [];
      coords.forEach(([px, py], i) => {
        const g = document.createElement('div');
        g.className = 'germ';
        g.textContent = i % 2 === 0 ? '🦠' : '🟤';
        g.style.left = px + '%';
        g.style.top = py + '%';
        g.style.fontSize = '1.5rem';
        box.appendChild(g);
        germs.push(g);
      });

      bar.innerHTML = `<div class="tool-btn active" style="cursor:default;"><span class="btn-svg-icon">${OBJ.waterSpray()}</span> آب رو روی سیب، توت‌فرنگی و انگور بکش!</div>`;

      const toolEl = document.getElementById('fruitTool');
      let dragging = false, lastFx = 0;
      function move(e) {
        if (!dragging && e.type !== 'pointerdown') return;
        const { x, y } = getBoxCoords(e, box);
        toolEl.style.left = x + 'px';
        toolEl.style.top = y + 'px';
        const now = Date.now();
        if (now - lastFx > 90) { spawnSparkle(x, y, '💧'); lastFx = now; }
        germs.forEach(g => {
          if (g.classList.contains('cleaned')) return;
          const gr = g.getBoundingClientRect(), br = box.getBoundingClientRect();
          const gx = gr.left - br.left + gr.width / 2, gy = gr.top - br.top + gr.height / 2;
          if (Math.hypot(x - gx, y - gy) < 48) {
            g.classList.add('cleaned');
            cleaned++;
            SoundFX.splash();
            spawnSparkle(gx, gy, '✨');
            addScore(15, gx, gy);
            setStageMeter((cleaned / totalGerms) * 100);
            if (cleaned >= totalGerms) {
              setTimeout(() => showStageComplete('🍓✨', 'نوش جان {name}!', 'قبل از خوردن هر میوه و سبزی، حتماً باید اون رو خوب با آب بشوریم تا سالم بمونیم!'), 450);
            }
          }
        });
      }
      box.onpointerdown = (e) => { dragging = true; move(e); };
      box.onpointermove = move;
      window.onpointerup = () => { dragging = false; };
    }
  },

  /* 10. CLEANING SHOES & TIDYING UP (NEW!) */
  {
    shortName: 'تمیزی کفش و اتاق',
    icon: '👟',
    title: 'مرحله ۱۰: تمیز کردن کفش‌ها',
    instruction: 'برس کفش واقعی رو روی گِل‌های کفش بکش تا کفش‌هات برق بیفتن!',
    init(box, bar) {
      let cleaned = 0;
      const totalMud = 6;

      box.innerHTML = `
        <svg viewBox="0 0 600 340" style="width:100%;height:100%;pointer-events:none;">
          <!-- Left cute pink sneaker -->
          <g transform="translate(80, 115)">
            <path d="M25 100 Q30 35 90 35 L145 35 Q185 35 205 95 L205 118 L20 118 Z" fill="#ff7eb3" stroke="#c2185b" stroke-width="5"/>
            <rect x="18" y="108" width="190" height="22" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
            <line x1="95" y1="50" x2="125" y2="50" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
            <line x1="100" y1="66" x2="132" y2="66" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
          </g>
          <!-- Right cute pink sneaker -->
          <g transform="translate(310, 115)">
            <path d="M25 100 Q30 35 90 35 L145 35 Q185 35 205 95 L205 118 L20 118 Z" fill="#ff7eb3" stroke="#c2185b" stroke-width="5"/>
            <rect x="18" y="108" width="190" height="22" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
            <line x1="95" y1="50" x2="125" y2="50" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
            <line x1="100" y1="66" x2="132" y2="66" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
          </g>
        </svg>
        <div class="tool-cursor" id="shoeTool" style="left:50%;top:28%;">${OBJ.shoeBrush()}</div>
      `;

      const mudCoords = [[22,52],[33,60],[40,48],[60,52],[72,60],[78,48]];
      const muds = [];
      mudCoords.forEach(([px, py]) => {
        const m = document.createElement('div');
        m.className = 'germ';
        m.textContent = '🟤';
        m.style.left = px + '%';
        m.style.top = py + '%';
        m.style.fontSize = '1.7rem';
        box.appendChild(m);
        muds.push(m);
      });

      bar.innerHTML = `<div class="tool-btn active" style="cursor:default;"><span class="btn-svg-icon">${OBJ.shoeBrush()}</span> برس رو روی گِل‌های کفش بکش!</div>`;

      const toolEl = document.getElementById('shoeTool');
      let dragging = false, lastFx = 0;
      function move(e) {
        if (!dragging && e.type !== 'pointerdown') return;
        const { x, y } = getBoxCoords(e, box);
        toolEl.style.left = x + 'px';
        toolEl.style.top = y + 'px';
        const now = Date.now();
        if (now - lastFx > 120) { SoundFX.brush(); lastFx = now; }
        muds.forEach(m => {
          if (m.classList.contains('cleaned')) return;
          const mr = m.getBoundingClientRect(), br = box.getBoundingClientRect();
          const mx = mr.left - br.left + mr.width / 2, my = mr.top - br.top + mr.height / 2;
          if (Math.hypot(x - mx, y - my) < 48) {
            m.classList.add('cleaned');
            cleaned++;
            SoundFX.sparkle();
            spawnSparkle(mx, my, '✨');
            addScore(15, mx, my);
            setStageMeter((cleaned / totalMud) * 100);
            if (cleaned >= totalMud) {
              setTimeout(() => showStageComplete('👟✨', 'کفش‌هات برق افتادن {name}!', 'تمیز نگه داشتن کفش و وسایل شخصی نشون می‌ده چقدر منظم و باسلیقه‌ای!'), 450);
            }
          }
        });
      }
      box.onpointerdown = (e) => { dragging = true; move(e); };
      box.onpointermove = move;
      window.onpointerup = () => { dragging = false; };
    }
  },

  /* 11. WEARING A MASK */
  {
    shortName: 'زدن ماسک',
    icon: '😷',
    title: 'مرحله ۱۱: زدن ماسک محافظ',
    instruction: 'ماسک صورتی رو بکش و بذار روی بینی و دهان تا سپر محافظ روشن بشه!',
    init(box, bar) {
      let maskPlaced = false;

      box.innerHTML = `
        <div class="shield-ring" id="maskShield"></div>
        <div id="maskGirlWrap" style="width:205px;height:220px;margin:24px auto 0;pointer-events:none;position:relative;z-index:5;">
          ${getGirlSVG(Game.style, 'sad', false, false)}
        </div>
        <div id="targetFaceZone" style="position:absolute;left:50%;top:53%;transform:translate(-50%,-50%);width:90px;height:62px;border:3px dashed #ff5fa2;border-radius:20px;z-index:8;pointer-events:none;background:rgba(255,95,162,0.08);"></div>
        <div id="draggableMask" style="position:absolute;right:14px;bottom:14px;width:100px;height:72px;cursor:grab;z-index:20;background:white;padding:8px;border-radius:22px;border:4px solid #ff85b3;box-shadow:0 8px 20px rgba(255,95,162,0.28);touch-action:none;display:flex;align-items:center;justify-content:center;">
          ${OBJ.mask()}
        </div>
      `;

      const germLocs = [[12,18],[15,70],[80,20],[78,60],[22,42]];
      const floatingGerms = [];
      germLocs.forEach(([px, py]) => {
        const g = document.createElement('div');
        g.className = 'germ';
        g.textContent = '🦠';
        g.style.left = px + '%';
        g.style.top = py + '%';
        g.style.transition = 'all 0.8s ease';
        box.appendChild(g);
        floatingGerms.push(g);
      });

      bar.innerHTML = `<button class="tool-btn pulse" id="quickMaskBtn"><span class="btn-svg-icon">${OBJ.mask()}</span> یا اینجا بزن تا ماسک رو بپوشه!</button>`;

      const maskEl = document.getElementById('draggableMask');
      const targetEl = document.getElementById('targetFaceZone');

      function activateMask() {
        if (maskPlaced) return;
        maskPlaced = true;
        maskEl.style.display = 'none';
        targetEl.style.display = 'none';
        document.getElementById('maskGirlWrap').innerHTML = getGirlSVG(Game.style, 'happy', true, false);
        document.getElementById('maskShield').classList.add('active');
        SoundFX.shield();
        addScore(80, 180, 140);
        setStageMeter(100);
        floatingGerms.forEach((g, idx) => {
          g.style.transform = `translate(${idx % 2 === 0 ? -160 : 160}px, -110px) scale(0)`;
          g.style.opacity = '0';
        });
        spawnSparkle(180, 140, '🛡️');
        setTimeout(() => showStageComplete('🛡️✨', 'سپر محافظ روشن شد، {name}!', 'وقتی سرما خوردیم یا جای شلوغ هستیم، زدن ماسک از خودمون و دوستامون محافظت می‌کنه!'), 1000);
      }

      document.getElementById('quickMaskBtn').onclick = activateMask;

      let dragging = false;
      maskEl.onpointerdown = () => { dragging = true; SoundFX.click(); };
      box.onpointermove = (e) => {
        if (!dragging || maskPlaced) return;
        const { x, y } = getBoxCoords(e, box);
        maskEl.style.right = 'auto';
        maskEl.style.bottom = 'auto';
        maskEl.style.left = (x - 50) + 'px';
        maskEl.style.top = (y - 36) + 'px';
        const tr = targetEl.getBoundingClientRect(), br = box.getBoundingClientRect();
        const tx = tr.left - br.left + tr.width / 2, ty = tr.top - br.top + tr.height / 2;
        if (Math.hypot(x - tx, y - ty) < 75) { dragging = false; activateMask(); }
      };
      window.onpointerup = () => { dragging = false; };
    }
  },

  /* 12. COUGH & SNEEZE ETIQUETTE */
  {
    shortName: 'آداب سرفه و عطسه',
    icon: '🤧',
    title: 'مرحله ۱۲: آداب سرفه و عطسه',
    instruction: 'می‌خواد عطسه کنه! چیکار کنه که میکروب‌ها پخش نشن؟',
    init(box, bar) {
      let step = 1;
      function renderStep() {
        if (step === 1) {
          document.getElementById('stageInstruction').textContent = 'قسمت ۱: می‌خواد عطسه کنه! زود جلوی دهانش چی بگیره؟';
          box.innerHTML = `
            <div style="width:135px;height:142px;margin:4px auto 0;">${getGirlSVG(Game.style, 'sneeze', false, false)}</div>
            <div style="font-weight:900;color:#e03e84;font-size:1.1rem;margin-bottom:6px;">آ... آ... چو! 🤧</div>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <button class="choice-card" id="optTissue"><span class="prop-icon">${OBJ.tissueBox()}</span><span>دستمال کاغذی</span></button>
              <button class="choice-card" id="optOpenAir"><span class="prop-icon" style="font-size:2.6rem;">💨</span><span>توی هوا عطسه کنه</span></button>
            </div>
          `;
          bar.innerHTML = '';
          document.getElementById('optTissue').onclick = () => { SoundFX.sparkle(); addScore(35, 160, 140); setStageMeter(35); step = 2; renderStep(); };
          document.getElementById('optOpenAir').onclick = () => { SoundFX.oops(); document.getElementById('stageInstruction').textContent = 'اوه نه! توی هوا میکروب‌ها پخش می‌شن! دستمال کاغذی رو انتخاب کن!'; };
        } else if (step === 2) {
          document.getElementById('stageInstruction').textContent = 'قسمت ۲: آفرین! حالا دستمال استفاده شده رو کجا بندازیم؟';
          box.innerHTML = `
            <div style="width:95px;height:85px;margin:18px auto 8px;animation:bounceHero 1.5s infinite;">${OBJ.tissueBox()}</div>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:12px;">
              <button class="choice-card" id="optTrash"><span class="prop-icon">${OBJ.trashBin()}</span><span>توی سطل زباله دردار</span></button>
              <button class="choice-card" id="optFloor"><span class="prop-icon" style="font-size:2.6rem;">🛋️</span><span>روی زمین یا مبل</span></button>
            </div>
          `;
          document.getElementById('optTrash').onclick = () => { SoundFX.sparkle(); addScore(35, 160, 140); setStageMeter(70); step = 3; renderStep(); };
          document.getElementById('optFloor').onclick = () => { SoundFX.oops(); document.getElementById('stageInstruction').textContent = 'اوه نه! دستمال کثیف باید بره توی سطل زباله دردار!'; };
        } else {
          document.getElementById('stageInstruction').textContent = 'قسمت ۳: اگه دستمال کنارت نبود و سرفه‌ت گرفت چیکار می‌کنی؟';
          box.innerHTML = `
            <div style="width:135px;height:142px;margin:4px auto 0;">${getGirlSVG(Game.style, 'sneeze', false, false)}</div>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:10px;">
              <button class="choice-card" id="optElbow"><span class="prop-icon" style="font-size:2.6rem;">💪</span><span>توی خم آرنج</span></button>
              <button class="choice-card" id="optPalm"><span class="prop-icon" style="font-size:2.6rem;">🖐️</span><span>توی کف دست</span></button>
            </div>
          `;
          document.getElementById('optElbow').onclick = () => {
            SoundFX.sparkle();
            addScore(40, 160, 140);
            setStageMeter(100);
            showStageComplete('🏆🌟', 'تو فوق‌العاده‌ای {name}!', 'موقع سرفه و عطسه همیشه از دستمال کاغذی یا خم آرنج استفاده کن تا همه سالم بمونن!');
          };
          document.getElementById('optPalm').onclick = () => { SoundFX.oops(); document.getElementById('stageInstruction').textContent = 'اگه توی کف دست سرفه کنیم دستمون پر میکروب می‌شه! خم آرنج بهترین راهه 💪'; };
        }
      }
      renderStep();
    }
  }
];
