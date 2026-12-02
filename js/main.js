/* =========================================================
   MOBILE TOUCH GUARD + FULL REFRESH PERSISTENCE (localStorage)
   ========================================================= */
document.addEventListener('touchmove', (e) => {
  if (e.target.closest('#playBox') || e.target.tagName !== 'INPUT') {
    e.preventDefault();
  }
}, { passive: false });

const STORAGE_KEY = 'hygiene_hero_poyandegan_v6';

const Game = {
  screen: 'startScreen',
  playerName: '',
  style: 'pink',
  score: 0,
  stageIndex: 0,
  currentStageEarned: 0,
  stageScores: [],
  totalStages: STAGES.length,
  stageComplete: false,
  photoDataUrl: null,
  photoImg: null
};

const toFaDigits = (n) => String(n).replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);

/* ---------- SAVE & RESTORE STATE (REFRESH NEVER RESETS!) ---------- */
function saveState() {
  try {
    const payload = {
      screen: Game.screen,
      playerName: Game.playerName,
      style: Game.style,
      score: Game.score,
      stageIndex: Game.stageIndex,
      stageScores: Game.stageScores,
      photoDataUrl: Game.photoDataUrl
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {
    // If photo too large for quota, save without photo
    try {
      const fallback = {
        screen: Game.screen,
        playerName: Game.playerName,
        style: Game.style,
        score: Game.score,
        stageIndex: Game.stageIndex,
        stageScores: Game.stageScores,
        photoDataUrl: null
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    } catch (_) {}
  }
}

function clearSavedState() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
}

function compressImageFile(file, callback) {
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const size = Math.min(img.width, img.height);
      const sx = (img.width - size) / 2;
      const sy = (img.height - size) / 2;
      const c = document.createElement('canvas');
      c.width = 360;
      c.height = 360;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, sx, sy, size, size, 0, 0, 360, 360);
      callback(c.toDataURL('image/jpeg', 0.85));
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

/* ---------- PHOTO UPLOAD LOGIC (UPLOAD ONLY) ---------- */
const photoFrameEl = document.getElementById('photoFrame');
const photoImgEl = document.getElementById('capturedPhotoImg');
const placeholderEl = document.getElementById('photoPlaceholder');
const photoStatusEl = document.getElementById('photoStatus');
const uploadPhotoBtn = document.getElementById('uploadPhotoBtn');
const removePhotoBtn = document.getElementById('removePhotoBtn');
const photoFileInput = document.getElementById('photoFileInput');

function setChildPhoto(dataUrl, silent = false) {
  Game.photoDataUrl = dataUrl;
  const img = new Image();
  img.onload = () => {
    Game.photoImg = img;
    photoImgEl.src = dataUrl;
    photoImgEl.style.display = 'block';
    placeholderEl.style.display = 'none';
    uploadPhotoBtn.textContent = '🔄 تغییر عکس';
    removePhotoBtn.style.display = 'inline-block';
    photoStatusEl.textContent = '✅ عکس آپلود شد! روی هر دو صفحه تقدیرنامه چاپ می‌شه.';
    updateHudAvatar();
    if (Game.screen === 'finalScreen') drawBothCertificates();
    if (!silent) {
      SoundFX.sparkle();
      saveState();
    }
  };
  img.src = dataUrl;
}

function updateHudAvatar() {
  const avatarWrap = document.getElementById('hudAvatarWrap');
  if (Game.photoDataUrl) {
    avatarWrap.innerHTML = `<img src="${Game.photoDataUrl}" alt="${Game.playerName}">`;
  } else {
    avatarWrap.textContent = '👧🏻';
  }
}

function openFilePicker() {
  SoundFX.click();
  photoFileInput.click();
}

uploadPhotoBtn.onclick = openFilePicker;
photoFrameEl.onclick = openFilePicker;

photoFileInput.onchange = (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  compressImageFile(file, (compressedUrl) => setChildPhoto(compressedUrl, false));
  photoFileInput.value = '';
};

removePhotoBtn.onclick = () => {
  SoundFX.click();
  Game.photoDataUrl = null;
  Game.photoImg = null;
  photoImgEl.src = '';
  photoImgEl.style.display = 'none';
  placeholderEl.style.display = 'flex';
  uploadPhotoBtn.textContent = '📤 آپلود عکس';
  removePhotoBtn.style.display = 'none';
  photoStatusEl.textContent = 'عکس آپلود کن تا روی تقدیرنامه ۲ صفحه‌ای چاپ بشه (اختیاری)';
  updateHudAvatar();
  saveState();
};

/* ---------- SCORE & EFFECTS HELPERS ---------- */
function addScore(points, x = null, y = null) {
  Game.score += points;
  Game.currentStageEarned += points;
  const el = document.getElementById('hudScore');
  const pill = document.getElementById('scorePill');
  el.textContent = toFaDigits(Game.score);
  pill.classList.remove('pop');
  void pill.offsetWidth;
  pill.classList.add('pop');
  setTimeout(() => pill.classList.remove('pop'), 220);

  if (x !== null && y !== null) {
    const playBox = document.getElementById('playBox');
    const floater = document.createElement('div');
    floater.className = 'floating-score';
    floater.textContent = `+${toFaDigits(points)} 🌟`;
    floater.style.left = x + 'px';
    floater.style.top = y + 'px';
    playBox.appendChild(floater);
    setTimeout(() => floater.remove(), 850);
  }
}

function spawnSparkle(x, y, emoji = '✨') {
  const playBox = document.getElementById('playBox');
  const sp = document.createElement('div');
  sp.className = 'sparkle-fx';
  sp.textContent = emoji;
  sp.style.left = (x - 10) + 'px';
  sp.style.top = (y - 10) + 'px';
  playBox.appendChild(sp);
  setTimeout(() => sp.remove(), 850);
}

function spawnBubble(x, y) {
  const playBox = document.getElementById('playBox');
  const b = document.createElement('div');
  b.className = 'bubble-fx';
  const sz = 18 + Math.random() * 24;
  b.style.width = sz + 'px';
  b.style.height = sz + 'px';
  b.style.left = (x - sz/2) + 'px';
  b.style.top = (y - sz/2) + 'px';
  playBox.appendChild(b);
  setTimeout(() => b.remove(), 900);
}

function setStageMeter(percent) {
  const p = Math.min(100, Math.max(0, Math.round(percent)));
  document.getElementById('stageMeterFill').style.width = p + '%';
  document.getElementById('stageMeterText').textContent = toFaDigits(p) + '٪';
}

function showStageComplete(emoji, title, tip) {
  if (Game.stageComplete) return;
  Game.stageComplete = true;
  addScore(50); // stage completion bonus
  Game.stageScores[Game.stageIndex] = Game.currentStageEarned;
  saveState();

  SoundFX.stageWin();
  Confetti.launch(55);
  document.getElementById('overlayEmoji').textContent = emoji;
  document.getElementById('overlayTitle').textContent = title.replace('{name}', Game.playerName);
  document.getElementById('overlayStageScore').textContent = `🌟 امتیاز این مرحله: +${toFaDigits(Game.currentStageEarned)}`;
  document.getElementById('overlayTip').textContent = tip;
  document.getElementById('nextStageBtn').textContent =
    Game.stageIndex < Game.totalStages - 1 ? 'مرحله بعدی ⬅️' : 'دریافت تقدیرنامه ۲ صفحه‌ای 🏆';
  document.getElementById('stageOverlay').classList.add('show');
}

function getBoxCoords(e, box) {
  const rect = box.getBoundingClientRect();
  const pt = e.touches ? e.touches[0] : e;
  return { x: pt.clientX - rect.left, y: pt.clientY - rect.top };
}

function showScreen(id) {
  Game.screen = id;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  saveState();
}

function loadStage(idx) {
  Game.stageIndex = idx;
  Game.currentStageEarned = 0;
  Game.stageComplete = false;
  document.getElementById('stageOverlay').classList.remove('show');

  const stage = STAGES[idx];
  document.getElementById('hudStageLabel').textContent = `مرحله ${toFaDigits(idx + 1)} از ${toFaDigits(Game.totalStages)}`;
  document.getElementById('hudProgressFill').style.width = `${(idx / Game.totalStages) * 100}%`;
  document.getElementById('stageTitle').textContent = stage.title;
  document.getElementById('stageInstruction').textContent = stage.instruction;
  setStageMeter(0);

  const box = document.getElementById('playBox');
  const bar = document.getElementById('stageActionBar');
  box.onpointerdown = null;
  box.onpointermove = null;
  window.onpointerup = null;
  box.innerHTML = '';
  bar.innerHTML = '';

  saveState();
  stage.init(box, bar);
}

function showFinalCelebration() {
  document.getElementById('hudProgressFill').style.width = '100%';
  document.getElementById('finalHeading').textContent = `آفرین ${Game.playerName} قهرمان! 🎉`;
  showScreen('finalScreen');
  SoundFX.fanfare();
  Confetti.launch(140);
  setTimeout(() => Confetti.launch(90), 900);
  drawBothCertificates();
  selectCertTab(1);
}

/* ---------- 2-PAGE PREVIEW TABS ---------- */
function selectCertTab(pageNum) {
  const c1 = document.getElementById('certCanvas1');
  const c2 = document.getElementById('certCanvas2');
  const t1 = document.getElementById('tabPage1');
  const t2 = document.getElementById('tabPage2');
  if (pageNum === 1) {
    c1.style.display = 'block';
    c2.style.display = 'none';
    t1.classList.add('active');
    t2.classList.remove('active');
  } else {
    c1.style.display = 'none';
    c2.style.display = 'block';
    t1.classList.remove('active');
    t2.classList.add('active');
  }
}

document.getElementById('tabPage1').onclick = () => { SoundFX.click(); selectCertTab(1); };
document.getElementById('tabPage2').onclick = () => { SoundFX.click(); selectCertTab(2); };

/* ---------- RESET / BACK TO START BUTTON ---------- */
const resetModal = document.getElementById('resetModal');

function resetGameToStart() {
  resetModal.classList.remove('show');
  clearSavedState();
  Game.score = 0;
  Game.stageIndex = 0;
  Game.stageScores = [];
  Game.currentStageEarned = 0;
  Game.stageComplete = false;
  document.getElementById('hud').classList.remove('active');
  showScreen('startScreen');
}

document.getElementById('homeResetBtn').onclick = () => {
  SoundFX.click();
  resetModal.classList.add('show');
};
document.getElementById('confirmResetYes').onclick = () => {
  SoundFX.click();
  resetGameToStart();
};
document.getElementById('confirmResetNo').onclick = () => {
  SoundFX.click();
  resetModal.classList.remove('show');
};
document.getElementById('playAgainBtn').onclick = () => {
  SoundFX.click();
  resetGameToStart();
};

/* ---------- INITIALIZATION & RESTORE FROM localStorage ---------- */
document.querySelectorAll('.style-chip').forEach(btn => {
  btn.onclick = () => {
    SoundFX.click();
    document.querySelectorAll('.style-chip').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    Game.style = btn.dataset.style;
    document.getElementById('heroPreviewSvg').innerHTML = getGirlSVG(Game.style, 'happy');
    saveState();
  };
});

document.getElementById('childNameInput').oninput = (e) => {
  Game.playerName = e.target.value.trim();
  saveState();
};

document.getElementById('soundToggleBtn').onclick = () => {
  const on = SoundFX.toggle();
  document.getElementById('soundToggleBtn').textContent = on ? '🔊' : '🔇';
};

document.getElementById('startGameBtn').onclick = () => {
  const rawName = document.getElementById('childNameInput').value.trim();
  const err = document.getElementById('nameError');
  if (!rawName) {
    SoundFX.oops();
    err.textContent = '🌸 لطفاً اول اسمت رو بنویس قهرمان کوچولو!';
    document.getElementById('childNameInput').focus();
    return;
  }
  err.textContent = '';
  SoundFX.sparkle();
  Game.playerName = rawName;
  Game.score = 0;
  Game.stageScores = [];
  document.getElementById('hudPlayerName').textContent = Game.playerName;
  document.getElementById('hudScore').textContent = toFaDigits(0);
  updateHudAvatar();
  document.getElementById('hud').classList.add('active');
  showScreen('gameScreen');
  loadStage(0);
};

document.getElementById('nextStageBtn').onclick = () => {
  SoundFX.click();
  if (Game.stageIndex < Game.totalStages - 1) {
    loadStage(Game.stageIndex + 1);
  } else {
    showFinalCelebration();
  }
};

// Download 2-Page PDF
document.getElementById('downloadPdfBtn').onclick = () => {
  SoundFX.sparkle();
  drawBothCertificates();
  const safeName = Game.playerName.replace(/[\\/:*?"<>|]/g, '').trim() || 'قهرمان';
  downloadCanvasesAsPDF(
    [document.getElementById('certCanvas1'), document.getElementById('certCanvas2')],
    `تقدیرنامه-پویندگان-هدف-پیشرو-${safeName}.pdf`
  );
};

// Direct Print 2 Pages (A4 Landscape)
document.getElementById('printCertBtn').onclick = () => {
  SoundFX.click();
  drawBothCertificates();
  document.getElementById('printImg1').src = document.getElementById('certCanvas1').toDataURL('image/png');
  document.getElementById('printImg2').src = document.getElementById('certCanvas2').toDataURL('image/png');
  setTimeout(() => window.print(), 200);
};

// Download Both PNGs
document.getElementById('downloadPngBtn').onclick = () => {
  SoundFX.click();
  drawBothCertificates();
  const safeName = Game.playerName.replace(/[\\/:*?"<>|]/g, '').trim() || 'قهرمان';
  const a1 = document.createElement('a');
  a1.href = document.getElementById('certCanvas1').toDataURL('image/png');
  a1.download = `تقدیرنامه-صفحه۱-${safeName}.png`;
  a1.click();
  setTimeout(() => {
    const a2 = document.createElement('a');
    a2.href = document.getElementById('certCanvas2').toDataURL('image/png');
    a2.download = `کارنامه-صفحه۲-${safeName}.png`;
    a2.click();
  }, 450);
};

/* Restore Saved Progress Automatically on Load / Refresh */
(function restoreProgressOnLoad() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved.style) {
        Game.style = saved.style;
        document.querySelectorAll('.style-chip').forEach(b => {
          b.classList.toggle('selected', b.dataset.style === Game.style);
        });
      }
      if (saved.playerName) {
        Game.playerName = saved.playerName;
        document.getElementById('childNameInput').value = Game.playerName;
      }
      if (saved.photoDataUrl) {
        setChildPhoto(saved.photoDataUrl, true);
      }
      Game.score = Number(saved.score) || 0;
      Game.stageScores = Array.isArray(saved.stageScores) ? saved.stageScores : [];
      Game.stageIndex = Math.min(STAGES.length - 1, Math.max(0, Number(saved.stageIndex) || 0));

      document.getElementById('heroPreviewSvg').innerHTML = getGirlSVG(Game.style, 'happy');

      if (saved.screen === 'gameScreen' && Game.playerName) {
        document.getElementById('hudPlayerName').textContent = Game.playerName;
        document.getElementById('hudScore').textContent = toFaDigits(Game.score);
        updateHudAvatar();
        document.getElementById('hud').classList.add('active');
        showScreen('gameScreen');
        loadStage(Game.stageIndex);
        return;
      } else if (saved.screen === 'finalScreen' && Game.playerName) {
        document.getElementById('hudPlayerName').textContent = Game.playerName;
        document.getElementById('hudScore').textContent = toFaDigits(Game.score);
        updateHudAvatar();
        document.getElementById('hud').classList.add('active');
        document.getElementById('hudProgressFill').style.width = '100%';
        document.getElementById('finalHeading').textContent = `آفرین ${Game.playerName} قهرمان! 🎉`;
        showScreen('finalScreen');
        drawBothCertificates();
        selectCertTab(1);
        return;
      }
    }
  } catch (_) {}

  document.getElementById('heroPreviewSvg').innerHTML = getGirlSVG(Game.style, 'happy');
})();
