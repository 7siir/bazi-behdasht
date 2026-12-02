/* =========================================================
   2-PAGE CERTIFICATE & REPORT RENDERER + MULTI-PAGE PDF BUILDER
   پیش‌دبستانی پویندگان هدف پیشرو | مربی و طراح: سمانه کسب کار
   ========================================================= */

function drawChildPhotoCircle(ctx, cx, cy, r, style) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r + 10, 0, Math.PI * 2);
  ctx.fillStyle = '#fff3b0';
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#ffb703';
  ctx.stroke();

  if (Game.photoImg && Game.photoImg.complete && Game.photoImg.naturalWidth > 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    const iw = Game.photoImg.naturalWidth;
    const ih = Game.photoImg.naturalHeight;
    const size = Math.min(iw, ih);
    const sx = (iw - size) / 2;
    const sy = (ih - size) / 2;
    ctx.drawImage(Game.photoImg, sx, sy, size, size, cx - r, cy - r, r * 2, r * 2);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.lineWidth = 6;
    ctx.strokeStyle = style.bow;
    ctx.stroke();
    ctx.restore();
  } else {
    ctx.restore();
    drawMiniGirlOnCanvas(ctx, cx, cy, style, r / 92);
  }
}

function drawBothCertificates() {
  drawCertificatePage1();
  drawCertificatePage2();
}

/* ---------- PAGE 1: OFFICIAL CERTIFICATE WITH PHOTO + TEACHER & PRESCHOOL ---------- */
function drawCertificatePage1() {
  const canvas = document.getElementById('certCanvas1');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;   // 1684
  const H = canvas.height;  // 1190
  const style = STYLES[Game.style] || STYLES.pink;

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#fff5fa');
  bg.addColorStop(0.5, '#ffffff');
  bg.addColorStop(1, '#eef8ff');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const drawCircle = (x, y, r, color) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  };
  drawCircle(110, 110, 170, 'rgba(255, 166, 209, 0.25)');
  drawCircle(W - 110, 110, 170, 'rgba(162, 210, 255, 0.25)');
  drawCircle(110, H - 110, 170, 'rgba(255, 224, 130, 0.28)');
  drawCircle(W - 110, H - 110, 170, 'rgba(199, 177, 255, 0.25)');

  // Outer ornate border
  ctx.lineWidth = 22;
  ctx.strokeStyle = '#ff6fb0';
  roundRect(ctx, 42, 42, W - 84, H - 84, 44);
  ctx.stroke();

  // Inner golden dashed border
  ctx.save();
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#ffb703';
  ctx.setLineDash([20, 14]);
  roundRect(ctx, 78, 78, W - 156, H - 156, 32);
  ctx.stroke();
  ctx.restore();

  // Preschool Header Badge
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#7a47e8';
  ctx.font = '900 32px Tahoma, Segoe UI, sans-serif';
  ctx.fillText('🏫 پیش‌دبستانی پویندگان هدف پیشرو 🏫', W / 2, 118);

  // Top Ribbon Banner
  ctx.fillStyle = '#ff5fa2';
  roundRect(ctx, W/2 - 370, 150, 740, 94, 47);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 48px Tahoma, Segoe UI, sans-serif';
  ctx.fillText('🌸 تقدیرنامه قهرمان تمیزی 🌸', W / 2, 198);

  // Child's Real Photo (Right) + Cute Character (Left)
  drawChildPhotoCircle(ctx, W - 250, 410, 128, style);
  drawMiniGirlOnCanvas(ctx, 250, 410, style, 1.2);

  ctx.fillStyle = '#c91865';
  ctx.font = '800 22px Tahoma, Segoe UI, sans-serif';
  ctx.fillText('✨ عکس قهرمان کوچولو ✨', W - 250, 568);

  // Center text
  ctx.fillStyle = '#7a47e8';
  ctx.font = '700 30px Tahoma, Segoe UI, sans-serif';
  ctx.fillText('این لوح افتخار با کلی ستاره و لبخند تقدیم می‌شود به:', W / 2, 294);

  // Child Name Plaque
  ctx.fillStyle = '#fff3b0';
  ctx.strokeStyle = '#ffb703';
  ctx.lineWidth = 6;
  roundRect(ctx, W/2 - 335, 336, 670, 118, 32);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#c91865';
  ctx.font = '900 62px Tahoma, Segoe UI, sans-serif';
  ctx.fillText(`💖 ${Game.playerName} 💖`, W / 2, 396);

  // Achievement text
  ctx.fillStyle = '#3a2449';
  ctx.font = '700 28px Tahoma, Segoe UI, sans-serif';
  ctx.fillText('که با موفقیت تمام ۱۲ مرحله بازی بهداشت فردی را انجام داد', W / 2, 502);
  ctx.fillText('و نشان افتخار «دختر تمیز، سالم و قهرمان» را به دست آورد!', W / 2, 546);

  // Score Box
  ctx.fillStyle = '#e6f9f5';
  ctx.strokeStyle = '#2ec4b6';
  ctx.lineWidth = 5;
  roundRect(ctx, W/2 - 260, 594, 520, 84, 42);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0f766e';
  ctx.font = '900 38px Tahoma, Segoe UI, sans-serif';
  ctx.fillText(`🌟 امتیاز کل: ${toFaDigits(Game.score)} امتیاز 🌟`, W / 2, 637);

  // 12 Earned Badges Grid (2 rows x 6 columns)
  const startX = 242;
  const gapX = 240;
  STAGES.forEach((st, idx) => {
    const row = Math.floor(idx / 6);
    const col = idx % 6;
    const bx = startX + col * gapX;
    const by = 755 + row * 125;

    drawCircle(bx, by, 38, '#fff0f6');
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#ff9ec7';
    ctx.stroke();

    ctx.font = '34px Segoe UI Emoji, Apple Color Emoji, sans-serif';
    ctx.fillText(st.icon, bx, by + 2);

    ctx.fillStyle = '#5d4173';
    ctx.font = '700 19px Tahoma, Segoe UI, sans-serif';
    ctx.fillText(st.shortName, bx, by + 56);
  });

  // Footer with Teacher & Designer + Preschool + Date
  const todayFa = new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date());

  ctx.fillStyle = '#fff5fa';
  ctx.strokeStyle = '#ffb3d4';
  ctx.lineWidth = 3;
  roundRect(ctx, 118, 995, W - 236, 86, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#c91865';
  ctx.font = '900 26px Tahoma, Segoe UI, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('👩‍🏫 مربی و طراح: سمانه کسب کار', W - 145, 1026);
  ctx.fillStyle = '#7a47e8';
  ctx.font = '800 23px Tahoma, Segoe UI, sans-serif';
  ctx.fillText('🏫 پیش‌دبستانی پویندگان هدف پیشرو', W - 145, 1060);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#4a5568';
  ctx.font = '700 24px Tahoma, Segoe UI, sans-serif';
  ctx.fillText(`📅 تاریخ: ${todayFa}`, 145, 1026);
  ctx.fillStyle = '#d63384';
  ctx.font = '800 22px Tahoma, Segoe UI, sans-serif';
  ctx.fillText('🏆 صفحه ۱ از ۲ — تقدیرنامه رسمی', 145, 1060);
}

/* ---------- PAGE 2: PER-STAGE SCORES REPORT + WEEKLY STAR TABLE ---------- */
function drawCertificatePage2() {
  const canvas = document.getElementById('certCanvas2');
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;
  const style = STYLES[Game.style] || STYLES.pink;

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#eef9ff');
  bg.addColorStop(0.5, '#ffffff');
  bg.addColorStop(1, '#fff5fa');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.lineWidth = 20;
  ctx.strokeStyle = '#9b6bff';
  roundRect(ctx, 42, 42, W - 84, H - 84, 44);
  ctx.stroke();

  ctx.save();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#4cc9f0';
  ctx.setLineDash([18, 12]);
  roundRect(ctx, 76, 76, W - 152, H - 152, 30);
  ctx.stroke();
  ctx.restore();

  // Header
  ctx.fillStyle = '#8f5cff';
  roundRect(ctx, W/2 - 470, 98, 940, 86, 43);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 38px Tahoma, Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`🌟 کارنامه ۱۲ مرحله و جدول ستاره‌های ${Game.playerName} 🌟`, W / 2, 142);

  // Top-right child photo
  drawChildPhotoCircle(ctx, W - 205, 290, 82, style);

  // 12-Stage Score Summary Box (Left of photo)
  ctx.fillStyle = '#fff8fb';
  ctx.strokeStyle = '#ffb3d4';
  ctx.lineWidth = 3.5;
  roundRect(ctx, 118, 206, 1215, 198, 24);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#c91865';
  ctx.font = '900 25px Tahoma, Segoe UI, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`🏅 ریز امتیاز مراحل انجام‌شده (جمع کل: ${toFaDigits(Game.score)} امتیاز):`, 1308, 238);

  // 3 rows x 4 cols of per-stage scores
  STAGES.forEach((st, idx) => {
    const row = Math.floor(idx / 4);
    const col = idx % 4;
    const xRight = 1300 - col * 295;
    const yPos = 282 + row * 42;
    const sc = (Game.stageScores && Game.stageScores[idx]) ? Game.stageScores[idx] : 100;
    ctx.fillStyle = '#3a2449';
    ctx.font = '700 21px Tahoma, Segoe UI, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${st.icon} ${st.shortName}: ${toFaDigits(sc)} ⭐`, xRight, yPos);
  });

  // Weekly Star Checklist Table (7 core daily habits x 7 days)
  const tableX = 118;
  const tableY = 430;
  const tableW = W - 236; // 1448
  const days = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'];
  const habits = [
    '🧼 شستن دست‌ها با صابون قبل از غذا',
    '🪥 مسواک زدن و نخ دندان (صبح و شب)',
    '💦 شستن صورت و شانه زدن موها',
    '✂️ تمیز و کوتاه بودن ناخن‌ها',
    '🛁 حمام کردن و پوشیدن لباس تمیز',
    '🍎 شستن میوه و تمیز نگه داشتن کفش',
    '😷 زدن ماسک و دستمال هنگام سرفه و عطسه'
  ];

  const habitColW = 496;
  const dayColW = (tableW - habitColW) / 7; // 136
  const headerH = 58;
  const rowH = 68;

  ctx.fillStyle = '#ff6fb0';
  roundRect(ctx, tableX, tableY, tableW, headerH, 14);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 24px Tahoma, Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('جدول ستاره‌های هفتگی (هر روز یک ستاره بزن!)', tableX + tableW - habitColW / 2, tableY + headerH / 2 + 2);

  days.forEach((day, i) => {
    const cx = tableX + (6 - i) * dayColW + dayColW / 2;
    ctx.fillText(day, cx, tableY + headerH / 2 + 2);
  });

  habits.forEach((habit, rIdx) => {
    const ry = tableY + headerH + rIdx * rowH;
    ctx.fillStyle = rIdx % 2 === 0 ? '#ffffff' : '#fff7fb';
    ctx.fillRect(tableX, ry, tableW, rowH);
    ctx.strokeStyle = '#ffd1e6';
    ctx.lineWidth = 2;
    ctx.strokeRect(tableX, ry, tableW, rowH);

    ctx.fillStyle = '#3a2449';
    ctx.font = '800 22px Tahoma, Segoe UI, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(habit, tableX + tableW - 18, ry + rowH / 2 + 2);

    for (let d = 0; d < 7; d++) {
      const cellX = tableX + d * dayColW;
      ctx.strokeStyle = '#ffd1e6';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(cellX, ry, dayColW, rowH);
      ctx.fillStyle = '#e5d4ef';
      ctx.font = '30px Segoe UI Emoji, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('☆', cellX + dayColW / 2, ry + rowH / 2 + 3);
    }
  });

  // Footer with Teacher & Preschool
  ctx.fillStyle = '#7a47e8';
  ctx.font = '900 25px Tahoma, Segoe UI, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('👩‍🏫 مربی و طراح: سمانه کسب کار  |  🏫 پیش‌دبستانی پویندگان هدف پیشرو', W - 125, 1056);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#d63384';
  ctx.font = '800 24px Tahoma, Segoe UI, sans-serif';
  ctx.fillText('🌸 صفحه ۲ از ۲ — قابل نصب روی دیوار اتاق 🌸', 125, 1056);
}

function drawMiniGirlOnCanvas(ctx, cx, cy, style, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  ctx.beginPath();
  ctx.arc(0, 0, 92, 0, Math.PI * 2);
  ctx.fillStyle = style.bg;
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = style.bow;
  ctx.stroke();

  ctx.fillStyle = '#5a3622';
  ctx.beginPath(); ctx.arc(-48, -5, 22, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(48, -5, 22, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -10, 44, 0, Math.PI*2); ctx.fill();

  ctx.fillStyle = style.bow;
  ctx.beginPath(); ctx.arc(-38, -28, 12, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(38, -28, 12, 0, Math.PI*2); ctx.fill();

  ctx.fillStyle = '#ffe1c6';
  ctx.beginPath(); ctx.arc(0, 6, 38, 0, Math.PI*2); ctx.fill();

  ctx.fillStyle = '#5a3622';
  ctx.beginPath();
  ctx.arc(0, -6, 38, Math.PI, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#3a2449';
  ctx.beginPath(); ctx.arc(-14, 4, 5.5, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(14, 4, 5.5, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(-12, 2, 2, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.arc(16, 2, 2, 0, Math.PI*2); ctx.fill();

  ctx.fillStyle = 'rgba(255,130,170,0.6)';
  ctx.beginPath(); ctx.ellipse(-22, 14, 7, 4, 0, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(22, 14, 7, 4, 0, 0, Math.PI*2); ctx.fill();

  ctx.strokeStyle = '#c92a54';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(0, 14, 11, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/* Pure-JS Offline Multi-Page PDF Builder (2 A4 Landscape Pages!) */
function downloadCanvasesAsPDF(canvases, filename) {
  const enc = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let byteLen = 0;

  function pushStr(str) { const b = enc.encode(str); chunks.push(b); byteLen += b.length; }
  function pushBytes(arr) { chunks.push(arr); byteLen += arr.length; }
  function startObj() { offsets.push(byteLen); }

  const pagesData = canvases.map(c => {
    const dataUrl = c.toDataURL('image/jpeg', 0.93);
    const base64 = dataUrl.split(',')[1];
    const binStr = atob(base64);
    const bytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
    return { width: c.width, height: c.height, bytes };
  });

  const kidsRefs = pagesData.map((_, i) => `${3 + i * 3} 0 R`).join(' ');
  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  startObj();
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  startObj();
  pushStr(`2 0 obj\n<< /Type /Pages /Kids [${kidsRefs}] /Count ${pagesData.length} >>\nendobj\n`);

  pagesData.forEach((p, i) => {
    const pageId = 3 + i * 3, imgId = 4 + i * 3, contId = 5 + i * 3;
    const imgName = `/Im${i}`;
    const streamCmd = `q 842 0 0 595 0 0 cm ${imgName} Do Q`;

    startObj();
    pushStr(`${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << ${imgName} ${imgId} 0 R >> >> /Contents ${contId} 0 R >>\nendobj\n`);

    startObj();
    pushStr(`${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`);
    pushBytes(p.bytes);
    pushStr('\nendstream\nendobj\n');

    startObj();
    pushStr(`${contId} 0 obj\n<< /Length ${streamCmd.length} >>\nstream\n${streamCmd}\nendstream\nendobj\n`);
  });

  const xrefOffset = byteLen;
  pushStr(`xref\n0 ${offsets.length}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i < offsets.length; i++) {
    pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
  }
  pushStr(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  const pdfBlob = new Blob(chunks, { type: 'application/pdf' });
  const url = URL.createObjectURL(pdfBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
