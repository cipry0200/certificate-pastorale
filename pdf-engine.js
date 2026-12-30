/**
 * CertPdfEngine — Motor pur Canvas 2D (300 DPI = 3508×2480 px) + Path2D SVG
 * pentru generarea instantă în browser a Certificatului de Hirotonire (A4 Landscape 297×210 mm).
 *
 * Reutilizabil 1:1 atât în Varianta A (GitHub Pages) cât și în Varianta B (Apps Script Web App).
 * Nu folosește html2canvas. Zero date personale / emailuri / ID-uri Google Drive.
 */
(function (global) {
  'use strict';

  const PAGE_W_MM = 297;
  const PAGE_H_MM = 210;

  // Subpath-urile oficiale extrase din assets/adventist-symbol.svg (viewBox: 2 2 158 142)
  const SVG_PATHS = {
    viewBox: '2 2 158 142',
    bible: "M84.4,133.6c0,0.6,0.7,0.6,0.8,0  c0.9-4.2,2.2-7,4.3-9.8l-4.6,0c-0.2,0-0.4,0.2-0.4,0.4c0,0,0,0,0,0V133.6z M106.6,112.2  l-10.5,10.6c-6.4,6.4-11.7,11.9-11.7,17.9l0,1.7c0,0.5,0.6,0.5,0.7,0.1c2-5.4,8.6-11.1,20.6-9.1c0,0,52.6,9.1,53.1,9.1  c0.5,0,0.8-0.5,0.4-0.9c-0.2-0.2-24.5-24.5-24.5-24.5L106.6,112.2L106.6,112.2z M68.6,123.8c-0.2,0-0.4-0.2-0.4-0.4V118  c0-0.2,0.2-0.4,0.4-0.4l9.2,0c0.2,0,0.4-0.2,0.4-0.4c0-4.9-3.7-8.2-18.5-5.6l-31.9,5.5c0,0-24.3,24.3-24.5,24.5  c-0.3,0.4-0.1,0.9,0.4,0.9c0.4,0,53.1-9.1,53.1-9.1c12.1-2,18.7,3.7,20.6,9.1c0.2,0.5,0.7,0.4,0.7-0.1l0-18.2  c0-0.2-0.2-0.4-0.4-0.4H68.6z",
    flame: "M118.4,75.1c-0.2-0.6-0.7-0.7-0.7,0  c0.1,6.1-1.7,11.3-12.8,22.5l-8.8,8.8c-4,4-7.6,7.7-9.7,11.3h8.7l1-1l12.6-12.6C119.2,93.4,120.7,82.3,118.4,75.1z M53.9,47.7c-10.5,10.5-12,21.6-9.7,28.9c0.2,0.6,0.7,0.7,0.7,0c-0.1-6.1,1.7-11.3,12.8-22.5l24-24  c6.4-6.4,11.7-11.9,11.7-17.9V2.9c0-0.6-0.7-0.6-0.8,0c-1.6,7.7-4.6,10.7-11,17L53.9,47.7L53.9,47.7z M93.4,28.8v-9.4  c0-0.6-0.7-0.6-0.8,0C91.1,27,88,30,81.7,36.4L56.5,61.5c-12.2,12.2-14.3,24.1-8.1,31.7c0.4,0.5,0.9,0.2,0.6-0.4  c-4.1-9.3,5.7-19.2,10.4-23.9l22.3-22.3C88.1,40.3,93.4,34.8,93.4,28.8z M57.2,77.3c-12.2,12.2-6.6,24,0.5,27.3  c0.6,0.3,0.9-0.2,0.4-0.6c-5.7-5-4-13.3,3.2-20.5l20.3-20.3c6.4-6.4,11.7-11.9,11.7-17.9v-9.4c0-0.6-0.7-0.6-0.8,0  c-1.6,7.7-4.6,10.7-10.9,17L57.2,77.3L57.2,77.3z M84.3,107.7v9.4c0,0.6,0.7,0.6,0.8,0c1.6-7.7,4.6-10.7,10.9-17l10-10  c12.2-12.2,14.3-24.1,8.1-31.7c-0.4-0.5-0.9-0.2-0.6,0.4c4.1,9.3-5.7,19.2-10.4,23.9l-7.1,7.1C89.7,96.2,84.3,101.7,84.3,107.7  L84.3,107.7z M96.1,83.6c-6.3,6.3-9.4,9.3-10.9,17c-0.1,0.6-0.8,0.6-0.8,0v-9.4c0-6,5.4-11.5,11.7-17.9l5.1-5.1  c7.2-7.2,8.9-15.5,3.2-20.5c-0.5-0.4-0.2-0.9,0.4-0.6c7.1,3.2,12.8,15.1,0.5,27.3C105.4,74.3,96.1,83.6,96.1,83.6z",
  };

  const PALETTES = {
    bleumarin: {
      key: 'bleumarin',
      label: 'Bleumarin & Auriu',
      subtitle: 'Fidelă referinței aprobate',
      primary: '#0D1B30',
      gold: '#B89045',
      goldInner: '#C9A660',
      goldBand: '#C29B48',
      goldText: '#A67F35',
      ink: '#17202E',
      muted: '#2D384A',
      bg: '#FAF7F0',
    },
    maronuc: {
      key: 'maronuc',
      label: 'Maro-Nuc & Auriu',
      subtitle: 'Cromatică caldă clasică',
      primary: '#342018',
      gold: '#B38B42',
      goldInner: '#C5A25C',
      goldBand: '#BE9746',
      goldText: '#9E7731',
      ink: '#2A1C16',
      muted: '#4D3B32',
      bg: '#FAF6EE',
    },
  };

  const DEFAULT_VERSES = {
    prezbiter: {
      text: '„Prezbiterii care cârmuiesc bine, să fie învredniciți de îndoită cinste, mai ales cei ce se ostenesc cu propovăduirea și cu învățătura, pe care o dau altora.”',
      ref: '1 Timotei 5:17',
    },
    diacon: {
      text: '„Căci cei ce slujesc bine ca diaconi dobândesc un loc de cinste și o mare îndrăzneală în credința care este în Hristos Isus.”',
      ref: '1 Timotei 3:13',
    },
    'diaconiță': {
      text: '„Căci cei ce slujesc bine ca diaconi dobândesc un loc de cinste și o mare îndrăzneală în credința care este în Hristos Isus.”',
      ref: '1 Timotei 3:13',
    },
  };

  const RO_MONTHS = [
    'ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie',
    'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie',
  ];

  function parseDateParts(raw) {
    if (!raw) return null;
    if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
      return { y: raw.getFullYear(), m: raw.getMonth() + 1, d: raw.getDate() };
    }
    const s = String(raw).trim();
    if (!s) return null;
    let match = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (match) return { y: +match[1], m: +match[2], d: +match[3] };
    match = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (match) return { y: +match[3], m: +match[2], d: +match[1] };
    match = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (match) return { y: +match[3], m: +match[2], d: +match[1] };
    return null;
  }

  function formatRomanianDateLong(raw) {
    const p = parseDateParts(raw);
    if (!p || p.m < 1 || p.m > 12) return String(raw || '').trim();
    return `${p.d} ${RO_MONTHS[p.m - 1]} ${p.y}`;
  }

  function formatRomanianDateShort(raw) {
    const p = parseDateParts(raw);
    if (!p || p.m < 1 || p.m > 12) return String(raw || '').trim();
    return `${String(p.d).padStart(2, '0')}.${String(p.m).padStart(2, '0')}.${p.y}`;
  }

  function getConsacratVerb(formula) {
    return String(formula || '').trim().toLowerCase() === 'sora' ? 'consacrată' : 'consacrat';
  }

  function getDefaultVerse(role) {
    const key = String(role || 'prezbiter').trim().toLowerCase();
    return DEFAULT_VERSES[key] || DEFAULT_VERSES.prezbiter;
  }

  function sanitizeFilename(name) {
    const cleaned = String(name || 'certificat')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9\s-]+/g, '')
      .trim()
      .replace(/\s+/g, '-');
    return `Certificat-de-hirotonire-${cleaned || 'Tipar-Alb'}.pdf`;
  }

  function normalizeState(raw) {
    const s = raw || {};
    const paletteKey = s.palette === 'maronuc' ? 'maronuc' : 'bleumarin';
    const formula = String(s.formula || 'Fratele').trim().toLowerCase() === 'sora' ? 'Sora' : 'Fratele';
    const roleRaw = String(s.role || 'prezbiter').trim().toLowerCase();
    const role = ['prezbiter', 'diacon', 'diaconiță'].includes(roleRaw) ? roleRaw : 'prezbiter';
    const defVerse = getDefaultVerse(role);
    const blankMode = Boolean(s.blankMode);
    const assemblyChurch = String(s.assemblyChurch || '').trim();
    const sameChurch = s.sameChurch !== undefined ? Boolean(s.sameChurch) : !String(s.ceremonyChurch || '').trim();
    const ceremonyChurch = sameChurch ? assemblyChurch : String(s.ceremonyChurch || '').trim();

    return {
      palette: paletteKey,
      conference: String(s.conference || 'Conferința Muntenia').trim() || 'Conferința Muntenia',
      blankMode,
      nr: blankMode ? '' : String(s.nr || '').trim(),
      din: blankMode ? '' : formatRomanianDateShort(s.din || ''),
      formula,
      role,
      verb: getConsacratVerb(formula),
      name: blankMode ? '' : String(s.name || '').trim(),
      date: blankMode ? '' : formatRomanianDateLong(s.date || ''),
      assemblyChurch: blankMode ? '' : assemblyChurch,
      pastor: blankMode ? '' : String(s.pastor || '').trim(),
      ceremonyChurch: blankMode ? '' : ceremonyChurch,
      verseText: String(s.verseText !== undefined && s.verseText !== '' ? s.verseText : defVerse.text).trim(),
      verseRef: String(s.verseRef !== undefined && s.verseRef !== '' ? s.verseRef : defVerse.ref).trim(),
    };
  }

  async function waitForFonts() {
    if (!document.fonts) return;
    const loads = [
      "500 24px 'Cinzel'",
      "400 20px 'EB Garamond'",
      "500 20px 'EB Garamond'",
      "600 20px 'EB Garamond'",
      "italic 400 16px 'EB Garamond'",
    ];
    try {
      await Promise.allSettled(loads.map((f) => document.fonts.load(f, 'ĂÂÎȘȚăâîșț„”CERTIFICAT')));
      await document.fonts.ready;
    } catch (_) {
      // Fallback gracefully if fonts API rejects
    }
  }

  function traceConcaveRect(ctx, x0, y0, x1, y1, r) {
    ctx.beginPath();
    ctx.moveTo(x0 + r, y0);
    ctx.lineTo(x1 - r, y0);
    ctx.arc(x1, y0, r, Math.PI, Math.PI * 0.5, true);
    ctx.lineTo(x1, y1 - r);
    ctx.arc(x1, y1, r, -Math.PI * 0.5, Math.PI, true);
    ctx.lineTo(x0 + r, y1);
    ctx.arc(x0, y1, r, 0, -Math.PI * 0.5, true);
    ctx.lineTo(x0, y0 + r);
    ctx.arc(x0, y0, r, Math.PI * 0.5, 0, true);
    ctx.closePath();
  }

  function drawAdventistPaths(ctx, x, y, w, h, fillBible, fillFlame, alpha) {
    // Original viewBox: minX=2, minY=2, vbW=158, vbH=142
    const sx = w / 158;
    const sy = h / 142;
    ctx.save();
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    ctx.translate(x - 2 * sx, y - 2 * sy);
    ctx.scale(sx, sy);
    const pBible = new Path2D(SVG_PATHS.bible);
    const pFlame = new Path2D(SVG_PATHS.flame);
    if (fillBible) {
      ctx.fillStyle = fillBible;
      ctx.fill(pBible, 'evenodd');
    }
    if (fillFlame) {
      ctx.fillStyle = fillFlame;
      ctx.fill(pFlame, 'evenodd');
    }
    ctx.restore();
  }

  function drawSpacedText(ctx, text, centerX, baselineY, letterSpacingPx) {
    if (!text) return;
    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + Math.max(0, chars.length - 1) * letterSpacingPx;
    let curX = centerX - totalW / 2;
    const prevAlign = ctx.textAlign;
    ctx.textAlign = 'left';
    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], curX, baselineY);
      curX += widths[i] + letterSpacingPx;
    }
    ctx.textAlign = prevAlign;
  }

  function drawSmallCapsLine(ctx, text, startX, baselineY, fullSizePx, smallScale, weight, family, color, trackingEm) {
    const smallSizePx = fullSizePx * smallScale;
    const fullFont = `${weight} ${fullSizePx}px ${family}`;
    const smallFont = `${weight} ${smallSizePx}px ${family}`;
    const prevAlign = ctx.textAlign;
    ctx.textAlign = 'left';
    ctx.fillStyle = color;
    let curX = startX;
    for (const ch of Array.from(text)) {
      const upper = ch.toLocaleUpperCase('ro-RO');
      const isSmall = ch !== upper && ch.toLocaleLowerCase('ro-RO') === ch;
      const isSpace = ch === ' ';
      ctx.font = isSmall ? smallFont : fullFont;
      const drawCh = isSmall ? upper : ch;
      ctx.fillText(drawCh, curX, baselineY);
      const track = isSpace ? 0 : (isSmall ? smallSizePx * trackingEm : fullSizePx * trackingEm);
      curX += ctx.measureText(drawCh).width + track;
    }
    ctx.textAlign = prevAlign;
  }

  function drawOrnament(ctx, cx, cy, widthPx, heightPx, gold) {
    const sx = widthPx / 1120;
    const sy = heightPx / 38;
    const px = (x) => cx - widthPx / 2 + x * sx;
    const py = (y) => cy - heightPx / 2 + y * sy;

    ctx.save();
    ctx.strokeStyle = gold;
    ctx.fillStyle = gold;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'miter';

    // End dots
    for (const ex of [14, 1106]) {
      ctx.beginPath();
      ctx.arc(px(ex), py(19), 5 * sy, 0, Math.PI * 2);
      ctx.fill();
    }

    // Horizontal main rails
    ctx.lineWidth = 2.4 * sy;
    ctx.beginPath();
    ctx.moveTo(px(20), py(19));
    ctx.lineTo(px(516), py(19));
    ctx.moveTo(px(604), py(19));
    ctx.lineTo(px(1100), py(19));
    ctx.stroke();

    // Inner chevron whiskers
    ctx.save();
    ctx.globalAlpha = 0.8;
    ctx.lineWidth = 1.6 * sy;
    ctx.beginPath();
    ctx.moveTo(px(468), py(12)); ctx.lineTo(px(508), py(19));
    ctx.moveTo(px(468), py(26)); ctx.lineTo(px(508), py(19));
    ctx.moveTo(px(652), py(12)); ctx.lineTo(px(612), py(19));
    ctx.moveTo(px(652), py(26)); ctx.lineTo(px(612), py(19));
    ctx.stroke();
    ctx.restore();

    // Outer central diamond
    ctx.lineWidth = 2.4 * sy;
    ctx.beginPath();
    ctx.moveTo(px(560), py(3));
    ctx.lineTo(px(576), py(19));
    ctx.lineTo(px(560), py(35));
    ctx.lineTo(px(544), py(19));
    ctx.closePath();
    ctx.stroke();

    // Inner filled diamond
    ctx.beginPath();
    ctx.moveTo(px(560), py(11));
    ctx.lineTo(px(568), py(19));
    ctx.lineTo(px(560), py(27));
    ctx.lineTo(px(552), py(19));
    ctx.closePath();
    ctx.fill();

    // Flanking side diamonds
    ctx.lineWidth = 1.8 * sy;
    for (const [xL, xC, xR] of [[530, 538, 546], [574, 582, 590]]) {
      ctx.beginPath();
      ctx.moveTo(px(xL), py(19));
      ctx.lineTo(px(xC), py(12));
      ctx.lineTo(px(xR), py(19));
      ctx.lineTo(px(xC), py(26));
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
  }

  function wrapLines(ctx, text, maxW) {
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    const lines = [];
    let current = '';
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width <= maxW || !current) {
        current = test;
      } else {
        lines.push(current);
        current = w;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function measureFittedSlotFont(ctx, text, maxInnerW, baseSizePx, minSizePx, family, weight) {
    if (!text) return baseSizePx;
    let sz = baseSizePx;
    ctx.font = `${weight} ${sz}px ${family}`;
    const measured = ctx.measureText(text).width;
    if (measured > maxInnerW) {
      sz = Math.max(minSizePx, baseSizePx * (maxInnerW / measured));
    }
    return sz;
  }

  function renderCertificateToCanvas(rawState, dpi = 300) {
    const st = normalizeState(rawState);
    const pal = PALETTES[st.palette] || PALETTES.bleumarin;
    const mm = (v) => v * (dpi / 25.4);
    const pt = (v) => v * (dpi / 72);

    const W = Math.round(mm(PAGE_W_MM)); // 3508 at 300 DPI
    const H = Math.round(mm(PAGE_H_MM)); // 2480 at 300 DPI

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.textBaseline = 'alphabetic';

    // 1. Ivory sheet background
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, W, H);

    // 2. Left architectural vertical band (0..21mm)
    ctx.fillStyle = pal.primary;
    ctx.fillRect(0, 0, mm(16.6), H);
    ctx.fillStyle = pal.goldBand;
    ctx.fillRect(mm(16.6), 0, mm(1.2), H);
    ctx.fillStyle = pal.primary;
    ctx.fillRect(mm(17.8), 0, mm(3.2), H);

    // 3. Double concave gold frame
    traceConcaveRect(ctx, mm(28.5), mm(7.6), mm(289.5), mm(202.4), mm(6.8));
    ctx.strokeStyle = pal.gold;
    ctx.lineWidth = mm(0.52);
    ctx.lineJoin = 'round';
    ctx.stroke();

    traceConcaveRect(ctx, mm(31.0), mm(10.1), mm(287.0), mm(199.9), mm(5.8));
    ctx.strokeStyle = pal.goldInner;
    ctx.lineWidth = mm(0.24);
    ctx.stroke();

    // 4. Centered watermark on optical center of ivory sheet (x = 159mm, y = 106mm)
    drawAdventistPaths(
      ctx,
      mm(159 - 74),
      mm(106 - 66.5),
      mm(148),
      mm(133),
      '#C7A86E',
      '#C7A86E',
      0.11
    );

    // 5. Two-tone official Adventist logo in header
    drawAdventistPaths(ctx, mm(40), mm(17), mm(19.5), mm(17.5), pal.primary, pal.gold, 1);

    // 6. Institutional header (true small-caps)
    drawSmallCapsLine(
      ctx,
      'Biserica Creștină Adventistă de Ziua a Șaptea',
      mm(63.5), mm(24.2), pt(14.8), 0.77, '500', "'EB Garamond', Georgia, serif", pal.primary, 0.04
    );
    drawSmallCapsLine(
      ctx,
      st.conference,
      mm(63.5), mm(30.6), pt(14.5), 0.77, '500', "'EB Garamond', Georgia, serif", pal.primary, 0.04
    );

    // 7. Top-right Nr. / Din (optional — clean blank underlines if empty)
    const metaRightX = mm(278);
    const metaSlotW = mm(44);
    const metaSlotLeft = metaRightX - metaSlotW;
    const drawMetaRow = (label, value, baselineY, lineY) => {
      ctx.font = `500 ${pt(14.4)}px 'EB Garamond', Georgia, serif`;
      ctx.fillStyle = pal.primary;
      ctx.textAlign = 'right';
      ctx.fillText(label, metaSlotLeft - mm(2), baselineY);

      ctx.beginPath();
      ctx.moveTo(metaSlotLeft, lineY);
      ctx.lineTo(metaRightX, lineY);
      ctx.strokeStyle = pal.primary;
      ctx.lineWidth = pt(0.8);
      ctx.stroke();

      if (value) {
        const fitSz = measureFittedSlotFont(ctx, value, metaSlotW - mm(3.2), pt(14.4), pt(10.5), "'EB Garamond', Georgia, serif", '600');
        ctx.font = `600 ${fitSz}px 'EB Garamond', Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillText(value, metaSlotLeft + metaSlotW / 2, lineY - mm(1.2));
      }
    };
    drawMetaRow('Nr.', st.nr, mm(23.5), mm(24.8));
    drawMetaRow('Din', st.din, mm(32.0), mm(33.3));

    // 8. Monumental title block centered at optical center (x = 159mm)
    const centerX = mm(159);
    ctx.fillStyle = pal.primary;
    ctx.font = `500 ${pt(66)}px 'Cinzel', 'EB Garamond', Georgia, serif`;
    drawSpacedText(ctx, 'CERTIFICAT', centerX, mm(62.8), pt(66) * 0.09);

    drawOrnament(ctx, centerX, mm(70.5), mm(124), mm(4.0), pal.gold);

    ctx.fillStyle = pal.goldText;
    ctx.font = `500 ${pt(25.5)}px 'Cinzel', 'EB Garamond', Georgia, serif`;
    drawSpacedText(ctx, 'DE HIROTONIRE', centerX, mm(83.2), pt(25.5) * 0.16);

    // 9. Body declaration — exact 2 paragraphs, 3 lines + 2 lines, widened 94mm pastor slot
    const bodyLeft = mm(42);
    const bodyFontPx = pt(17.0);
    const bodyMinSlotPx = pt(12.2);
    const bodyFamily = "'EB Garamond', Georgia, serif";
    const lineStep = mm(10.35);
    const paraGap = mm(14.3);

    function drawBodySegments(yBaseline, startOffsetMm, segments) {
      let x = bodyLeft + mm(startOffsetMm);
      ctx.textAlign = 'left';
      for (const seg of segments) {
        if (seg.type === 'text') {
          ctx.font = `400 ${bodyFontPx}px ${bodyFamily}`;
          ctx.fillStyle = pal.ink;
          ctx.fillText(seg.text, x, yBaseline);
          x += ctx.measureText(seg.text).width;
        } else if (seg.type === 'slot') {
          const minW = mm(seg.minW);
          const padX = mm(2.0);
          // Optional adaptive width when text exceeds minW slightly, otherwise auto-shrink cleanly
          let slotW = minW;
          const val = seg.value || '';
          const maxAllowW = mm(seg.maxW || seg.minW + 4);
          let valSize = bodyFontPx;
          if (val) {
            ctx.font = `600 ${bodyFontPx}px ${bodyFamily}`;
            const natW = ctx.measureText(val).width + padX * 2;
            if (natW > minW && natW <= maxAllowW) {
              slotW = natW;
            } else if (natW > maxAllowW) {
              slotW = maxAllowW;
              valSize = measureFittedSlotFont(ctx, val, slotW - padX * 2, bodyFontPx, bodyMinSlotPx, bodyFamily, '600');
            }
          }

          // Crisp underline
          const lineY = yBaseline + mm(1.1);
          ctx.beginPath();
          ctx.moveTo(x, lineY);
          ctx.lineTo(x + slotW, lineY);
          ctx.strokeStyle = pal.primary;
          ctx.lineWidth = pt(0.85);
          ctx.stroke();

          if (val) {
            ctx.font = `600 ${valSize}px ${bodyFamily}`;
            ctx.fillStyle = pal.primary;
            ctx.textAlign = 'center';
            ctx.fillText(val, x + slotW / 2, yBaseline - mm(0.05));
            ctx.textAlign = 'left';
          }
          x += slotW + mm(0.8);
        }
      }
    }

    const p1y = mm(103.8);
    drawBodySegments(p1y, 10, [
      { type: 'text', text: `${st.formula} ` },
      { type: 'slot', value: st.name, minW: 90, maxW: 95 },
      { type: 'text', text: ` a fost ${st.verb} ca ${st.role} cu binecuvântare` },
    ]);
    drawBodySegments(p1y + lineStep, 0, [
      { type: 'text', text: 'în data de ' },
      { type: 'slot', value: st.date, minW: 54, maxW: 62 },
      { type: 'text', text: ', ca urmare a hotărârii adunării generale a Bisericii Creștine' },
    ]);
    drawBodySegments(p1y + lineStep * 2, 0, [
      { type: 'text', text: 'Adventiste de Ziua a Șaptea din ' },
      { type: 'slot', value: st.assemblyChurch, minW: 90, maxW: 112 },
      { type: 'text', text: '.' },
    ]);

    const p2y = p1y + lineStep * 2 + paraGap;
    drawBodySegments(p2y, 10, [
      { type: 'text', text: 'Ceremonia a fost oficiată de pastorul ' },
      { type: 'slot', value: st.pastor, minW: 94, maxW: 116 },
      { type: 'text', text: ',' },
    ]);
    drawBodySegments(p2y + lineStep, 0, [
      { type: 'text', text: 'în Biserica ' },
      { type: 'slot', value: st.ceremonyChurch, minW: 89, maxW: 93 },
      { type: 'text', text: ', drept pentru care eliberăm prezentul certificat.' },
    ]);

    // 10. Footer scripture with gold vertical hairline
    const verseBarX = mm(40);
    const verseTextX = mm(44);
    const verseMaxW = mm(138);
    ctx.font = `italic 400 ${pt(12.8)}px 'EB Garamond', Georgia, serif`;
    const verseLines = wrapLines(ctx, st.verseText, verseMaxW);
    const verseLineH = pt(12.8) * 1.38;
    const footerBottomY = mm(193.0);
    const refBaselineY = footerBottomY - mm(0.8);
    const lastVerseBaselineY = refBaselineY - mm(6.0);
    const firstVerseBaselineY = lastVerseBaselineY - (verseLines.length - 1) * verseLineH;

    // Gold vertical bar spanning verse + ref
    ctx.beginPath();
    ctx.moveTo(verseBarX, firstVerseBaselineY - pt(10.0));
    ctx.lineTo(verseBarX, refBaselineY + pt(1.5));
    ctx.strokeStyle = pal.gold;
    ctx.lineWidth = pt(1.3);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = pal.muted;
    ctx.font = `italic 400 ${pt(12.8)}px 'EB Garamond', Georgia, serif`;
    verseLines.forEach((line, i) => {
      ctx.fillText(line, verseTextX, firstVerseBaselineY + i * verseLineH);
    });

    // Uppercase tracked verse ref
    ctx.fillStyle = pal.goldText;
    ctx.font = `600 ${pt(11)}px 'EB Garamond', Georgia, serif`;
    const refUpper = st.verseRef.toLocaleUpperCase('ro-RO');
    let rx = verseTextX;
    for (const ch of Array.from(refUpper)) {
      ctx.fillText(ch, rx, refBaselineY);
      rx += ctx.measureText(ch).width + pt(11) * 0.08;
    }

    // 11. Bottom-right PASTOR signature line (STRICTLY BLANK for handwritten signature!)
    const sigLeftX = mm(204.0);
    const sigW = mm(74.0);
    const sigLineY = mm(184.33);
    ctx.beginPath();
    ctx.moveTo(sigLeftX, sigLineY);
    ctx.lineTo(sigLeftX + sigW, sigLineY);
    ctx.strokeStyle = pal.primary;
    ctx.lineWidth = pt(0.9);
    ctx.stroke();

    ctx.fillStyle = pal.primary;
    ctx.font = `500 ${pt(13.8)}px 'Cinzel', 'EB Garamond', Georgia, serif`;
    drawSpacedText(ctx, 'PASTOR', sigLeftX + sigW / 2, sigLineY + mm(6.8), pt(13.8) * 0.1);

    return canvas;
  }

  async function generatePdfResult(rawState, options = {}) {
    const dpi = options.dpi || 300;
    const jsPdfCtor = (global.jspdf && global.jspdf.jsPDF) || global.jsPDF;
    if (!jsPdfCtor) {
      throw new Error('Biblioteca jsPDF nu este încărcată. Verifică conexiunea la internet.');
    }

    await waitForFonts();
    const st = normalizeState(rawState);
    const canvas = renderCertificateToCanvas(st, dpi);
    // PNG păstrează margini vectoriale perfect ascuțite și dimensiune redusă (~350-550 KB)
    const dataUrl = canvas.toDataURL('image/png');

    const pdf = new jsPdfCtor({
      orientation: 'landscape',
      unit: 'mm',
      format: [PAGE_W_MM, PAGE_H_MM],
      compress: true,
    });
    pdf.addImage(dataUrl, 'PNG', 0, 0, PAGE_W_MM, PAGE_H_MM, undefined, 'FAST');

    const filename = sanitizeFilename(st.blankMode ? 'Tipar-Alb' : st.name);
    const arrayBuffer = pdf.output('arraybuffer');
    const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
    const pdfDataUri = pdf.output('datauristring');
    const base64 = pdfDataUri.split(',')[1] || '';

    return {
      blob,
      base64,
      filename,
      widthPx: canvas.width,
      heightPx: canvas.height,
      dpi,
      sizeBytes: blob.size,
      normalizedState: st,
    };
  }

  async function downloadPdf(rawState, options = {}) {
    const res = await generatePdfResult(rawState, options);
    const url = URL.createObjectURL(res.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = res.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    return res;
  }

  global.CertPdfEngine = {
    PAGE_W_MM,
    PAGE_H_MM,
    SVG_PATHS,
    PALETTES,
    DEFAULT_VERSES,
    formatRomanianDateLong,
    formatRomanianDateShort,
    getConsacratVerb,
    getDefaultVerse,
    sanitizeFilename,
    normalizeState,
    waitForFonts,
    renderCertificateToCanvas,
    generatePdfResult,
    downloadPdf,
  };
})(window);
