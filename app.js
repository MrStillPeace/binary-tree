/* ==========================================================================
   app.js — Controller Terpadu STD Visual Studio (MLL • Tree & BST • Graph)
   Mengelola Materi Visual Interaktif, Kuis Kilat, Modal Rumus UAS, dan
   Mesin Simulasi 60fps Dua-Fase (Jeda 0,5 Detik) untuk 3 Topik!
   ========================================================================== */

(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const NODE_RADIUS = 28;
  const CODE_LINE_HEIGHT = 25;
  const CODE_READ_PAUSE_MS = 500;

  // =========================================================================
  // DOM REFERENCES
  // =========================================================================
  const el = {
    body: document.body,
    appRoot: document.getElementById('appRoot'),
    topNav: document.getElementById('topNav'),
    btnMenuOpen: document.getElementById('btnMenuOpen'),
    btnMenuClose: document.getElementById('btnMenuClose'),
    btnModeIndicator: document.getElementById('btnModeIndicator'),
    modeIndicatorIcon: document.getElementById('modeIndicatorIcon'),
    modeIndicatorText: document.getElementById('modeIndicatorText'),
    navDrawer: document.getElementById('navDrawer'),
    drawerTopicBtns: Array.from(document.querySelectorAll('[data-drawer-topic]')),
    topicBtns: Array.from(document.querySelectorAll('[data-topic-btn]')),
    modeBtns: Array.from(document.querySelectorAll('[data-mode-btn]')),
    btnCheatSheet: document.getElementById('btnCheatSheet'),
    cheatSheetDialog: document.getElementById('cheatSheetDialog'),

    // Guide View
    guideView: document.getElementById('guideView'),
    guideHero: document.getElementById('guideHero'),
    guideToc: document.getElementById('guideToc'),
    tocLaunchSim: document.getElementById('tocLaunchSim'),
    tocLaunchPseudo: document.getElementById('tocLaunchPseudo'),
    guideContent: document.getElementById('guideContent'),

    // Pseudocode View
    pseudoView: document.getElementById('pseudoView'),
    pseudoHero: document.getElementById('pseudoHero'),
    pseudoQuickNav: document.getElementById('pseudoQuickNav'),
    pseudoCards: document.getElementById('pseudoCards'),

    // Studio View
    studioView: document.getElementById('studioView'),
    simTopicBadge: document.getElementById('simTopicBadge'),
    simTopicIcon: document.getElementById('simTopicIcon'),
    simTopicTitle: document.getElementById('simTopicTitle'),
    btnPrev: document.getElementById('btnPrev'),
    btnPlay: document.getElementById('btnPlay'),
    btnPlayLabel: document.getElementById('btnPlayLabel'),
    iconPlay: document.getElementById('iconPlay'),
    iconPause: document.getElementById('iconPause'),
    btnNext: document.getElementById('btnNext'),
    btnReset: document.getElementById('btnReset'),
    jumpSelect: document.getElementById('jumpSelect'),
    speedBtns: Array.from(document.querySelectorAll('.speed-btn')),
    stepCounter: document.getElementById('stepCounter'),
    btnRecord: document.getElementById('btnRecord'),
    btnExitRecord: document.getElementById('btnExitRecord'),
    progressFill: document.getElementById('progressFill'),
    mobileViewBtns: Array.from(document.querySelectorAll('.mview-btn')),

    codeTablist: document.getElementById('codeTablist'),
    codeViewport: document.getElementById('codeViewport'),
    codeWaitPill: document.getElementById('codeWaitPill'),
    callStackText: document.getElementById('callStackText'),

    canvasStage: document.getElementById('canvasStage'),
    bstSvg: document.getElementById('bstSvg'),
    bstLayersGroup: document.getElementById('bstLayersGroup'),
    layerRuler: document.getElementById('layerRuler'),
    layerEdges: document.getElementById('layerEdges'),
    layerRootPtr: document.getElementById('layerRootPtr'),
    layerNodes: document.getElementById('layerNodes'),
    layerMarker: document.getElementById('layerMarker'),
    layerNullMiss: document.getElementById('layerNullMiss'),
    layerFlyCopy: document.getElementById('layerFlyCopy'),
    layerBubble: document.getElementById('layerBubble'),
    layerDynamicSim: document.getElementById('layerDynamicSim'),
    flyOverlay: document.getElementById('flyOverlay'),

    blueprintOverlay: document.getElementById('blueprintOverlay'),
    customBlueprintOverlay: document.getElementById('customBlueprintOverlay'),
    traversalLegend: document.getElementById('traversalLegend'),
    legendTitle: document.getElementById('legendTitle'),
    legendRule: document.getElementById('legendRule'),
    hudCard: document.getElementById('hudCard'),
    hudTitle: document.getElementById('hudTitle'),
    hudValue: document.getElementById('hudValue'),
    hudDetail: document.getElementById('hudDetail'),

    consoleBox: document.getElementById('consoleBox'),
    consoleBody: document.getElementById('consoleBody'),

    subtitleBadge: document.getElementById('subtitleBadge'),
    subtitleIcon: document.getElementById('subtitleIcon'),
    subtitleBadgeText: document.getElementById('subtitleBadgeText'),
    subtitleText: document.getElementById('subtitleText')
  };

  // =========================================================================
  // SIMULATOR REGISTRY (3 BAB LENGKAP)
  // =========================================================================
  const SIM_CONFIGS = {
    mll: {
      icon: '🔗',
      title: 'MLL Studio',
      files: window.MLLSim.FILES,
      timeline: null,
      build: () => window.MLLSim.buildTimeline()
    },
    tree: {
      icon: '🌳',
      title: 'BST Studio',
      files: window.BSTApp.FILES,
      timeline: null,
      build: () => window.BSTApp.buildTimeline()
    },
    graph: {
      icon: '🕸️',
      title: 'Graph Studio',
      files: window.GraphSim.FILES,
      timeline: null,
      build: () => window.GraphSim.buildTimeline()
    }
  };

  function getSimTimeline(topic) {
    const cfg = SIM_CONFIGS[topic];
    if (!cfg.timeline) cfg.timeline = cfg.build();
    return cfg.timeline;
  }

  // =========================================================================
  // GLOBAL APP STATE
  // =========================================================================
  let currentTopic = 'mll';  // 'mll' | 'tree' | 'graph'
  let currentMode = 'guide'; // 'guide' | 'sim'

  let steps = [];
  let sections = [];
  let currentStepIdx = 0;
  let isPlaying = false;
  let speed = 1;
  let activeFile = '';
  let phaseTimer = null;
  let nextStepTimer = null;
  let renderGeneration = 0;
  let dynamicTabEls = [];
  let dynamicPanelMap = {};

  // Persistent SVG element maps for 60fps BST glide
  const nodeElMap = new Map();
  const edgeStateMap = new Map();
  let markerEl = null;

  // =========================================================================
  // SVG & DOM UTILITIES
  // =========================================================================
  function svgEl(tag, attrs, textContent) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        node.setAttribute(k, String(v));
      }
    }
    if (textContent !== undefined) node.textContent = textContent;
    return node;
  }

  function clearEl(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function shortenSegment(x1, y1, x2, y2, padStart, padEnd) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy) || 1;
    const ux = dx / dist;
    const uy = dy / dist;
    return {
      x1: x1 + ux * padStart,
      y1: y1 + uy * padStart,
      x2: x2 - ux * padEnd,
      y2: y2 - uy * padEnd
    };
  }

  // =========================================================================
  // BAGIAN A: MODE MATERI VISUAL & KUIS KILAT
  // =========================================================================
  function renderQuiz(topic, quizItems) {
    const container = el.guideContent.querySelector(`#quiz-${topic}`);
    if (!container || !quizItems) return;
    clearEl(container);

    const scoreBar = document.createElement('div');
    scoreBar.className = 'quiz-score-bar';
    scoreBar.innerHTML = `<span>Skor kamu: <strong id="qScore-${topic}">0</strong> / ${quizItems.length}</span><button type="button" class="quiz-reset-btn" data-qreset="${topic}">↻ Ulangi Kuis</button>`;
    container.appendChild(scoreBar);

    const answered = new Set();
    let score = 0;

    quizItems.forEach((item, qIdx) => {
      const box = document.createElement('div');
      box.className = 'quiz-item';

      const qTitle = document.createElement('p');
      qTitle.className = 'quiz-q';
      qTitle.textContent = `${qIdx + 1}. ${item.q}`;
      box.appendChild(qTitle);

      const optWrap = document.createElement('div');
      optWrap.className = 'quiz-options';

      const fb = document.createElement('div');
      fb.className = 'quiz-feedback';
      fb.hidden = true;

      item.options.forEach((optText, oIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-opt-btn';
        btn.textContent = `${String.fromCharCode(65 + oIdx)}. ${optText}`;
        btn.addEventListener('click', () => {
          if (answered.has(qIdx)) return;
          answered.add(qIdx);
          const isCorrect = oIdx === item.answer;
          if (isCorrect) score++;

          Array.from(optWrap.children).forEach((b, i) => {
            b.disabled = true;
            if (i === item.answer) b.classList.add('is-correct');
            else if (i === oIdx && !isCorrect) b.classList.add('is-wrong');
          });

          fb.hidden = false;
          fb.className = 'quiz-feedback ' + (isCorrect ? 'fb-ok' : 'fb-no');
          fb.textContent = (isCorrect ? '✅ Tepat! ' : '❌ Kurang tepat! ') + item.explain;

          const scoreEl = container.querySelector(`#qScore-${topic}`);
          if (scoreEl) scoreEl.textContent = String(score);
        });
        optWrap.appendChild(btn);
      });

      box.appendChild(optWrap);
      box.appendChild(fb);
      container.appendChild(box);
    });

    const resetBtn = scoreBar.querySelector('[data-qreset]');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => renderQuiz(topic, quizItems));
    }
  }

  function renderGuideTopic(topic) {
    const guide = window.STDGuides && window.STDGuides[topic];
    if (!guide) return;

    // 1. Hero Banner
    el.guideHero.className = `guide-hero tone-${guide.accent}`;
    el.guideHero.innerHTML = `
      <div class="hero-top-row">
        <span class="hero-badge">${guide.heroBadge}</span>
        <span class="hero-ref">${guide.slideRef}</span>
      </div>
      <h1 class="hero-title">${guide.heroTitle}</h1>
      <p class="hero-desc">${guide.heroDesc}</p>
      <div class="hero-highlights">
        ${guide.quickHighlights.map((h) => `
          <div class="hh-card">
            <span class="hh-icon" aria-hidden="true">${h.icon}</span>
            <div>
              <strong>${h.label}</strong>
              <span>${h.desc}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // 2. Sidebar TOC
    clearEl(el.guideToc);
    guide.toc.forEach((item, idx) => {
      const a = document.createElement('a');
      a.className = 'toc-link' + (idx === 0 ? ' active' : '');
      a.href = '#' + item.id;
      a.textContent = item.label;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const target = el.guideContent.querySelector('#' + item.id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          el.guideToc.querySelectorAll('.toc-link').forEach((l) => l.classList.toggle('active', l === a));
        }
      });
      el.guideToc.appendChild(a);
    });

    el.tocLaunchSim.textContent = `▶ Simulasi ${guide.shortTitle} Studio`;
    if (el.tocLaunchPseudo) {
      el.tocLaunchPseudo.textContent = `📝 Pseudocode ${guide.shortTitle}`;
    }

    // 3. Content HTML + Interactive Bindings + Quiz
    el.guideContent.innerHTML = guide.renderHtml();
    if (typeof guide.bindInteractions === 'function') {
      guide.bindInteractions(el.guideContent);
    }
    renderQuiz(topic, guide.quiz);

    // 4. CTA buttons inside guide to launch Simulator
    el.guideContent.querySelectorAll('[data-launch-sim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetTopic = btn.dataset.launchSim || currentTopic;
        setTopicAndMode(targetTopic, 'sim');
      });
    });

    // Scroll guide back to top
    el.guideView.scrollTo({ top: 0, behavior: 'instant' });
  }

  // =========================================================================
  // BAGIAN A2: PSEUDOCODE & BEDAH LOGIKA BARIS-PER-BARIS (MLL, TREE, GRAPH)
  // =========================================================================
  const PSEUDO_KEYWORDS = new Set([
    'procedure', 'endprocedure', 'function', 'endfunction',
    'kamus', 'algoritma', 'Type', 'if', 'then', 'else', 'endif',
    'while', 'do', 'endwhile', 'for', 'to', 'endfor',
    'return', 'and', 'or', 'not', 'input', 'output', 'pointer', 'of', 'array',
    'NIL', 'new', 'Primitif'
  ]);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatPseudoLineHtml(line) {
    let html = '';
    let i = 0;
    const len = line.length;

    while (i < len) {
      // Komentar kurung kurawal { ... }
      if (line[i] === '{') {
        const end = line.indexOf('}', i);
        const slice = end === -1 ? line.slice(i) : line.slice(i, end + 1);
        html += `<span class="ptok-comment">${escapeHtml(slice)}</span>`;
        i = end === -1 ? len : end + 1;
        continue;
      }
      // String literal "..."
      if (line[i] === '"') {
        let j = i + 1;
        while (j < len && line[j] !== '"') j++;
        html += `<span class="ptok-string">${escapeHtml(line.slice(i, j + 1))}</span>`;
        i = j + 1;
        continue;
      }
      // Simbol panah & operator khusus algoritma
      if (line[i] === '←' || line[i] === '→' || line[i] === '≠') {
        html += `<span class="ptok-op">${line[i]}</span>`;
        i++;
        continue;
      }
      // Kata / Keyword
      if (/[A-Za-z_]/.test(line[i])) {
        let j = i;
        while (j < len && /[A-Za-z0-9_]/.test(line[j])) j++;
        const word = line.slice(i, j);
        if (PSEUDO_KEYWORDS.has(word)) {
          html += `<span class="ptok-kw">${escapeHtml(word)}</span>`;
        } else if (/^(integer|string|boolean|char|real|infotype|adrNode|adrClass|adrStudent|adrCourse|adrStudentMN|ElmClass|ElmStudent|ElmCourse|ElmStudentMN|ListClass|ListStudent|ListCourse|ListStudentMN|Node|Graph|Vertex|Neighbor|Queue|Stack)$/.test(word)) {
          html += `<span class="ptok-type">${escapeHtml(word)}</span>`;
        } else {
          html += escapeHtml(word);
        }
        i = j;
        continue;
      }
      // Angka
      if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z_]/.test(line[i - 1]))) {
        let j = i;
        while (j < len && /[0-9]/.test(line[j])) j++;
        html += `<span class="ptok-num">${line.slice(i, j)}</span>`;
        i = j;
        continue;
      }
      html += escapeHtml(line[i]);
      i++;
    }
    return html;
  }

  function renderPseudoTopic(topic) {
    const data = window.PseudoData && window.PseudoData[topic];
    if (!data || !el.pseudoView) return;

    // 1. Hero Banner
    el.pseudoHero.className = `guide-hero tone-${data.tone}`;
    el.pseudoHero.innerHTML = `
      <div class="hero-top-row">
        <span class="hero-badge">${data.heroBadge}</span>
        <div class="pseudo-hero-actions">
          <button type="button" class="hero-sim-cta hero-cta-secondary" data-pseudo-to-guide="${topic}">📖 Materi Visual</button>
          <button type="button" class="hero-sim-cta" data-pseudo-to-sim="${topic}">▶ Simulasi Studio</button>
        </div>
      </div>
      <h1 class="hero-title">${data.heroTitle}</h1>
      <p class="hero-desc">${data.heroDesc}</p>
    `;

    el.pseudoHero.querySelector('[data-pseudo-to-guide]')?.addEventListener('click', () => setTopicAndMode(topic, 'guide'));
    el.pseudoHero.querySelector('[data-pseudo-to-sim]')?.addEventListener('click', () => setTopicAndMode(topic, 'sim'));

    // 2. Quick-jump algorithm pills
    clearEl(el.pseudoQuickNav);
    data.items.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pseudo-pill-btn${idx === 0 ? ' active' : ''}`;
      btn.textContent = `${idx + 1}. ${item.title.split('—')[0].trim()}`;
      btn.addEventListener('click', () => {
        el.pseudoQuickNav.querySelectorAll('.pseudo-pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
        const target = document.getElementById(`pcard-${item.id}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      el.pseudoQuickNav.appendChild(btn);
    });

    // 3. Render interactive pseudocode cards
    clearEl(el.pseudoCards);
    data.items.forEach((item) => {
      const card = document.createElement('article');
      card.id = `pcard-${item.id}`;
      card.className = `pseudo-card tone-${data.tone}`;

      let activeIdx = 0;

      const linesHtml = item.lines.map((ln, idx) => `
        <button type="button" class="pseudo-line-row${idx === 0 ? ' is-active' : ''}" data-pline-idx="${idx}">
          <span class="pseudo-line-num">${idx + 1}</span>
          <span class="pseudo-line-code">${formatPseudoLineHtml(ln.code)}</span>
        </button>
      `).join('');

      card.innerHTML = `
        <div class="pseudo-card-head">
          <div class="pseudo-card-title-wrap">
            <span class="pseudo-badge">${item.badge}</span>
            <h2 class="pseudo-card-title">${escapeHtml(item.title)}</h2>
          </div>
          <div class="pseudo-card-meta">
            <span class="pseudo-complexity">${escapeHtml(item.complexity)}</span>
            <button type="button" class="pseudo-copy-btn" aria-label="Salin Pseudocode">📋 Salin</button>
          </div>
        </div>

        <p class="pseudo-summary">${escapeHtml(item.summary)}</p>

        <div class="pseudo-split">
          <div class="pseudo-code-box" role="region" aria-label="Pseudocode ${escapeHtml(item.title)}">
            <div class="pseudo-code-bar">
              <span class="pseudo-code-bar-title">Algoritma (Klik baris untuk bedah)</span>
              <span class="pseudo-code-bar-count">${item.lines.length} baris</span>
            </div>
            <div class="pseudo-code-lines">${linesHtml}</div>
          </div>

          <div class="pseudo-explain-box">
            <div class="pseudo-explain-head">
              <span class="pseudo-explain-step" data-pstep-label>Baris 1 / ${item.lines.length}</span>
              <div class="pseudo-explain-nav">
                <button type="button" class="pseudo-step-btn" data-pstep-prev aria-label="Baris sebelumnya">← Prev</button>
                <button type="button" class="pseudo-step-btn" data-pstep-next aria-label="Baris berikutnya">Next →</button>
              </div>
            </div>

            <div class="pseudo-active-preview">
              <div class="pseudo-preview-label">Baris Sedang Dibedah:</div>
              <code class="pseudo-preview-code" data-pstep-code></code>
            </div>

            <div class="pseudo-explain-body">
              <div class="pseudo-preview-label">Penjelasan Logika:</div>
              <p class="pseudo-explain-text" data-pstep-text></p>
            </div>

            <div class="pseudo-tip-box">
              <strong>💡 Catatan UAS &amp; Code::Blocks:</strong>
              <span>${escapeHtml(item.tip)}</span>
            </div>
          </div>
        </div>
      `;

      const rowBtns = Array.from(card.querySelectorAll('.pseudo-line-row'));
      const stepLabel = card.querySelector('[data-pstep-label]');
      const stepCode = card.querySelector('[data-pstep-code]');
      const stepText = card.querySelector('[data-pstep-text]');
      const prevBtn = card.querySelector('[data-pstep-prev]');
      const nextBtn = card.querySelector('[data-pstep-next]');
      const copyBtn = card.querySelector('.pseudo-copy-btn');

      function selectLine(idx) {
        activeIdx = Math.max(0, Math.min(item.lines.length - 1, idx));
        const cur = item.lines[activeIdx];
        rowBtns.forEach((r, i) => r.classList.toggle('is-active', i === activeIdx));
        stepLabel.textContent = `Baris ${activeIdx + 1} / ${item.lines.length}`;
        stepCode.innerHTML = formatPseudoLineHtml(cur.code);
        stepText.textContent = cur.explain;
        prevBtn.disabled = activeIdx === 0;
        nextBtn.disabled = activeIdx === item.lines.length - 1;
      }

      rowBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => selectLine(idx));
      });
      prevBtn.addEventListener('click', () => selectLine(activeIdx - 1));
      nextBtn.addEventListener('click', () => selectLine(activeIdx + 1));

      copyBtn.addEventListener('click', () => {
        const plain = item.lines.map((l) => l.code).join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(plain).then(() => {
            copyBtn.textContent = '✓ Tersalin!';
            setTimeout(() => { copyBtn.textContent = '📋 Salin'; }, 1600);
          }).catch(() => {});
        }
      });

      selectLine(0);
      el.pseudoCards.appendChild(card);
    });

    el.pseudoView.scrollTo({ top: 0, behavior: 'instant' });
  }

  // =========================================================================
  // BAGIAN B: PANEL KODE C++ DINAMIS (MENDUKUNG MLL, BST, GRAPH)
  // =========================================================================
  function initCodePanelsForTopic(topic) {
    const files = SIM_CONFIGS[topic].files;
    clearEl(el.codeTablist);
    clearEl(el.codeViewport);
    dynamicTabEls = [];
    dynamicPanelMap = {};

    const fileEntries = Object.entries(files);
    const dotClasses = ['dot-h', 'dot-cpp', 'dot-main'];

    fileEntries.forEach(([fileId, fileObj], idx) => {
      // Tab button
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.id = `tab-${fileId.replace('.', '-')}`;
      tab.className = 'code-tab';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      tab.dataset.file = fileId;

      const dot = document.createElement('span');
      dot.className = `file-dot ${dotClasses[idx % dotClasses.length]}`;
      dot.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.textContent = fileObj.label;

      tab.appendChild(dot);
      tab.appendChild(label);
      el.codeTablist.appendChild(tab);
      dynamicTabEls.push(tab);

      // Tab panel
      const panel = document.createElement('div');
      panel.id = `panel-${fileId.replace('.', '-')}`;
      panel.className = 'code-tabpanel';
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      if (idx !== 0) panel.hidden = true;

      const surface = document.createElement('div');
      surface.className = 'code-surface';
      surface.dataset.fileSurface = fileId;

      const bar = document.createElement('div');
      bar.className = 'active-line-bar';
      bar.dataset.highlightBar = fileId;

      const linesWrap = document.createElement('div');
      linesWrap.className = 'code-lines';
      linesWrap.dataset.linesContainer = fileId;

      fileObj.lines.forEach((rawLine, lineIdx) => {
        const lineNum = lineIdx + 1;
        const row = document.createElement('div');
        row.className = 'code-line';
        row.dataset.line = String(lineNum);

        const numSpan = document.createElement('span');
        numSpan.className = 'line-num';
        numSpan.textContent = String(lineNum);
        row.appendChild(numSpan);

        const textSpan = document.createElement('span');
        textSpan.className = 'line-text';

        const tokens = window.BSTApp.tokenizeCppLine(rawLine);
        if (tokens.length === 0) {
          textSpan.textContent = ' ';
        } else {
          for (const tok of tokens) {
            if (tok.type === 'plain' || tok.type === 'ident') {
              textSpan.appendChild(document.createTextNode(tok.text));
            } else {
              const span = document.createElement('span');
              span.className = 'tok-' + tok.type;
              span.textContent = tok.text;
              textSpan.appendChild(span);
            }
          }
        }
        row.appendChild(textSpan);
        linesWrap.appendChild(row);
      });

      surface.appendChild(bar);
      surface.appendChild(linesWrap);
      panel.appendChild(surface);
      el.codeViewport.appendChild(panel);
      dynamicPanelMap[fileId] = panel;
    });

    activeFile = fileEntries[0] ? fileEntries[0][0] : '';

    // Bind click & arrow-key nav on code tabs
    dynamicTabEls.forEach((tab, idx) => {
      tab.addEventListener('click', () => switchFileTab(tab.dataset.file));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const dir = e.key === 'ArrowRight' ? 1 : -1;
          const nextTab = dynamicTabEls[(idx + dir + dynamicTabEls.length) % dynamicTabEls.length];
          nextTab.focus();
          switchFileTab(nextTab.dataset.file);
        }
      });
    });
  }

  function switchFileTab(fileId) {
    activeFile = fileId;
    dynamicTabEls.forEach((tab) => {
      const selected = tab.dataset.file === fileId;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });
    for (const [fId, panel] of Object.entries(dynamicPanelMap)) {
      panel.hidden = fId !== fileId;
    }
  }

  function highlightCodeLine(fileId, lineNumber) {
    if (activeFile !== fileId) switchFileTab(fileId);

    el.codeViewport.querySelectorAll('.code-line.is-active').forEach((n) => n.classList.remove('is-active'));
    el.codeViewport.querySelectorAll('.active-line-bar').forEach((bar) => bar.classList.remove('visible'));

    const surface = el.codeViewport.querySelector(`[data-file-surface="${fileId}"]`);
    const bar = el.codeViewport.querySelector(`[data-highlight-bar="${fileId}"]`);
    if (!surface || !bar) return;

    const targetRow = surface.querySelector(`.code-line[data-line="${lineNumber}"]`);
    if (targetRow) targetRow.classList.add('is-active');

    const cssLineHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--line-height')) || CODE_LINE_HEIGHT;
    const offsetY = targetRow ? targetRow.offsetTop : 8 + (lineNumber - 1) * cssLineHeight;
    bar.style.transform = `translateY(${offsetY}px)`;
    bar.classList.add('visible');

    const vpHeight = el.codeViewport.clientHeight;
    if (vpHeight > 0) {
      const targetTop = Math.max(0, offsetY - vpHeight * 0.42);
      el.codeViewport.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  }

  // =========================================================================
  // BAGIAN C: RENDERER BST 60FPS ORIGINAL (100% UTUH!)
  // =========================================================================
  function clearBstCanvas() {
    for (const entry of nodeElMap.values()) entry.g.remove();
    nodeElMap.clear();
    for (const edgeObj of edgeStateMap.values()) {
      if (edgeObj.rafId) cancelAnimationFrame(edgeObj.rafId);
      edgeObj.line.remove();
    }
    edgeStateMap.clear();
    clearEl(el.layerRuler);
    clearEl(el.layerEdges);
    clearEl(el.layerRootPtr);
    clearEl(el.layerNodes);
    clearEl(el.layerMarker);
    clearEl(el.layerNullMiss);
    clearEl(el.layerFlyCopy);
    clearEl(el.layerBubble);
    markerEl = null;
  }

  function renderBstBlueprint(mode, highlightPart) {
    const isBlueprint = mode === 'blueprint';
    el.blueprintOverlay.classList.toggle('active', isBlueprint);
    if (!isBlueprint) return;

    const partIds = [
      'bpPartInfotype', 'bpPartAdr', 'bpPartStruct',
      'bpPartInfo', 'bpPartLeftSlot', 'bpPartRightSlot',
      'bpPartLeft', 'bpPartRight'
    ];
    const focusMap = {
      all:      partIds,
      infotype: ['bpPartInfotype', 'bpPartInfo'],
      adrNode:  ['bpPartAdr', 'bpPartStruct'],
      struct:   ['bpPartStruct', 'bpPartInfo', 'bpPartLeftSlot', 'bpPartRightSlot'],
      info:     ['bpPartStruct', 'bpPartInfo', 'bpPartInfotype'],
      left:     ['bpPartStruct', 'bpPartLeftSlot', 'bpPartLeft'],
      right:    ['bpPartStruct', 'bpPartRightSlot', 'bpPartRight']
    };
    const focused = new Set(focusMap[highlightPart || 'all'] || partIds);

    for (const id of partIds) {
      const node = document.getElementById(id);
      if (!node) continue;
      if (highlightPart === 'all') {
        node.classList.remove('bp-dim', 'bp-focus');
      } else if (focused.has(id)) {
        node.classList.remove('bp-dim');
        node.classList.add('bp-focus');
      } else {
        node.classList.remove('bp-focus');
        node.classList.add('bp-dim');
      }
    }
  }

  function renderCustomBlueprint(topic, mode, highlightPart) {
    const active = mode === 'blueprint';
    el.customBlueprintOverlay.classList.toggle('active', active);
    if (!active) return;

    if (topic === 'mll') {
      const p1 = el.customBlueprintOverlay.querySelector('#bpMll1toN');
      const p2 = el.customBlueprintOverlay.querySelector('#bpMllMtoN');
      if (p1 && p2) {
        p1.classList.toggle('bp-dim', highlightPart === 'mton');
        p1.classList.toggle('bp-focus', highlightPart === '1ton');
        p2.classList.toggle('bp-dim', highlightPart === '1ton');
        p2.classList.toggle('bp-focus', highlightPart === 'mton');
      }
    } else if (topic === 'graph') {
      const pv = el.customBlueprintOverlay.querySelector('#bpGrVertex');
      const pn = el.customBlueprintOverlay.querySelector('#bpGrNeighbor');
      if (pv && pn) {
        pv.classList.toggle('bp-dim', highlightPart === 'neighbor');
        pv.classList.toggle('bp-focus', highlightPart === 'vertex');
        pn.classList.toggle('bp-dim', highlightPart === 'vertex');
        pn.classList.toggle('bp-focus', highlightPart === 'neighbor');
      }
    }
  }

  function createNodeSvgGroup(nodeData) {
    const g = svgEl('g', { class: 'bst-node-group', 'data-uid': nodeData.uid });
    g.style.transform = `translate(${nodeData.x}px, ${nodeData.y}px)`;

    const inner = svgEl('g', { class: 'bst-node-inner' });

    const stubL = svgEl('g', { class: 'null-stub-left' });
    stubL.appendChild(svgEl('line', { x1: -18, y1: 20, x2: -40, y2: 45, stroke: '#0284c7', 'stroke-width': 2.4, 'stroke-dasharray': '4 3', 'stroke-linecap': 'round' }));
    stubL.appendChild(svgEl('rect', { x: -74, y: 45, width: 64, height: 20, rx: 10, fill: '#e0f2fe', stroke: '#38bdf8', 'stroke-width': 1.5 }));
    stubL.appendChild(svgEl('text', { x: -42, y: 58.5, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 9.5, 'font-weight': 700, fill: '#0369a1' }, 'L: null'));

    const stubR = svgEl('g', { class: 'null-stub-right' });
    stubR.appendChild(svgEl('line', { x1: 18, y1: 20, x2: 40, y2: 45, stroke: '#ea580c', 'stroke-width': 2.4, 'stroke-dasharray': '4 3', 'stroke-linecap': 'round' }));
    stubR.appendChild(svgEl('rect', { x: 10, y: 45, width: 64, height: 20, rx: 10, fill: '#ffedd5', stroke: '#fb923c', 'stroke-width': 1.5 }));
    stubR.appendChild(svgEl('text', { x: 42, y: 58.5, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 9.5, 'font-weight': 700, fill: '#c2410c' }, 'R: null'));

    const circle = svgEl('circle', { class: 'bst-node-circle', cx: 0, cy: 0, r: NODE_RADIUS, filter: 'url(#nodeShadow)' });
    const text = svgEl('text', { class: 'bst-node-text', x: 0, y: 0 }, String(nodeData.value));
    const tagG = svgEl('g', { class: 'node-tag-group' });

    inner.appendChild(stubL);
    inner.appendChild(stubR);
    inner.appendChild(circle);
    inner.appendChild(text);
    inner.appendChild(tagG);
    g.appendChild(inner);

    el.layerNodes.appendChild(g);
    return { g, inner, circle, text, stubL, stubR, tagG };
  }

  function renderNodeTag(tagG, tagText, tone) {
    clearEl(tagG);
    if (!tagText) return;
    const palette = {
      emerald: { bg: '#d1fae5', stroke: '#10b981', fg: '#065f46' },
      rose:    { bg: '#ffe4e6', stroke: '#f43f5e', fg: '#9f1239' },
      indigo:  { bg: '#e0e7ff', stroke: '#6366f1', fg: '#3730a3' },
      amber:   { bg: '#fef3c7', stroke: '#f59e0b', fg: '#92400e' },
      sky:     { bg: '#e0f2fe', stroke: '#0ea5e9', fg: '#075985' }
    }[tone || 'indigo'];

    const w = Math.max(54, tagText.length * 7.8 + 18);
    tagG.appendChild(svgEl('rect', { x: -w / 2, y: 34, width: w, height: 22, rx: 11, fill: palette.bg, stroke: palette.stroke, 'stroke-width': 1.8 }));
    tagG.appendChild(svgEl('text', { x: 0, y: 48.5, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10.5, 'font-weight': 700, fill: palette.fg }, tagText));
  }

  function renderBstNodes(stepNodes) {
    const activeUids = new Set(stepNodes.map((n) => n.uid));
    for (const [uid, entry] of nodeElMap.entries()) {
      if (!activeUids.has(uid)) {
        entry.g.remove();
        nodeElMap.delete(uid);
      }
    }
    for (const n of stepNodes) {
      let entry = nodeElMap.get(n.uid);
      const isNew = !entry;
      if (isNew) {
        entry = createNodeSvgGroup(n);
        nodeElMap.set(n.uid, entry);
      }
      entry.g.style.transform = `translate(${n.x}px, ${n.y}px)`;
      entry.text.textContent = String(n.value);

      const classes = ['bst-node-group', `state-${n.state || 'normal'}`];
      if (n.dimmed) classes.push('is-dimmed');
      if (n.state === 'deleting') classes.push('is-deleting');
      if (n.state === 'creating' && isNew) classes.push('is-creating');
      if (n.state === 'printing') classes.push('is-printing');
      if (n.state === 'found') classes.push('is-found');
      entry.g.setAttribute('class', classes.join(' '));

      const showL = n.showNullPtrs === true || n.showNullPtrs === 'left';
      const showR = n.showNullPtrs === true || n.showNullPtrs === 'right';
      entry.stubL.style.display = showL ? '' : 'none';
      entry.stubR.style.display = showR ? '' : 'none';
      renderNodeTag(entry.tagG, n.tag, n.tagTone);
    }
  }

  function animateEdgeLine(edgeObj, target) {
    if (edgeObj.rafId) cancelAnimationFrame(edgeObj.rafId);
    const start = { x1: edgeObj.x1, y1: edgeObj.y1, x2: edgeObj.x2, y2: edgeObj.y2 };
    const distDelta = Math.abs(start.x1 - target.x1) + Math.abs(start.y1 - target.y1) +
                      Math.abs(start.x2 - target.x2) + Math.abs(start.y2 - target.y2);
    if (distDelta < 0.5) {
      edgeObj.line.setAttribute('x1', target.x1);
      edgeObj.line.setAttribute('y1', target.y1);
      edgeObj.line.setAttribute('x2', target.x2);
      edgeObj.line.setAttribute('y2', target.y2);
      return;
    }
    const duration = 620;
    const t0 = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - t0) / duration);
      const e = 1 - Math.pow(1 - p, 3);
      edgeObj.x1 = start.x1 + (target.x1 - start.x1) * e;
      edgeObj.y1 = start.y1 + (target.y1 - start.y1) * e;
      edgeObj.x2 = start.x2 + (target.x2 - start.x2) * e;
      edgeObj.y2 = start.y2 + (target.y2 - start.y2) * e;
      edgeObj.line.setAttribute('x1', edgeObj.x1.toFixed(1));
      edgeObj.line.setAttribute('y1', edgeObj.y1.toFixed(1));
      edgeObj.line.setAttribute('x2', edgeObj.x2.toFixed(1));
      edgeObj.line.setAttribute('y2', edgeObj.y2.toFixed(1));
      edgeObj.rafId = p < 1 ? requestAnimationFrame(tick) : null;
    }
    edgeObj.rafId = requestAnimationFrame(tick);
  }

  function renderBstEdges(stepNodes) {
    const byUid = new Map(stepNodes.map((n) => [n.uid, n]));
    const activeEdgeUids = new Set();
    for (const child of stepNodes) {
      if (!child.parentUid || child.isStaging) continue;
      const parent = byUid.get(child.parentUid);
      if (!parent) continue;
      activeEdgeUids.add(child.uid);
      const seg = shortenSegment(parent.x, parent.y, child.x, child.y, NODE_RADIUS + 2, NODE_RADIUS + 2);
      let edgeObj = edgeStateMap.get(child.uid);
      if (!edgeObj) {
        const line = svgEl('line', { class: 'bst-edge', x1: seg.x1, y1: seg.y1, x2: seg.x2, y2: seg.y2 });
        el.layerEdges.appendChild(line);
        edgeObj = { line, ...seg, rafId: null };
        edgeStateMap.set(child.uid, edgeObj);
      } else {
        animateEdgeLine(edgeObj, seg);
      }
      const cls = ['bst-edge'];
      if (child.edgeState === 'drawing') cls.push('edge-drawing');
      else if (child.edgeState === 'active') cls.push('edge-active');
      else if (child.edgeState === 'deleting') cls.push('edge-deleting');
      if (child.dimmed || parent.dimmed) cls.push('edge-dimmed');
      edgeObj.line.setAttribute('class', cls.join(' '));
    }
    for (const [uid, edgeObj] of edgeStateMap.entries()) {
      if (!activeEdgeUids.has(uid)) {
        if (edgeObj.rafId) cancelAnimationFrame(edgeObj.rafId);
        edgeObj.line.remove();
        edgeStateMap.delete(uid);
      }
    }
  }

  function renderRootPointer(rootPtr, stepNodes) {
    clearEl(el.layerRootPtr);
    if (!rootPtr || !rootPtr.visible) return;
    if (rootPtr.isNull) {
      const g = svgEl('g', { class: 'bubble-group' });
      g.appendChild(svgEl('rect', { x: 245, y: 155, width: 310, height: 108, rx: 20, fill: '#ffffff', stroke: '#a5b4fc', 'stroke-width': 2.5, 'stroke-dasharray': '7 5', filter: 'url(#nodeShadow)' }));
      g.appendChild(svgEl('rect', { x: 318, y: 173, width: 164, height: 34, rx: 17, fill: '#eef2ff', stroke: '#6366f1', 'stroke-width': 2 }));
      g.appendChild(svgEl('text', { x: 400, y: 194.5, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 13.5, 'font-weight': 700, fill: '#4338ca' }, 'root = nullptr'));
      g.appendChild(svgEl('text', { x: 400, y: 236, 'text-anchor': 'middle', 'font-family': 'Nunito, sans-serif', 'font-size': 14.5, 'font-weight': 800, fill: '#475569' }, 'Pohon masih kosong, belum ada node'));
      el.layerRootPtr.appendChild(g);
      return;
    }
    const rootNode = stepNodes.find((n) => n.uid === rootPtr.targetUid);
    if (!rootNode) return;
    const g = svgEl('g');
    const rx = rootNode.x;
    const ry = rootNode.y;
    g.appendChild(svgEl('rect', { x: rx - 34, y: ry - 76, width: 68, height: 24, rx: 12, fill: '#eef2ff', stroke: '#4f46e5', 'stroke-width': 2 }));
    g.appendChild(svgEl('text', { x: rx, y: ry - 60, 'text-anchor': 'middle', 'font-family': 'JetBrains Mono, monospace', 'font-size': 12.5, 'font-weight': 700, fill: '#4338ca' }, 'root'));
    g.appendChild(svgEl('line', { x1: rx, y1: ry - 52, x2: rx, y2: ry - NODE_RADIUS - 5, stroke: '#4f46e5', 'stroke-width': 2.6, 'marker-end': 'url(#rootArrow)' }));
    el.layerRootPtr.appendChild(g);
  }

  function renderMarker(marker) {
    if (!marker) {
      if (markerEl) markerEl.g.style.opacity = '0';
      return;
    }
    if (!markerEl) {
      const g = svgEl('g', { class: 'marker-group' });
      const pulseRing = svgEl('circle', { class: 'marker-ring-pulse', cx: 0, cy: 0, r: NODE_RADIUS + 8, fill: 'none', stroke: '#8b5cf6', 'stroke-width': 3 });
      const mainRing = svgEl('circle', { cx: 0, cy: 0, r: NODE_RADIUS + 7, fill: 'none', stroke: '#8b5cf6', 'stroke-width': 3.5, 'stroke-dasharray': '8 4' });
      const pill = svgEl('rect', { x: -44, y: -56, width: 88, height: 21, rx: 10.5, fill: '#8b5cf6' });
      const label = svgEl('text', { x: 0, y: -42, 'text-anchor': 'middle', 'font-family': 'Nunito, sans-serif', 'font-size': 11, 'font-weight': 800, fill: '#ffffff' });
      g.appendChild(pulseRing); g.appendChild(mainRing); g.appendChild(pill); g.appendChild(label);
      el.layerMarker.appendChild(g);
      markerEl = { g, pulseRing, mainRing, pill, label };
    }
    markerEl.g.style.opacity = '1';
    markerEl.g.style.transform = `translate(${marker.x}px, ${marker.y}px)`;
    const col = marker.color || '#0ea5e9';
    markerEl.mainRing.setAttribute('stroke', col);
    markerEl.pulseRing.setAttribute('stroke', col);
    markerEl.pulseRing.style.display = marker.pulse ? '' : 'none';
    markerEl.pill.setAttribute('fill', col);
    const lbl = marker.label || '';
    markerEl.label.textContent = lbl;
    const w = Math.max(66, lbl.length * 7 + 18);
    markerEl.pill.setAttribute('x', -w / 2);
    markerEl.pill.setAttribute('width', w);
    markerEl.pill.style.display = lbl ? '' : 'none';
    markerEl.label.style.display = lbl ? '' : 'none';
  }

  function renderBubble(bubble) {
    clearEl(el.layerBubble);
    if (!bubble) return;
    const tones = {
      left:    { bg: '#e0f2fe', stroke: '#0284c7', fg: '#0369a1' },
      right:   { bg: '#ffedd5', stroke: '#ea580c', fg: '#c2410c' },
      success: { bg: '#d1fae5', stroke: '#10b981', fg: '#065f46' },
      danger:  { bg: '#ffe4e6', stroke: '#f43f5e', fg: '#9f1239' },
      info:    { bg: '#eef2ff', stroke: '#6366f1', fg: '#3730a3' }
    };
    const pal = tones[bubble.tone || 'info'];
    const text = bubble.text;
    const w = Math.max(152, text.length * 7.6 + 26);
    const h = 34;
    let bx = bubble.x;
    let by = bubble.y - 82;
    if (by < 44) by = bubble.y + 66;
    bx = Math.max(w / 2 + 12, Math.min(800 - w / 2 - 12, bx));

    const g = svgEl('g', { class: 'bubble-group' });
    g.appendChild(svgEl('rect', { x: bx - w / 2, y: by - h / 2, width: w, height: h, rx: 14, fill: pal.bg, stroke: pal.stroke, 'stroke-width': 2.2, filter: 'url(#nodeShadow)' }));
    g.appendChild(svgEl('text', { x: bx, y: by + 4.5, 'text-anchor': 'middle', 'font-family': 'Nunito, sans-serif', 'font-size': 13, 'font-weight': 800, fill: pal.fg }, text));
    el.layerBubble.appendChild(g);
  }

  function renderNullMiss(nullMiss) {
    clearEl(el.layerNullMiss);
    if (!nullMiss) return;
    const g = svgEl('g', { class: 'bubble-group' });
    const x = Math.min(705, nullMiss.x);
    const y = nullMiss.y;
    g.appendChild(svgEl('circle', { cx: x, cy: y, r: 24, fill: '#ffe4e6', stroke: '#e11d48', 'stroke-width': 3, 'stroke-dasharray': '5 4' }));
    g.appendChild(svgEl('text', { x, y: y + 1, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'Fredoka, sans-serif', 'font-size': 22, 'font-weight': 700, fill: '#e11d48' }, '✕'));
    g.appendChild(svgEl('rect', { x: x - 92, y: y - 56, width: 158, height: 28, rx: 12, fill: '#e11d48', filter: 'url(#nodeShadow)' }));
    g.appendChild(svgEl('text', { x: x - 13, y: y - 38, 'text-anchor': 'middle', 'font-family': 'Nunito, sans-serif', 'font-size': 12.5, 'font-weight': 800, fill: '#ffffff' }, nullMiss.text));
    el.layerNullMiss.appendChild(g);
  }

  function renderFlyCopy(flyCopy) {
    clearEl(el.layerFlyCopy);
    if (!flyCopy) return;
    const g = svgEl('g', { class: 'marker-group' });
    g.style.transform = `translate(${flyCopy.fromX}px, ${flyCopy.fromY}px)`;
    g.appendChild(svgEl('circle', { cx: 0, cy: 0, r: 22, fill: '#10b981', stroke: '#ffffff', 'stroke-width': 3, filter: 'url(#glowGreen)' }));
    g.appendChild(svgEl('text', { x: 0, y: 1, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-family': 'Fredoka, sans-serif', 'font-size': 18, 'font-weight': 700, fill: '#ffffff' }, flyCopy.value));
    el.layerFlyCopy.appendChild(g);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        g.style.transition = 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease 0.55s';
        g.style.transform = `translate(${flyCopy.toX}px, ${flyCopy.toY}px) scale(1.12)`;
        g.style.opacity = '0';
      });
    });
  }

  function renderHeightRuler(ruler) {
    clearEl(el.layerRuler);
    if (!ruler || !ruler.visible) return;
    const g = svgEl('g', { class: 'bubble-group' });
    const levels = [{ lv: 1, y: 92, label: 'Tingkat 1' }, { lv: 2, y: 198, label: 'Tingkat 2' }, { lv: 3, y: 312, label: 'Tingkat 3' }];
    g.appendChild(svgEl('rect', { x: 18, y: 60, width: 88, height: 286, rx: 14, fill: 'rgba(255,255,255,0.92)', stroke: '#99f6e4', 'stroke-width': 2 }));
    g.appendChild(svgEl('line', { x1: 36, y1: 80, x2: 36, y2: 326, stroke: '#0d9488', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
    for (const item of levels) {
      g.appendChild(svgEl('line', { x1: 108, y1: item.y, x2: 760, y2: item.y, stroke: '#99f6e4', 'stroke-width': 1.5, 'stroke-dasharray': '6 6' }));
      g.appendChild(svgEl('circle', { cx: 36, cy: item.y, r: 5.5, fill: '#0d9488' }));
      g.appendChild(svgEl('text', { x: 47, y: item.y + 4, 'font-family': 'Nunito, sans-serif', 'font-size': 11.5, 'font-weight': 800, fill: '#0f766e' }, item.label));
    }
    if (ruler.leftHeight !== null) {
      const activeL = ruler.highlightSide === 'left';
      g.appendChild(svgEl('rect', { x: 138, y: 368, width: 158, height: 32, rx: 12, fill: activeL ? '#e0f2fe' : '#f1f5f9', stroke: activeL ? '#0284c7' : '#cbd5e1', 'stroke-width': 2 }));
      g.appendChild(svgEl('text', { x: 217, y: 388.5, 'text-anchor': 'middle', 'font-family': 'Nunito, sans-serif', 'font-size': 12.5, 'font-weight': 800, fill: activeL ? '#0369a1' : '#475569' }, `Tinggi Kiri = ${ruler.leftHeight}`));
    }
    if (ruler.rightHeight !== null) {
      const activeR = ruler.highlightSide === 'right' || ruler.highlightSide === 'winner';
      g.appendChild(svgEl('rect', { x: 472, y: 368, width: 168, height: 32, rx: 12, fill: activeR ? '#d1fae5' : '#f1f5f9', stroke: activeR ? '#10b981' : '#cbd5e1', 'stroke-width': 2.2 }));
      g.appendChild(svgEl('text', { x: 556, y: 388.5, 'text-anchor': 'middle', 'font-family': 'Nunito, sans-serif', 'font-size': 12.5, 'font-weight': 800, fill: activeR ? '#065f46' : '#475569' }, `Tinggi Kanan = ${ruler.rightHeight} ★`));
    }
    if (ruler.formula) {
      g.appendChild(svgEl('rect', { x: 235, y: 408, width: 330, height: 34, rx: 17, fill: ruler.highlightSide === 'winner' ? '#0f766e' : '#1e293b', filter: 'url(#nodeShadow)' }));
      g.appendChild(svgEl('text', { x: 400, y: 429.5, 'text-anchor': 'middle', 'font-family': 'Fredoka, sans-serif', 'font-size': 14.5, 'font-weight': 600, fill: '#ffffff' }, ruler.formula));
    }
    el.layerRuler.appendChild(g);
  }

  function launchFlyToken(flyToken) {
    if (!flyToken) return;
    const svgRect = el.bstSvg.getBoundingClientRect();
    const stageRect = el.canvasStage.getBoundingClientRect();
    if (!svgRect.width || !svgRect.height) return;
    const scale = Math.min(svgRect.width / 800, svgRect.height / 450);
    const offsetX = (svgRect.width - 800 * scale) / 2 + (svgRect.left - stageRect.left);
    const offsetY = (svgRect.height - 450 * scale) / 2 + (svgRect.top - stageRect.top);
    const startX = offsetX + flyToken.fromX * scale;
    const startY = offsetY + flyToken.fromY * scale;
    const endX = stageRect.width * 0.42;
    const endY = stageRect.height + 28;
    const badge = document.createElement('div');
    badge.className = 'flying-token';
    badge.textContent = flyToken.value;
    badge.style.left = `${startX}px`;
    badge.style.top = `${startY}px`;
    el.flyOverlay.appendChild(badge);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        badge.style.transform = `translate(${endX - startX}px, ${endY - startY}px) scale(0.65)`;
        badge.style.opacity = '0.15';
      });
    });
    setTimeout(() => badge.remove(), 760);
  }

  // =========================================================================
  // BAGIAN D: HUD, CONSOLE, SUBTITLE & MESIN PEMUTAR 2-FASE
  // =========================================================================
  function renderLegendAndHud(step) {
    if (step.traversalLegend) {
      el.traversalLegend.hidden = false;
      el.legendTitle.textContent = step.traversalLegend.title;
      el.legendRule.textContent = step.traversalLegend.rule;
    } else {
      el.traversalLegend.hidden = true;
    }
    if (step.hudCard) {
      el.hudCard.hidden = false;
      el.hudCard.className = `hud-card tone-${step.hudCard.tone || 'indigo'}`;
      el.hudTitle.textContent = step.hudCard.title;
      el.hudValue.textContent = step.hudCard.value;
      el.hudDetail.textContent = step.hudCard.detail;
    } else {
      el.hudCard.hidden = true;
    }
  }

  function renderConsole(lines, highlightId, isAnimated) {
    clearEl(el.consoleBody);
    if (!lines || lines.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'console-empty';
      empty.textContent = 'Belum ada output dicetak...';
      el.consoleBody.appendChild(empty);
      return;
    }
    let highlightedEl = null;
    lines.forEach((line) => {
      const row = document.createElement('div');
      const isHL = line.id === highlightId;
      row.className = 'console-line' + (isHL ? ' is-highlighted' : '');
      const prefix = document.createElement('span');
      prefix.className = 'console-prefix';
      prefix.textContent = line.prefix;
      row.appendChild(prefix);
      line.tokens.forEach((tok, idx) => {
        const span = document.createElement('span');
        const isNewest = isAnimated && isHL && idx === line.tokens.length - 1;
        span.className = 'console-token' + (isNewest ? ' is-newest' : '');
        span.textContent = tok;
        row.appendChild(span);
      });
      el.consoleBody.appendChild(row);
      if (isHL) highlightedEl = row;
    });
    if (highlightedEl) highlightedEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    else el.consoleBody.scrollTop = el.consoleBody.scrollHeight;
  }

  function renderSubtitle(step) {
    el.subtitleIcon.textContent = step.badge.icon;
    el.subtitleBadgeText.textContent = step.badge.label;
    el.subtitleBadge.className = `subtitle-badge badge-${step.badge.tone || 'blue'}`;
    el.subtitleText.classList.add('fade-swap');
    requestAnimationFrame(() => {
      el.subtitleText.textContent = step.subtitle;
      requestAnimationFrame(() => {
        el.subtitleText.classList.remove('fade-swap');
      });
    });
  }

  function updateControlsUI(step) {
    el.stepCounter.textContent = `${step.index + 1} / ${steps.length}`;
    const pct = ((step.index + 1) / Math.max(steps.length, 1)) * 100;
    el.progressFill.style.width = `${pct.toFixed(1)}%`;
    el.btnPrev.disabled = step.index === 0;
    el.btnNext.disabled = step.index === steps.length - 1;
    for (let i = sections.length - 1; i >= 0; i--) {
      if (step.index >= sections[i].stepIndex) {
        el.jumpSelect.value = String(sections[i].stepIndex);
        break;
      }
    }
  }

  function clearTimers() {
    if (phaseTimer) { clearTimeout(phaseTimer); phaseTimer = null; }
    if (nextStepTimer) { clearTimeout(nextStepTimer); nextStepTimer = null; }
    el.codeWaitPill.classList.remove('visible');
  }

  function applyCanvasPhase(step, withAnimations) {
    if (currentTopic === 'tree') {
      el.bstLayersGroup.style.display = '';
      clearEl(el.layerDynamicSim);
      el.customBlueprintOverlay.classList.remove('active');
      renderBstBlueprint(step.mode, step.blueprintHighlight);
      renderBstNodes(step.nodes || []);
      renderBstEdges(step.nodes || []);
      renderRootPointer(step.rootPointer, step.nodes || []);
      renderMarker(step.marker);
      renderBubble(step.bubble);
      renderNullMiss(step.nullMiss);
      renderHeightRuler(step.heightRuler);
      if (withAnimations && step.flyCopy) renderFlyCopy(step.flyCopy);
      else clearEl(el.layerFlyCopy);
      if (withAnimations && step.flyToken) launchFlyToken(step.flyToken);
    } else {
      el.bstLayersGroup.style.display = 'none';
      el.blueprintOverlay.classList.remove('active');
      renderCustomBlueprint(currentTopic, step.mode, step.blueprintHighlight);
      if (step.mode !== 'blueprint') {
        if (currentTopic === 'mll') {
          window.SimRenderers.renderMllCanvas(el.layerDynamicSim, step.scene);
        } else if (currentTopic === 'graph') {
          window.SimRenderers.renderGraphCanvas(el.layerDynamicSim, step.scene);
        }
      } else {
        clearEl(el.layerDynamicSim);
      }
    }

    renderLegendAndHud(step);
    renderConsole(step.consoleLines, step.highlightConsoleId, withAnimations);
  }

  function goToStep(index, opts) {
    if (!steps.length) return;
    const options = opts || {};
    const clamped = Math.max(0, Math.min(steps.length - 1, index));
    clearTimers();
    renderGeneration++;
    const gen = renderGeneration;

    currentStepIdx = clamped;
    const step = steps[clamped];

    highlightCodeLine(step.file, step.line);
    el.callStackText.textContent = step.callStack;
    renderSubtitle(step);
    updateControlsUI(step);

    if (options.useCodePause) {
      el.codeWaitPill.classList.add('visible');
      const pauseMs = Math.round(CODE_READ_PAUSE_MS / speed);
      phaseTimer = setTimeout(() => {
        if (gen !== renderGeneration) return;
        el.codeWaitPill.classList.remove('visible');
        applyCanvasPhase(step, true);
        if (isPlaying) {
          if (currentStepIdx < steps.length - 1) {
            const dwellMs = Math.round(step.duration / speed);
            nextStepTimer = setTimeout(() => {
              if (gen !== renderGeneration || !isPlaying) return;
              goToStep(currentStepIdx + 1, { useCodePause: true });
            }, dwellMs);
          } else {
            setPlaying(false);
          }
        }
      }, pauseMs);
    } else {
      applyCanvasPhase(step, false);
    }
  }

  function setPlaying(nextState) {
    isPlaying = nextState;
    el.iconPlay.hidden = isPlaying;
    el.iconPause.hidden = !isPlaying;
    el.btnPlayLabel.textContent = isPlaying ? 'Pause' : 'Play';
    el.btnPlay.setAttribute('aria-label', isPlaying ? 'Jeda Simulasi' : 'Putar Simulasi');

    if (isPlaying) {
      if (currentStepIdx >= steps.length - 1) goToStep(0, { useCodePause: true });
      else goToStep(currentStepIdx + 1, { useCodePause: true });
    } else {
      clearTimers();
    }
  }

  function setRecordMode(enabled) {
    el.appRoot.classList.toggle('record-mode', enabled);
    el.btnExitRecord.hidden = !enabled;
  }

  function mountSimulator(topic) {
    if (isPlaying) setPlaying(false);
    clearTimers();
    clearBstCanvas();
    clearEl(el.layerDynamicSim);

    const cfg = SIM_CONFIGS[topic];
    const data = getSimTimeline(topic);
    steps = data.steps;
    sections = data.sections;
    currentStepIdx = 0;

    el.simTopicIcon.textContent = cfg.icon;
    el.simTopicTitle.textContent = cfg.title;

    // Prepare custom blueprint overlay HTML
    if (topic === 'mll') {
      el.customBlueprintOverlay.innerHTML = window.SimRenderers.getMllBlueprintHtml();
    } else if (topic === 'graph') {
      el.customBlueprintOverlay.innerHTML = window.SimRenderers.getGraphBlueprintHtml();
    } else {
      el.customBlueprintOverlay.innerHTML = '';
    }

    initCodePanelsForTopic(topic);

    // Populate Jump Dropdown
    clearEl(el.jumpSelect);
    sections.forEach((sec) => {
      const opt = document.createElement('option');
      opt.value = String(sec.stepIndex);
      opt.textContent = sec.label;
      el.jumpSelect.appendChild(opt);
    });

    goToStep(0, { useCodePause: false });
  }

  // =========================================================================
  // BAGIAN E: SWITCHING TOPIK & MODE (MATERI <-> SIMULASI)
  // =========================================================================
  function setTopicAndMode(topic, mode) {
    const topicChanged = topic !== currentTopic;
    currentTopic = topic;
    currentMode = mode;

    if (mode !== 'sim') {
      if (isPlaying) setPlaying(false);
      if (el.appRoot.classList.contains('record-mode')) setRecordMode(false);
    }

    el.body.dataset.topic = currentTopic;
    el.body.dataset.mode = currentMode;

    // Sync top topic tabs & drawer topic buttons
    el.topicBtns.forEach((btn) => {
      const active = btn.dataset.topicBtn === currentTopic;
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    el.drawerTopicBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.drawerTopic === currentTopic);
    });

    // Sync mode switch & compact header indicator
    el.modeBtns.forEach((btn) => {
      const active = btn.dataset.modeBtn === currentMode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (el.modeIndicatorIcon && el.modeIndicatorText) {
      if (currentMode === 'sim') {
        el.modeIndicatorIcon.textContent = '🎬';
        el.modeIndicatorText.textContent = 'Simulasi';
      } else if (currentMode === 'pseudo') {
        el.modeIndicatorIcon.textContent = '📝';
        el.modeIndicatorText.textContent = 'Pseudocode';
      } else {
        el.modeIndicatorIcon.textContent = '📖';
        el.modeIndicatorText.textContent = 'Materi';
      }
    }

    // Toggle main views
    el.guideView.hidden = currentMode !== 'guide';
    if (el.pseudoView) el.pseudoView.hidden = currentMode !== 'pseudo';
    el.studioView.hidden = currentMode !== 'sim';

    if (currentMode === 'guide') {
      renderGuideTopic(currentTopic);
    } else if (currentMode === 'pseudo') {
      renderPseudoTopic(currentTopic);
    } else {
      if (topicChanged || steps.length === 0 || (steps[0] && (steps[0].engine || 'tree') !== (currentTopic === 'tree' ? 'tree' : currentTopic))) {
        mountSimulator(currentTopic);
      } else {
        requestAnimationFrame(() => {
          const step = steps[currentStepIdx];
          if (step) highlightCodeLine(step.file, step.line);
        });
      }
    }
  }

  // =========================================================================
  // BAGIAN F: NAVIGATION DRAWER & EVENT BINDINGS
  // =========================================================================
  function setupNavigationDrawer() {
    const drawer = el.navDrawer;
    const openBtn = el.btnMenuOpen;
    const closeBtn = el.btnMenuClose;
    if (!drawer || !openBtn) return { openDrawer: () => {}, closeDrawer: () => {} };

    const scroller = drawer.querySelector('.nav-drawer-scroller');
    const sheet = drawer.querySelector('.nav-drawer-sheet');
    let pendingAfterClose = null;

    async function openDrawer() {
      if (drawer.open) return;
      drawer.showModal();
      if (!CSS.supports('scroll-initial-target', 'nearest')) {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      }
      scroller.scrollTo({ left: 0, behavior: 'auto' });
    }

    function closeDrawer(afterCloseCb) {
      if (!drawer.open) {
        if (typeof afterCloseCb === 'function') afterCloseCb();
        return;
      }
      pendingAfterClose = typeof afterCloseCb === 'function' ? afterCloseCb : null;
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
    }

    function onDrawerOpened() {
      openBtn.setAttribute('aria-expanded', 'true');
    }

    function onDrawerClosed() {
      if (drawer.open) drawer.close();
      openBtn.setAttribute('aria-expanded', 'false');
      if (pendingAfterClose) {
        const cb = pendingAfterClose;
        pendingAfterClose = null;
        cb();
      }
    }

    const visibleThreshold = Math.min(0.02, 1 / Math.max(window.innerWidth, 320));
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) onDrawerClosed();
        if (entry.intersectionRatio >= 0.99 && drawer.open) onDrawerOpened();
      },
      { root: drawer, threshold: [visibleThreshold, 0.99] }
    );
    observer.observe(sheet);

    // Fallback backdrop fade untuk browser tanpa scroll-driven animations
    if (!CSS.supports('animation-timeline: scroll()')) {
      scroller.addEventListener('scroll', () => {
        const width = sheet.offsetWidth || 1;
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
        drawer.style.setProperty('--drawer-backdrop', String(ratio));
      }, { passive: true });
    }

    openBtn.addEventListener('click', openDrawer);
    if (el.btnModeIndicator) el.btnModeIndicator.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', () => closeDrawer());

    // Light-dismiss ketika klik di luar sheet
    drawer.addEventListener('click', (event) => {
      if (!sheet.contains(event.target)) closeDrawer();
    });

    // Tombol Escape
    drawer.addEventListener('cancel', (event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    });

    return { openDrawer, closeDrawer };
  }

  function bindEvents() {
    const drawerCtrl = setupNavigationDrawer();

    // Topic tabs click & keyboard arrows
    el.topicBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => setTopicAndMode(btn.dataset.topicBtn, currentMode));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const dir = e.key === 'ArrowRight' ? 1 : -1;
          const next = el.topicBtns[(idx + dir + el.topicBtns.length) % el.topicBtns.length];
          next.focus();
          setTopicAndMode(next.dataset.topicBtn, currentMode);
        }
      });
    });

    // Drawer topic buttons
    el.drawerTopicBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const topic = btn.dataset.drawerTopic;
        drawerCtrl.closeDrawer(() => setTopicAndMode(topic, currentMode));
      });
    });

    // Mode switch inside drawer
    el.modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.modeBtn;
        drawerCtrl.closeDrawer(() => setTopicAndMode(currentTopic, mode));
      });
    });

    el.tocLaunchSim.addEventListener('click', () => setTopicAndMode(currentTopic, 'sim'));
    if (el.tocLaunchPseudo) {
      el.tocLaunchPseudo.addEventListener('click', () => setTopicAndMode(currentTopic, 'pseudo'));
    }

    // Native <dialog> Cheat Sheet UAS + fallback backdrop light-dismiss
    if (el.btnCheatSheet && el.cheatSheetDialog) {
      el.btnCheatSheet.addEventListener('click', () => {
        if (isPlaying) setPlaying(false);
        drawerCtrl.closeDrawer(() => {
          el.cheatSheetDialog.showModal();
        });
      });
      el.cheatSheetDialog.addEventListener('click', (e) => {
        if (e.target === el.cheatSheetDialog) el.cheatSheetDialog.close();
      });
    }

    // Playback controls
    el.btnPlay.addEventListener('click', () => setPlaying(!isPlaying));
    el.btnNext.addEventListener('click', () => {
      if (isPlaying) setPlaying(false);
      if (currentStepIdx < steps.length - 1) goToStep(currentStepIdx + 1, { useCodePause: true });
    });
    el.btnPrev.addEventListener('click', () => {
      if (isPlaying) setPlaying(false);
      if (currentStepIdx > 0) goToStep(currentStepIdx - 1, { useCodePause: false });
    });
    el.btnReset.addEventListener('click', () => {
      if (isPlaying) setPlaying(false);
      goToStep(0, { useCodePause: false });
    });
    el.jumpSelect.addEventListener('change', (e) => {
      const targetIdx = Number(e.target.value);
      const wasPlaying = isPlaying;
      if (isPlaying) setPlaying(false);
      goToStep(targetIdx, { useCodePause: false });
      if (wasPlaying) setTimeout(() => setPlaying(true), 450);
    });
    el.speedBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        speed = Number(btn.dataset.speed) || 1;
        el.speedBtns.forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    el.btnRecord.addEventListener('click', () => setRecordMode(true));
    el.btnExitRecord.addEventListener('click', () => setRecordMode(false));

    // Mobile view switcher (Split / Visual / Code)
    el.mobileViewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.view || 'split';
        el.appRoot.classList.remove('mobile-view-split', 'mobile-view-visual', 'mobile-view-code');
        if (mode !== 'split') el.appRoot.classList.add(`mobile-view-${mode}`);
        el.mobileViewBtns.forEach((b) => b.classList.toggle('active', b === btn));
        if (mode !== 'visual') {
          const step = steps[currentStepIdx];
          if (step) requestAnimationFrame(() => highlightCodeLine(step.file, step.line));
        }
      });
    });

    // Swipe gestures on simulator canvas
    let touchStartX = 0;
    let touchStartY = 0;
    el.canvasStage.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    el.canvasStage.addEventListener('touchend', (e) => {
      if (currentMode !== 'sim' || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (isPlaying) setPlaying(false);
        if (dx < 0 && currentStepIdx < steps.length - 1) goToStep(currentStepIdx + 1, { useCodePause: true });
        else if (dx > 0 && currentStepIdx > 0) goToStep(currentStepIdx - 1, { useCodePause: false });
      }
    }, { passive: true });

    // Resize resync
    let resizeRaf = null;
    window.addEventListener('resize', () => {
      if (currentMode !== 'sim') return;
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        const step = steps[currentStepIdx];
        if (step) highlightCodeLine(step.file, step.line);
      });
    });

    // Keyboard shortcuts (hanya aktif saat mode Simulasi & dialog tertutup)
    document.addEventListener('keydown', (e) => {
      if (currentMode !== 'sim') return;
      if (el.cheatSheetDialog && el.cheatSheetDialog.open) return;
      if (el.navDrawer && el.navDrawer.open) return;
      const tag = e.target && e.target.tagName;
      if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setPlaying(!isPlaying);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (isPlaying) setPlaying(false);
        if (currentStepIdx < steps.length - 1) goToStep(currentStepIdx + 1, { useCodePause: true });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (isPlaying) setPlaying(false);
        if (currentStepIdx > 0) goToStep(currentStepIdx - 1, { useCodePause: false });
      } else if (e.key === 'r' || e.key === 'R') {
        setRecordMode(!el.appRoot.classList.contains('record-mode'));
      } else if (e.key === 'Escape' && el.appRoot.classList.contains('record-mode')) {
        setRecordMode(false);
      }
    });
  }

  // Mulai aplikasi pada Bab 1 (MLL) — Materi Visual!
  bindEvents();
  setTopicAndMode('mll', 'guide');
})();
