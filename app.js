(() => {
  'use strict';

  const E = window.CertPdfEngine;
  const WEBHOOK_STORAGE_KEY = 'cert_hirotonire_email_webhook_v1';

  const state = {
    palette: 'bleumarin',
    blankMode: false,
    conference: 'Conferința Muntenia',
    formula: 'Fratele',
    role: 'prezbiter',
    name: 'Andrei Ionescu',
    date: '2026-03-14',
    assemblyChurch: 'București — Labirint',
    pastor: 'Gabriel Popescu',
    sameChurch: true,
    ceremonyChurch: '',
    nr: '',
    din: '',
    emailTo: '',
    emailCc: '',
    verseText: E.DEFAULT_VERSES.prezbiter.text,
    verseRef: E.DEFAULT_VERSES.prezbiter.ref,
    verseManuallyEdited: false,
  };

  const els = {
    uiBrandLogo: document.getElementById('uiBrandLogo'),
    certPage: document.getElementById('certPage'),
    certFrameSvg: document.getElementById('certFrameSvg'),
    certWatermark: document.getElementById('certWatermark'),
    certLogo: document.getElementById('certLogo'),
    certOrnament: document.getElementById('certOrnament'),
    certViewport: document.getElementById('certViewport'),
    certScaler: document.getElementById('certScaler'),
    stageMetaChip: document.getElementById('stageMetaChip'),
    btnBlankMode: document.getElementById('btnBlankMode'),
    paletteCards: document.querySelectorAll('[data-palette]'),
    formulaBtns: document.querySelectorAll('[data-formula]'),
    roleBtns: document.querySelectorAll('[data-role]'),
    inName: document.getElementById('inName'),
    inDate: document.getElementById('inDate'),
    datePreviewHint: document.getElementById('datePreviewHint'),
    inAssembly: document.getElementById('inAssembly'),
    inPastor: document.getElementById('inPastor'),
    chkSameChurch: document.getElementById('chkSameChurch'),
    ceremonyChurchWrap: document.getElementById('ceremonyChurchWrap'),
    inCeremony: document.getElementById('inCeremony'),
    inNr: document.getElementById('inNr'),
    inDin: document.getElementById('inDin'),
    inEmailTo: document.getElementById('inEmailTo'),
    inEmailCc: document.getElementById('inEmailCc'),
    inConference: document.getElementById('inConference'),
    inVerse: document.getElementById('inVerse'),
    inVerseRef: document.getElementById('inVerseRef'),
    btnFillSample: document.getElementById('btnFillSample'),
    btnClearForm: document.getElementById('btnClearForm'),
    btnDownloadPdf: document.getElementById('btnDownloadPdf'),
    btnSendEmail: document.getElementById('btnSendEmail'),
    btnPrint: document.getElementById('btnPrint'),
    emailStatusBar: document.getElementById('emailStatusBar'),
    emailStatusText: document.getElementById('emailStatusText'),
    btnOpenEmailCfg: document.getElementById('btnOpenEmailCfg'),
    btnOpenEmailCfgInline: document.getElementById('btnOpenEmailCfgInline'),
    emailCfgModal: document.getElementById('emailCfgModal'),
    btnCloseEmailCfg: document.getElementById('btnCloseEmailCfg'),
    inWebhookUrl: document.getElementById('inWebhookUrl'),
    btnSaveWebhook: document.getElementById('btnSaveWebhook'),
    btnClearWebhook: document.getElementById('btnClearWebhook'),
    toastRegion: document.getElementById('toastRegion'),
    pvConference: document.getElementById('pvConference'),
    pvNr: document.getElementById('pvNr'),
    pvDin: document.getElementById('pvDin'),
    pvFormula: document.getElementById('pvFormula'),
    pvName: document.getElementById('pvName'),
    pvVerb: document.getElementById('pvVerb'),
    pvRole: document.getElementById('pvRole'),
    pvDate: document.getElementById('pvDate'),
    pvAssembly: document.getElementById('pvAssembly'),
    pvPastor: document.getElementById('pvPastor'),
    pvCeremony: document.getElementById('pvCeremony'),
    pvVerse: document.getElementById('pvVerse'),
    pvVerseRef: document.getElementById('pvVerseRef'),
  };

  function makeConcaveRect(x0, y0, x1, y1, r) {
    return (
      `M ${x0 + r},${y0} ` +
      `L ${x1 - r},${y0} A ${r},${r} 0 0,0 ${x1},${y0 + r} ` +
      `L ${x1},${y1 - r} A ${r},${r} 0 0,0 ${x1 - r},${y1} ` +
      `L ${x0 + r},${y1} A ${r},${r} 0 0,0 ${x0},${y1 - r} ` +
      `L ${x0},${y0 + r} A ${r},${r} 0 0,0 ${x0 + r},${y0} Z`
    );
  }

  function renderSvgArtwork(pal) {
    const outerD = makeConcaveRect(285, 76, 2895, 2024, 68);
    const innerD = makeConcaveRect(310, 101, 2870, 1999, 58);

    els.certFrameSvg.innerHTML =
      `<rect x="0" y="0" width="2970" height="2100" fill="${pal.bg}"/>` +
      `<rect x="0" y="0" width="166" height="2100" fill="${pal.primary}"/>` +
      `<rect x="166" y="0" width="12" height="2100" fill="${pal.goldBand}"/>` +
      `<rect x="178" y="0" width="32" height="2100" fill="${pal.primary}"/>` +
      `<rect x="210" y="0" width="10" height="2100" fill="${pal.bg}"/>` +
      `<path d="${outerD}" fill="none" stroke="${pal.gold}" stroke-width="5.2" stroke-linejoin="round"/>` +
      `<path d="${innerD}" fill="none" stroke="${pal.goldInner}" stroke-width="2.4" stroke-linejoin="round"/>`;

    const fullD = `${E.SVG_PATHS.bible} ${E.SVG_PATHS.flame}`;
    els.certWatermark.innerHTML = `<path d="${fullD}" fill="#C7A86E" fill-rule="evenodd" clip-rule="evenodd"/>`;

    els.certLogo.innerHTML =
      `<path d="${E.SVG_PATHS.bible}" fill="${pal.primary}" fill-rule="evenodd" clip-rule="evenodd"/>` +
      `<path d="${E.SVG_PATHS.flame}" fill="${pal.gold}" fill-rule="evenodd" clip-rule="evenodd"/>`;

    els.uiBrandLogo.innerHTML =
      `<path d="${E.SVG_PATHS.bible}" fill="#FAF7F0" fill-rule="evenodd" clip-rule="evenodd"/>` +
      `<path d="${E.SVG_PATHS.flame}" fill="#C9A660" fill-rule="evenodd" clip-rule="evenodd"/>`;

    const g = pal.gold;
    els.certOrnament.innerHTML =
      `<circle cx="14" cy="19" r="5" fill="${g}"/>` +
      `<line x1="20" y1="19" x2="516" y2="19" stroke="${g}" stroke-width="2.4"/>` +
      `<line x1="468" y1="12" x2="508" y2="19" stroke="${g}" stroke-width="1.6" opacity="0.8"/>` +
      `<line x1="468" y1="26" x2="508" y2="19" stroke="${g}" stroke-width="1.6" opacity="0.8"/>` +
      `<polygon points="560,3 576,19 560,35 544,19" fill="none" stroke="${g}" stroke-width="2.4"/>` +
      `<polygon points="560,11 568,19 560,27 552,19" fill="${g}"/>` +
      `<polygon points="530,19 538,12 546,19 538,26" fill="none" stroke="${g}" stroke-width="1.8"/>` +
      `<polygon points="574,19 582,12 590,19 582,26" fill="none" stroke="${g}" stroke-width="1.8"/>` +
      `<line x1="652" y1="12" x2="612" y2="19" stroke="${g}" stroke-width="1.6" opacity="0.8"/>` +
      `<line x1="652" y1="26" x2="612" y2="19" stroke="${g}" stroke-width="1.6" opacity="0.8"/>` +
      `<line x1="604" y1="19" x2="1100" y2="19" stroke="${g}" stroke-width="2.4"/>` +
      `<circle cx="1106" cy="19" r="5" fill="${g}"/>`;
  }

  function showToast(msg, type = 'info', duration = 4200) {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    els.toastRegion.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, duration);
  }

  function getWebhookUrl() {
    try { return (localStorage.getItem(WEBHOOK_STORAGE_KEY) || '').trim(); }
    catch (_) { return ''; }
  }

  function refreshEmailStatus() {
    const url = getWebhookUrl();
    if (url) {
      els.emailStatusBar.classList.add('configured');
      els.emailStatusText.textContent = 'Backend email gratuit conectat (Google Apps Script).';
    } else {
      els.emailStatusBar.classList.remove('configured');
      els.emailStatusText.textContent = 'Backend email neconfigurat — descarcă PDF instant sau conectează Varianta B.';
    }
  }

  function syncInputsFromState() {
    els.inName.value = state.name;
    els.inDate.value = state.date;
    els.inAssembly.value = state.assemblyChurch;
    els.inPastor.value = state.pastor;
    els.chkSameChurch.checked = state.sameChurch;
    els.ceremonyChurchWrap.classList.toggle('hidden', state.sameChurch);
    els.inCeremony.value = state.ceremonyChurch;
    els.inNr.value = state.nr;
    els.inDin.value = state.din;
    els.inEmailTo.value = state.emailTo;
    els.inEmailCc.value = state.emailCc;
    els.inConference.value = state.conference;
    els.inVerse.value = state.verseText;
    els.inVerseRef.value = state.verseRef;

    els.btnBlankMode.setAttribute('aria-pressed', String(state.blankMode));
    els.paletteCards.forEach((btn) => {
      const active = btn.getAttribute('data-palette') === state.palette;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', String(active));
    });
    els.formulaBtns.forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-formula') === state.formula));
    els.roleBtns.forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-role') === state.role));
  }

  function renderPreview() {
    const n = E.normalizeState(state);
    const pal = E.PALETTES[n.palette];

    els.certPage.setAttribute('data-palette', n.palette);
    renderSvgArtwork(pal);

    els.pvConference.textContent = n.conference;
    els.pvNr.textContent = n.nr;
    els.pvDin.textContent = n.din;
    els.pvFormula.textContent = n.formula;
    els.pvName.textContent = n.name;
    els.pvVerb.textContent = n.verb;
    els.pvRole.textContent = n.role;
    els.pvDate.textContent = n.date;
    els.pvAssembly.textContent = n.assemblyChurch;
    els.pvPastor.textContent = n.pastor;
    els.pvCeremony.textContent = n.ceremonyChurch;
    els.pvVerse.textContent = n.verseText;
    els.pvVerseRef.textContent = n.verseRef;

    els.datePreviewHint.textContent = state.date
      ? `Pe certificat: ${E.formatRomanianDateLong(state.date)}`
      : 'Ex: 14 martie 2026';

    const modeSuffix = n.blankMode ? ' · Tipar Alb' : '';
    els.stageMetaChip.textContent = `A4 Landscape · 297 × 210 mm · ${pal.label}${modeSuffix}`;

    updateScale();
  }

  function updateScale() {
    const isMobile = window.innerWidth <= 980;
    const certPxW = 1122.52;
    const certPxH = 793.70;
    if (isMobile) {
      const stageW = Math.max(240, els.certViewport.clientWidth - 4);
      const scale = Math.min(stageW / certPxW, 0.95);
      els.certViewport.style.height = `${Math.round(certPxH * scale + 14)}px`;
      els.certScaler.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(4)})`;
    } else {
      const rect = els.certViewport.getBoundingClientRect();
      const availW = Math.max(240, rect.width - 16);
      const availH = Math.max(180, rect.height - 16);
      const scale = Math.min(availW / certPxW, availH / certPxH, 1.08);
      els.certViewport.style.height = '';
      els.certScaler.style.transform = `scale(${scale.toFixed(4)})`;
    }
  }

  function openEmailCfg() {
    els.inWebhookUrl.value = getWebhookUrl();
    els.emailCfgModal.classList.remove('hidden');
  }

  function closeEmailCfg() {
    els.emailCfgModal.classList.add('hidden');
  }

  // Event bindings
  els.paletteCards.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.palette = btn.getAttribute('data-palette');
      syncInputsFromState();
      renderPreview();
    });
  });

  els.btnBlankMode.addEventListener('click', () => {
    state.blankMode = !state.blankMode;
    syncInputsFromState();
    renderPreview();
    showToast(state.blankMode ? 'Mod Tipar Alb activat — câmpurile sunt curățate pentru tipărire manuală.' : 'Mod Completat activat.');
  });

  els.formulaBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.formula = btn.getAttribute('data-formula');
      syncInputsFromState();
      renderPreview();
    });
  });

  els.roleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.role = btn.getAttribute('data-role');
      if (state.role === 'diaconiță') state.formula = 'Sora';
      if (!state.verseManuallyEdited) {
        const dv = E.getDefaultVerse(state.role);
        state.verseText = dv.text;
        state.verseRef = dv.ref;
      }
      syncInputsFromState();
      renderPreview();
    });
  });

  function bindText(el, key, onChange) {
    el.addEventListener('input', () => {
      state[key] = el.value;
      if (state.blankMode && ['name', 'date', 'assemblyChurch', 'pastor', 'ceremonyChurch', 'nr', 'din'].includes(key) && el.value.trim()) {
        state.blankMode = false;
        els.btnBlankMode.setAttribute('aria-pressed', 'false');
      }
      if (onChange) onChange();
      renderPreview();
    });
  }

  bindText(els.inName, 'name');
  bindText(els.inDate, 'date');
  bindText(els.inAssembly, 'assemblyChurch');
  bindText(els.inPastor, 'pastor');
  bindText(els.inCeremony, 'ceremonyChurch');
  bindText(els.inNr, 'nr');
  bindText(els.inDin, 'din');
  bindText(els.inEmailTo, 'emailTo');
  bindText(els.inEmailCc, 'emailCc');
  bindText(els.inConference, 'conference');
  bindText(els.inVerse, 'verseText', () => { state.verseManuallyEdited = true; });
  bindText(els.inVerseRef, 'verseRef', () => { state.verseManuallyEdited = true; });

  els.chkSameChurch.addEventListener('change', () => {
    state.sameChurch = els.chkSameChurch.checked;
    els.ceremonyChurchWrap.classList.toggle('hidden', state.sameChurch);
    if (!state.sameChurch && !state.ceremonyChurch) {
      state.ceremonyChurch = state.assemblyChurch;
      els.inCeremony.value = state.ceremonyChurch;
    }
    renderPreview();
  });

  els.btnFillSample.addEventListener('click', () => {
    state.blankMode = false;
    state.formula = 'Fratele';
    state.role = 'prezbiter';
    state.name = 'Andrei Ionescu';
    state.date = '2026-03-14';
    state.assemblyChurch = 'București — Labirint';
    state.pastor = 'Alexandru-Gabriel Constantinescu';
    state.sameChurch = true;
    state.ceremonyChurch = '';
    state.nr = '';
    state.din = '';
    state.verseManuallyEdited = false;
    state.verseText = E.DEFAULT_VERSES.prezbiter.text;
    state.verseRef = E.DEFAULT_VERSES.prezbiter.ref;
    syncInputsFromState();
    renderPreview();
    showToast('Exemplu încărcat.');
  });

  els.btnClearForm.addEventListener('click', () => {
    state.name = '';
    state.date = '';
    state.assemblyChurch = '';
    state.pastor = '';
    state.ceremonyChurch = '';
    state.nr = '';
    state.din = '';
    syncInputsFromState();
    renderPreview();
  });

  els.btnDownloadPdf.addEventListener('click', async () => {
    const orig = els.btnDownloadPdf.innerHTML;
    els.btnDownloadPdf.disabled = true;
    try {
      const res = await E.downloadPdf(state, { dpi: 300 });
      const kb = Math.round(res.sizeBytes / 1024);
      showToast(`PDF descărcat (${res.filename}, ${res.widthPx}×${res.heightPx} px, ${kb} KB).`, 'success');
    } catch (err) {
      showToast(`Eroare la generarea PDF: ${err.message}`, 'error', 6000);
    } finally {
      els.btnDownloadPdf.disabled = false;
      els.btnDownloadPdf.innerHTML = orig;
    }
  });

  els.btnSendEmail.addEventListener('click', async () => {
    const webhookUrl = getWebhookUrl();
    if (!webhookUrl) {
      openEmailCfg();
      showToast('Configurează mai întâi URL-ul gratuit Google Apps Script.', 'info');
      return;
    }
    const to = state.emailTo.trim();
    if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) {
      els.inEmailTo.focus();
      showToast('Introdu adresa de email validă a pastorului.', 'error');
      return;
    }

    const orig = els.btnSendEmail.innerHTML;
    els.btnSendEmail.disabled = true;
    try {
      const pdfRes = await E.generatePdfResult(state, { dpi: 300 });
      const n = pdfRes.normalizedState;
      const subjectName = n.blankMode ? 'Tipar Alb' : (n.name || 'Certificat');
      const payload = {
        to,
        cc: state.emailCc.trim(),
        subject: `📜 Certificat de hirotonire - ${subjectName}`,
        filename: pdfRes.filename,
        pdfBase64: pdfRes.base64,
        summary: {
          formula: n.formula,
          role: n.role,
          name: n.name,
          date: n.date,
          assemblyChurch: n.assemblyChurch,
          pastor: n.pastor,
          ceremonyChurch: n.ceremonyChurch,
          nr: n.nr,
          din: n.din,
          palette: n.palette,
        },
      };

      // text/plain evită preflight OPTIONS CORS cu Google Apps Script Web App
      const resp = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
      const txt = await resp.text();
      let json = null;
      try { json = JSON.parse(txt); } catch (_) { /* ok */ }
      if (!resp.ok || (json && json.ok === false)) {
        throw new Error((json && json.error) || `Răspuns HTTP ${resp.status}`);
      }
      showToast(`Email trimis cu succes către ${to}${payload.cc ? ` (CC: ${payload.cc})` : ''}!`, 'success', 5500);
    } catch (err) {
      showToast(`Nu am putut trimite emailul: ${err.message}`, 'error', 6500);
    } finally {
      els.btnSendEmail.disabled = false;
      els.btnSendEmail.innerHTML = orig;
    }
  });

  els.btnPrint.addEventListener('click', () => window.print());

  els.btnOpenEmailCfg.addEventListener('click', openEmailCfg);
  els.btnOpenEmailCfgInline.addEventListener('click', openEmailCfg);
  els.btnCloseEmailCfg.addEventListener('click', closeEmailCfg);
  els.emailCfgModal.addEventListener('click', (e) => {
    if (e.target === els.emailCfgModal) closeEmailCfg();
  });

  els.btnSaveWebhook.addEventListener('click', () => {
    const val = els.inWebhookUrl.value.trim();
    if (val && !/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/i.test(val)) {
      showToast('URL invalid. Trebuie să înceapă cu https://script.google.com/macros/s/ și să se termine în /exec.', 'error', 5500);
      return;
    }
    try {
      if (val) localStorage.setItem(WEBHOOK_STORAGE_KEY, val);
      else localStorage.removeItem(WEBHOOK_STORAGE_KEY);
    } catch (_) { /* ignore */ }
    refreshEmailStatus();
    closeEmailCfg();
    showToast(val ? 'Backend email salvat local!' : 'URL șters.', 'success');
  });

  els.btnClearWebhook.addEventListener('click', () => {
    els.inWebhookUrl.value = '';
    try { localStorage.removeItem(WEBHOOK_STORAGE_KEY); } catch (_) { /* ignore */ }
    refreshEmailStatus();
    closeEmailCfg();
    showToast('Configurarea email a fost ștearsă.');
  });

  // Expose minimal debug/automation hook for testing
  window.__certApp = { state, renderPreview, syncInputsFromState };

  // Init
  syncInputsFromState();
  refreshEmailStatus();
  renderPreview();

  if (window.ResizeObserver) {
    new ResizeObserver(updateScale).observe(els.certViewport);
  }
  window.addEventListener('resize', updateScale);
  window.addEventListener('load', updateScale);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      renderPreview();
      updateScale();
    });
  }
})();
