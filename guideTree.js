/* ==========================================================================
   guideTree.js — Materi Visual Lengkap, Diagram SVG Interaktif & Pembahasan
   Bab 2: Tree, Binary Tree, BST & Traversal (Slide 07_1 s.d. 07_4)
   ========================================================================== */

window.STDGuides = window.STDGuides || {};

(function (Guides) {
  'use strict';

  const TREE_GUIDE = {
    id: 'tree',
    title: 'Tree & Binary Search Tree',
    shortTitle: 'Tree & BST',
    accent: 'indigo',
    slideRef: 'Slide 07_1 • 07_2 • 07_3 • 07_4 — CDK2AAB4',
    heroBadge: 'BAB 2 • TREE, BINARY TREE, BST & TRAVERSAL',
    heroTitle: 'Struktur Hierarki Pohon Terbalik yang Super Cepat!',
    heroDesc:
      'Tree bukan data lurus seperti array atau linked list — bentuknya bercabang seperti pohon keluarga atau folder di komputer, tapi akarnya (Root) di atas! Di sini kamu bakal kuasai terminologi, 4 notasi tree, rumus Full/Complete Binary Tree, 4 kasus hapus BST, hingga 4 cara Traversal (Pre, In, Post, Level-Order).',
    quickHighlights: [
      { icon: '🌿', label: 'Terminologi & 4 Notasi', desc: 'Depth, Height, Venn, Bracket, Level' },
      { icon: '🧮', label: 'Rumus Binary Tree', desc: 'Full, Complete, Skewed, Array & NIL' },
      { icon: '🎯', label: 'BST Insert & Delete', desc: 'FIND + REPLACE (Successor/Predecessor)' },
      { icon: '🧭', label: 'DFS & BFS Traversal', desc: 'Pre, In, Post (Stack) & Level-Order (Queue)' }
    ],
    toc: [
      { id: 'tree-term', label: '1. Terminologi Tree Interaktif' },
      { id: 'tree-notasi', label: '2. 4 Notasi Tree & Exercise' },
      { id: 'tree-binary', label: '3. Binary Tree, Jenis & Kalkulator Rumus' },
      { id: 'tree-repr', label: '4. Array vs Linked List & Expression Tree' },
      { id: 'tree-bst', label: '5. BST & 4 Kasus Delete (Successor vs Predecessor)' },
      { id: 'tree-trav', label: '6. Traversal (Pre, In, Post & Level-Order Live)' },
      { id: 'tree-quiz', label: '7. Kuis Kilat UAS Tree' }
    ],

    renderHtml() {
      return `
        <!-- ==================== 1. TERMINOLOGI TREE ==================== -->
        <article id="tree-term" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">01</span> Tree Introduction (Slide 07_1 hal. 2–12)</div>
          <h2>Kamus Visual Terminologi Tree (Klik untuk Sorot!)</h2>
          <p class="lead-p">
            <strong>Tree</strong> adalah kumpulan <em>node</em> (simpul) yang dihubungkan oleh <em>edge</em> (garis) secara searah dari <strong>Root</strong> ke bawah, tanpa siklus (<em>acyclic connected graph</em>). Di dalam Tree, selalu ada <strong>tepat satu jalur unik</strong> dari Root ke setiap node!
          </p>

          <div class="interactive-toolbar" role="group" aria-label="Pilih istilah Tree untuk disorot">
            <span class="it-label">Klik istilah:</span>
            <button type="button" class="chip-btn active" data-term="root">👑 Root</button>
            <button type="button" class="chip-btn" data-term="parent">👨‍👧‍👦 Parent &amp; Children</button>
            <button type="button" class="chip-btn" data-term="leaves">🍃 Leaves (Daun)</button>
            <button type="button" class="chip-btn" data-term="siblings">👯 Siblings</button>
            <button type="button" class="chip-btn" data-term="path">🛤️ Path &amp; Length</button>
            <button type="button" class="chip-btn" data-term="depth">⬇️ Depth</button>
            <button type="button" class="chip-btn" data-term="height">⬆️ Height</button>
            <button type="button" class="chip-btn" data-term="ancestor">🧬 Ancestor / Descendant</button>
            <button type="button" class="chip-btn" data-term="subtree">🌳 Subtree F</button>
          </div>

          <figure class="visual-figure">
            <svg id="svgTreeTerm" viewBox="0 0 760 285" class="guide-svg" role="img" aria-label="Diagram pohon A sampai Q untuk mempelajari terminologi tree">
              <!-- Edges -->
              <g id="termEdges" stroke="#94a3b8" stroke-width="2.4" stroke-linecap="round">
                <line data-te="A-B" x1="380" y1="36" x2="72" y2="108"/>
                <line data-te="A-C" x1="380" y1="36" x2="162" y2="108"/>
                <line data-te="A-D" x1="380" y1="36" x2="262" y2="108"/>
                <line data-te="A-E" x1="380" y1="36" x2="380" y2="108"/>
                <line data-te="A-F" x1="380" y1="36" x2="528" y2="108"/>
                <line data-te="A-G" x1="380" y1="36" x2="660" y2="108"/>

                <line data-te="D-H" x1="262" y1="108" x2="236" y2="184"/>
                <line data-te="E-I" x1="380" y1="108" x2="334" y2="184"/>
                <line data-te="E-J" x1="380" y1="108" x2="412" y2="184"/>
                <line data-te="F-K" x1="528" y1="108" x2="478" y2="184"/>
                <line data-te="F-L" x1="528" y1="108" x2="532" y2="184"/>
                <line data-te="F-M" x1="528" y1="108" x2="588" y2="184"/>
                <line data-te="G-N" x1="660" y1="108" x2="692" y2="184"/>

                <line data-te="J-P" x1="412" y1="184" x2="378" y2="252"/>
                <line data-te="J-Q" x1="412" y1="184" x2="446" y2="252"/>
              </g>

              <!-- Depth markers on left -->
              <g font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#64748b">
                <text x="12" y="40">Depth 0</text>
                <text x="12" y="112">Depth 1</text>
                <text x="12" y="188">Depth 2</text>
                <text x="12" y="256">Depth 3</text>
              </g>

              <!-- Nodes (Slide 6–11 exact tree A..Q) -->
              <g id="termNodes">
                ${[
                  ['A', 380, 36], ['B', 72, 108], ['C', 162, 108], ['D', 262, 108],
                  ['E', 380, 108], ['F', 528, 108], ['G', 660, 108],
                  ['H', 236, 184], ['I', 334, 184], ['J', 412, 184],
                  ['K', 478, 184], ['L', 532, 184], ['M', 588, 184], ['N', 692, 184],
                  ['P', 378, 252], ['Q', 446, 252]
                ].map(([id, x, y]) => `
                  <g class="term-node" data-tn="${id}" transform="translate(${x}, ${y})">
                    <circle r="20" fill="#ffffff" stroke="#475569" stroke-width="2.5"/>
                    <text y="1" text-anchor="middle" dominant-baseline="central" font-family="Fredoka, sans-serif" font-size="15.5" font-weight="700" fill="#0f172a">${id}</text>
                  </g>
                `).join('')}
              </g>
            </svg>
            <figcaption id="termExplain">
              <strong>👑 Root = A:</strong> Simpul paling puncak yang tidak memiliki parent. Semua jalur di dalam tree berawal dari Root (<code>Depth = 0</code>).
            </figcaption>
          </figure>

          <div class="warning-box">
            <div class="warn-icon" aria-hidden="true">⚠️</div>
            <div>
              <strong>Hati-hati Beda Definisi <code>Height</code> di Teori vs Kode C++!</strong>
              Di Slide Teori Tel-U (Slide 07_1 hal. 10), <strong>Height = jumlah EDGE</strong> terpanjang ke daun, jadi <em>semua Leaf punya Height = 0</em>, dan pohon di atas punya <strong>Height = 3</strong> (jalur A→E→J→P ada 3 garis).
              Sedangkan di beberapa kode C++ praktikum (seperti <code>getHeight</code> di BST Studio), tinggi dihitung dari <strong>jumlah tingkat/node</strong> (daun = 1, null = 0). Saat ujian teori, <strong>ikuti definisi jumlah edge (Leaf = 0)</strong> persis slide kuliah!
            </div>
          </div>
        </article>

        <!-- ==================== 2. 4 NOTASI TREE ==================== -->
        <article id="tree-notasi" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">02</span> 4 Cara Menuliskan Tree (Slide 07_1 hal. 14–19)</div>
          <h2>4 Notasi Representasi Tree (Sama Pohonnya, Beda Gaya!)</h2>
          <p>
            Satu pohon yang sama persis (Root <code>A</code> punya anak <code>B</code> dan <code>C</code>; <code>B</code> punya <code>D, E</code>; <code>E</code> punya <code>I, J</code>; <code>C</code> punya <code>F, G, H</code>) bisa digambar dengan <strong>4 cara</strong>:
          </p>

          <div class="notasi-grid-2">
            <!-- 1. Tree Diagram -->
            <div class="notasi-box">
              <div class="nb-head">1. Tree Diagram Notation (Node-Link)</div>
              <svg viewBox="0 0 320 185" class="guide-svg" role="img" aria-label="Tree diagram notation untuk pohon A sampai J">
                <g stroke="#64748b" stroke-width="2">
                  <line x1="160" y1="26" x2="96" y2="74"/><line x1="160" y1="26" x2="226" y2="74"/>
                  <line x1="96" y1="74" x2="54" y2="122"/><line x1="96" y1="74" x2="128" y2="122"/>
                  <line x1="128" y1="122" x2="98" y2="164"/><line x1="128" y1="122" x2="158" y2="164"/>
                  <line x1="226" y1="74" x2="186" y2="122"/><line x1="226" y1="74" x2="226" y2="122"/><line x1="226" y1="74" x2="270" y2="122"/>
                </g>
                ${[
                  ['A',160,26,'#eef2ff','#4f46e5'],['B',96,74,'#e0f2fe','#0284c7'],['C',226,74,'#ecfdf5','#059669'],
                  ['D',54,122,'#fff','#0284c7'],['E',128,122,'#fef3c7','#d97706'],
                  ['F',186,122,'#fff','#059669'],['G',226,122,'#fff','#059669'],['H',270,122,'#fff','#059669'],
                  ['I',98,164,'#fff','#d97706'],['J',158,164,'#fff','#d97706']
                ].map(([t,x,y,bg,st])=>`<g transform="translate(${x},${y})"><circle r="15" fill="${bg}" stroke="${st}" stroke-width="2.2"/><text y="1" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13" font-weight="700" fill="#0f172a">${t}</text></g>`).join('')}
              </svg>
            </div>

            <!-- 2. Venn Diagram -->
            <div class="notasi-box">
              <div class="nb-head">2. Venn Diagram Notation (Nested Sets)</div>
              <svg viewBox="0 0 320 185" class="guide-svg" role="img" aria-label="Venn diagram notation bersarang untuk pohon A sampai J">
                <!-- A outer -->
                <ellipse cx="160" cy="94" rx="148" ry="76" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
                <text x="32" y="96" font-family="Fredoka,sans-serif" font-size="14" font-weight="700" fill="#3730a3">A</text>
                <!-- B -->
                <ellipse cx="118" cy="96" rx="70" ry="56" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
                <text x="118" y="56" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="13" font-weight="700" fill="#0369a1">B</text>
                <!-- D -->
                <circle cx="72" cy="104" r="15" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
                <text x="72" y="105" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="#0f172a">D</text>
                <!-- E -->
                <ellipse cx="136" cy="106" rx="44" ry="34" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                <text x="136" y="84" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="#92400e">E</text>
                <circle cx="118" cy="112" r="13" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
                <text x="118" y="113" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700">I</text>
                <circle cx="154" cy="112" r="13" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/>
                <text x="154" y="113" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700">J</text>
                <!-- C -->
                <ellipse cx="244" cy="96" rx="54" ry="42" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
                <text x="244" y="70" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="13" font-weight="700" fill="#065f46">C</text>
                <circle cx="212" cy="102" r="13" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
                <text x="212" y="103" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700">F</text>
                <circle cx="244" cy="110" r="13" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
                <text x="244" y="111" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700">G</text>
                <circle cx="276" cy="102" r="13" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
                <text x="276" y="103" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700">H</text>
              </svg>
            </div>

            <!-- 3. Bracket Notation -->
            <div class="notasi-box">
              <div class="nb-head">3. Bracket Notation (Nested Parentheses)</div>
              <div class="bracket-showcase">
                <span class="br-l0">A</span> <span class="br-p0">(</span><span class="br-l1">B</span> <span class="br-p1">(</span>D <span class="br-l2">E</span> <span class="br-p2">(</span>I J<span class="br-p2">)</span><span class="br-p1">)</span> <span class="br-l1">C</span> <span class="br-p1">(</span>F G H<span class="br-p1">)</span><span class="br-p0">)</span>
              </div>
              <p class="nb-note">Aturan mudah: Setiap huruf yang diikuti tanda kurung <code>( ... )</code> adalah <strong>Parent</strong>, dan isi di dalam kurungnya adalah anak-anaknya!</p>
            </div>

            <!-- 4. Level Notation -->
            <div class="notasi-box">
              <div class="nb-head">4. Level Notation (Outlines / Tree View)</div>
              <pre class="outline-tree"><code>A               ← Level 0
├── B           ← Level 1
│   ├── D       ← Level 2
│   └── E       ← Level 2
│       ├── I   ← Level 3
│       └── J   ← Level 3
└── C           ← Level 1
    ├── F       ← Level 2
    ├── G       ← Level 2
    └── H       ← Level 2</code></pre>
            </div>
          </div>

          <section class="accordion" aria-label="Pembahasan Exercise Slide 07_1">
            <details>
              <summary>📝 Pembahasan Exercise Slide 19: Gambarkan Tree dari <code>a (b (c d) e f (g h))</code>!</summary>
              <div class="details-body">
                <p><strong>Cara baca santai step-by-step:</strong></p>
                <ol class="clean-list">
                  <li><code>a ( ... )</code> → <strong>a</strong> adalah Root, punya 3 anak di dalam kurung terluar: <code>b</code>, <code>e</code>, dan <code>f</code>!</li>
                  <li><code>b (c d)</code> → <strong>b</strong> punya 2 anak: <code>c</code> dan <code>d</code>.</li>
                  <li><code>e</code> (tanpa kurung sesudahnya) → <strong>e</strong> adalah Leaf (tidak punya anak).</li>
                  <li><code>f (g h)</code> → <strong>f</strong> punya 2 anak: <code>g</code> dan <code>h</code>.</li>
                </ol>
                <svg viewBox="0 0 420 175" class="guide-svg" style="max-width:420px;margin:8px auto;" role="img" aria-label="Jawaban pohon dari notasi kurung a (b (c d) e f (g h))">
                  <g stroke="#4f46e5" stroke-width="2.4">
                    <line x1="210" y1="28" x2="100" y2="86"/>
                    <line x1="210" y1="28" x2="210" y2="86"/>
                    <line x1="210" y1="28" x2="320" y2="86"/>
                    <line x1="100" y1="86" x2="62" y2="146"/>
                    <line x1="100" y1="86" x2="138" y2="146"/>
                    <line x1="320" y1="86" x2="282" y2="146"/>
                    <line x1="320" y1="86" x2="358" y2="146"/>
                  </g>
                  ${[['a',210,28,'#eef2ff'],['b',100,86,'#e0f2fe'],['e',210,86,'#d1fae5'],['f',320,86,'#fef3c7'],['c',62,146,'#fff'],['d',138,146,'#fff'],['g',282,146,'#fff'],['h',358,146,'#fff']].map(([t,x,y,bg])=>`<g transform="translate(${x},${y})"><circle r="17" fill="${bg}" stroke="#334155" stroke-width="2.2"/><text y="1" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="14.5" font-weight="700" fill="#0f172a">${t}</text></g>`).join('')}
                </svg>
              </div>
            </details>
          </section>
        </article>

        <!-- ==================== 3. BINARY TREE & KALKULATOR RUMUS ==================== -->
        <article id="tree-binary" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">03</span> Binary Tree &amp; Properti Rumus (Slide 07_2 hal. 3–13)</div>
          <h2>3 Jenis Binary Tree + Kalkulator Rumus Interaktif!</h2>
          <p>
            <strong>Binary Tree</strong> adalah pohon yang setiap node-nya punya <strong>maksimal 2 anak</strong> (<code>left</code> dan <code>right</code>; outdegree maks = 2).
            Perhatikan: posisi kiri dan kanan itu <strong>BERBEDA</strong> — node <code>A</code> dengan anak kiri <code>B</code> berbeda dengan <code>A</code> yang punya anak kanan <code>B</code>!
          </p>

          <div class="pill-grid-3">
            <div class="type-card">
              <div class="tc-title">1. Full Binary Tree</div>
              <svg viewBox="0 0 220 138" class="guide-svg" role="img" aria-label="Contoh Full Binary Tree">
                <g stroke="#4f46e5" stroke-width="2.2">
                  <line x1="110" y1="22" x2="64" y2="60"/><line x1="110" y1="22" x2="156" y2="60"/>
                  <line x1="64" y1="60" x2="36" y2="98"/><line x1="64" y1="60" x2="92" y2="98"/>
                  <line x1="92" y1="98" x2="72" y2="126"/><line x1="92" y1="98" x2="112" y2="126"/>
                </g>
                ${[[110,22,'32'],[64,60,'50'],[156,60,'75'],[36,98,'45'],[92,98,'17'],[72,126,'38'],[112,126,'40']].map(([x,y,t])=>`<circle cx="${x}" cy="${y}" r="12" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="10" font-weight="700">${t}</text>`).join('')}
              </svg>
              <p>Setiap node punya <strong>tepat 2 anak atau 0 anak</strong> (HARAM punya 1 anak!).</p>
            </div>
            <div class="type-card">
              <div class="tc-title">2. Complete Binary Tree</div>
              <svg viewBox="0 0 220 138" class="guide-svg" role="img" aria-label="Contoh Complete Binary Tree">
                <g stroke="#059669" stroke-width="2.2">
                  <line x1="110" y1="22" x2="64" y2="60"/><line x1="110" y1="22" x2="156" y2="60"/>
                  <line x1="64" y1="60" x2="38" y2="98"/><line x1="64" y1="60" x2="90" y2="98"/>
                  <line x1="156" y1="60" x2="132" y2="98"/>
                </g>
                ${[[110,22,'A'],[64,60,'B'],[156,60,'C'],[38,98,'D'],[90,98,'E'],[132,98,'F']].map(([x,y,t])=>`<circle cx="${x}" cy="${y}" r="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="10.5" font-weight="700">${t}</text>`).join('')}
              </svg>
              <p>Semua level penuh kecuali mungkin level terakhir, dan level terakhir <strong>rapat ke kiri</strong> (cocok buat Binary Heap!).</p>
            </div>
            <div class="type-card">
              <div class="tc-title">3. Skewed Binary Tree</div>
              <svg viewBox="0 0 220 138" class="guide-svg" role="img" aria-label="Contoh Skewed Binary Tree miring kiri dan kanan">
                <g stroke="#ea580c" stroke-width="2.2">
                  <line x1="34" y1="24" x2="64" y2="68"/><line x1="64" y1="68" x2="94" y2="112"/>
                  <line x1="186" y1="24" x2="156" y2="68"/><line x1="156" y1="68" x2="126" y2="112"/>
                </g>
                ${[[34,24,'A'],[64,68,'B'],[94,112,'C'],[186,24,'D'],[156,68,'E'],[126,112,'F']].map(([x,y,t])=>`<circle cx="${x}" cy="${y}" r="12" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="10.5" font-weight="700">${t}</text>`).join('')}
              </svg>
              <p>Miring satu arah saja (kiri semua / kanan semua). <strong>Worst-case</strong>: mirip Linked List (tinggi maksimal = <code>N − 1</code>)!</p>
            </div>
          </div>

          <!-- Kalkulator Rumus Interaktif -->
          <div class="calc-panel">
            <div class="calc-head">
              <strong>🧮 Kalkulator Rumus Binary Tree (Sesuai Slide 07_2 hal. 5–12)</strong>
              <span class="calc-sub">Geser slider Tinggi <code>H</code> atau Jumlah Node <code>N</code> untuk lihat hasilnya langsung!</span>
            </div>
            <div class="calc-sliders">
              <label for="calcH">Tinggi Pohon <strong>H</strong> = <span id="calcHVal" class="calc-badge">3</span>
                <input type="range" id="calcH" min="0" max="7" value="3">
              </label>
              <label for="calcN">Jumlah Node <strong>N</strong> = <span id="calcNVal" class="calc-badge">10</span>
                <input type="range" id="calcN" min="1" max="63" value="10">
              </label>
            </div>
            <div class="calc-results" id="calcResults"></div>
          </div>
        </article>

        <!-- ==================== 4. REPRESENTASI & EXPRESSION TREE ==================== -->
        <article id="tree-repr" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">04</span> Representasi ADT &amp; Aplikasi (Slide 07_2 hal. 14–20)</div>
          <h2>Array vs Linked List &amp; Arithmetic Expression Tree</h2>
          <p>
            Binary Tree bisa disimpan pakai <strong>Array</strong> (indeks 0-based: Anak Kiri = <code>2i + 1</code>, Anak Kanan = <code>2i + 2</code>, Parent = <code>⌊(i-1)/2⌋</code>) atau pakai <strong>Linked List Pointer</strong> (<code>left | info | right</code>).
            Array keren untuk <em>Complete Binary Tree / Heap</em>, tapi kalau pohonnya <em>Skewed</em> (Slide 39), 5 node saja butuh <strong>16 slot array</strong> — boros memori banget!
          </p>

          <div class="two-col-visual">
            <div class="notasi-box">
              <div class="nb-head">Klik Node untuk Cek Rumus Indeks Array (0-based)</div>
              <div class="array-tree-wrap">
                <svg viewBox="0 0 280 155" class="guide-svg" role="img" aria-label="Pohon biner indeks array 0 sampai 6">
                  <g stroke="#94a3b8" stroke-width="2.2">
                    <line x1="140" y1="26" x2="78" y2="76"/><line x1="140" y1="26" x2="202" y2="76"/>
                    <line x1="78" y1="76" x2="44" y2="128"/><line x1="78" y1="76" x2="112" y2="128"/>
                    <line x1="202" y1="76" x2="168" y2="128"/><line x1="202" y1="76" x2="236" y2="128"/>
                  </g>
                  ${[[0,'A',140,26],[1,'B',78,76],[2,'C',202,76],[3,'D',44,128],[4,'E',112,128],[5,'F',168,128],[6,'G',236,128]].map(([i,ch,x,y])=>`
                    <g class="arr-node-btn" data-arr-idx="${i}" transform="translate(${x},${y})" style="cursor:pointer;">
                      <circle r="18" fill="${i===1?'#e0e7ff':'#ffffff'}" stroke="${i===1?'#4f46e5':'#475569'}" stroke-width="2.4"/>
                      <text y="-2" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">${ch}</text>
                      <text y="10" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="8.5" font-weight="700" fill="#64748b">[${i}]</text>
                    </g>
                  `).join('')}
                </svg>
                <div class="arr-cells" id="arrCells">
                  ${['A','B','C','D','E','F','G'].map((ch,i)=>`<button type="button" class="arr-cell ${i===1?'is-cur':i===0?'is-par':(i===3||i===4)?'is-chd':''}" data-arr-idx="${i}"><span class="ac-idx">${i}</span><span class="ac-val">${ch}</span></button>`).join('')}
                </div>
                <div id="arrFormulaText" class="sparse-explain" style="margin-top:8px;">
                  <strong>Node B (i = 1):</strong> Parent = <code>⌊(1-1)/2⌋ = 0 (A)</code> • Left = <code>2(1)+1 = 3 (D)</code> • Right = <code>2(1)+2 = 4 (E)</code>.
                </div>
              </div>
            </div>

            <div class="notasi-box">
              <div class="nb-head">Arithmetic Expression Tree (Slide 43): <code>(a - b) / ((c + d) * e)</code></div>
              <svg viewBox="0 0 300 205" class="guide-svg" role="img" aria-label="Expression Tree untuk (a kurang b) dibagi ((c tambah d) kali e)">
                <g stroke="#475569" stroke-width="2.3">
                  <line x1="150" y1="28" x2="80" y2="78"/><line x1="150" y1="28" x2="220" y2="78"/>
                  <line x1="80" y1="78" x2="42" y2="132"/><line x1="80" y1="78" x2="116" y2="132"/>
                  <line x1="220" y1="78" x2="178" y2="132"/><line x1="220" y1="78" x2="262" y2="132"/>
                  <line x1="178" y1="132" x2="144" y2="180"/><line x1="178" y1="132" x2="212" y2="180"/>
                </g>
                <!-- Operators (Circles) -->
                ${[[150,28,'/'],[80,78,'−'],[220,78,'*'],[178,132,'+']].map(([x,y,op])=>`<circle cx="${x}" cy="${y}" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono,monospace" font-size="16" font-weight="700" fill="#92400e">${op}</text>`).join('')}
                <!-- Operands (Leaves = Squares) -->
                ${[[42,132,'a'],[116,132,'b'],[262,132,'e'],[144,180,'c'],[212,180,'d']].map(([x,y,v])=>`<rect x="${x-15}" y="${y-15}" width="30" height="30" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-family="JetBrains Mono,monospace" font-size="14" font-weight="700" fill="#075985">${v}</text>`).join('')}
              </svg>
              <p class="nb-note"><strong>Aturan Expression Tree:</strong> Semua <strong>Leaves (kotak biru) = Operand</strong> (angka/variabel), semua <strong>Node Dalam (lingkaran kuning) = Operator</strong> (<code>+ - * /</code>)! Kalau dibaca <em>Inorder</em> jadi infix, <em>Preorder</em> jadi prefix, <em>Postorder</em> jadi postfix!</p>
            </div>
          </div>
        </article>

        <!-- ==================== 5. BST & 4 KASUS DELETE ==================== -->
        <article id="tree-bst" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">05</span> Binary Search Tree (Slide 07_3 hal. 2–64)</div>
          <h2>BST Invariant &amp; Rahasia 4 Kasus Delete Node!</h2>
          <p>
            <strong>BST Invariant (Aturan Emas BST):</strong> Untuk setiap node, semua nilai di <strong>Subtree Kiri lebih KECIL (&lt;)</strong> dan semua nilai di <strong>Subtree Kanan lebih BESAR (&gt;)</strong>.
            Operasi paling sering keluar di UAS adalah <strong>Delete Node</strong>, yang selalu terdiri dari <strong>2 Fase</strong>:
            <span class="inline-tag">Fase 1: FIND</span> (cari posisinya: <code>&lt;</code> ke kiri, <code>&gt;</code> ke kanan, <code>==</code> ketemu, <code>NIL</code> tidak ada) lalu
            <span class="inline-tag">Fase 2: REPLACE</span> (4 kasus!).
          </p>

          <div class="ops-grid-2">
            <div class="op-card tone-emerald">
              <div class="op-title">Case 1: Hapus Daun (0 Anak)</div>
              <p>Paling gampang! Langsung <code>deallocate(root)</code> dan ubah pointer parent menjadi <code>NIL</code>.</p>
            </div>
            <div class="op-card tone-sky">
              <div class="op-title">Case 2 &amp; 3: Punya 1 Anak (Kiri saja / Kanan saja)</div>
              <p>Simpan <code>temp = root</code>, hubungkan langsung parent ke satu-satunya anak tersebut (<code>root = root-&gt;left</code> atau <code>root-&gt;right</code>), lalu <code>deallocate(temp)</code>!</p>
            </div>
          </div>

          <div class="case4-box">
            <h3>🔥 Case 4 (Paling Keluar di UAS!): Hapus Node dengan 2 Anak</h3>
            <p>
              Jangan langsung buang nodenya! Pilih <strong>salah satu pengganti</strong> agar aturan BST tetap terjaga, salin nilainya ke node yang mau dihapus, lalu hapus node pengganti itu secara rekursif (pasti jatuh ke Case 1, 2, atau 3!):
            </p>
            <div class="interactive-toolbar" role="group" aria-label="Bandingkan Inorder Successor dan Predecessor">
              <button type="button" class="chip-btn active" data-bst-c4="succ">👉 Inorder Successor (Slide 73–88: Hapus 7)</button>
              <button type="button" class="chip-btn" data-bst-c4="pred">👈 Inorder Predecessor (Slide 90–101: Hapus 14)</button>
            </div>
            <div id="bstCase4View" class="case4-visual"></div>
          </div>
        </article>

        <!-- ==================== 6. TRAVERSAL BINARY TREE (4 MODE LIVE) ==================== -->
        <article id="tree-trav" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">06</span> Traversal Binary Tree (Slide 07_4 hal. 2–13)</div>
          <h2>4 Cara Mengunjungi Pohon: DFS (Stack) vs BFS (Queue)</h2>
          <p>
            Trik paling jitu buat ngerjain soal traversal di kertas UAS adalah <strong>Trik 3 Titik (Euler Tour)</strong> dari Slide 117–121:
            gambar garis mengelilingi pohon dari atas berlawanan arah jarum jam — catat node saat menyentuh sisi <strong>Kiri = Preorder</strong>, sisi <strong>Bawah = Inorder</strong>, atau sisi <strong>Kanan = Postorder</strong>!
            Sedangkan <strong>Level-Order (BFS)</strong> menyapu per baris dari atas ke bawah pakai <strong>Queue</strong>!
          </p>

          <div class="trav-playground">
            <div class="interactive-toolbar" role="group" aria-label="Pilih mode Traversal Binary Tree">
              <button type="button" class="chip-btn active" data-trav-mode="pre">Preorder (Root→L→R)</button>
              <button type="button" class="chip-btn" data-trav-mode="in">Inorder (L→Root→R)</button>
              <button type="button" class="chip-btn" data-trav-mode="post">Postorder (L→R→Root)</button>
              <button type="button" class="chip-btn" data-trav-mode="level">Level-Order (BFS Queue)</button>
              <button type="button" id="btnPlayTreeTrav" class="mini-play-btn">▶ Animasi Urutan</button>
            </div>

            <div class="trav-grid">
              <svg id="svgTreeTrav" viewBox="0 0 430 270" class="guide-svg" role="img" aria-label="Pohon F B G A D I C E H dari Slide 07_4 untuk simulasi traversal">
                <g stroke="#94a3b8" stroke-width="2.5">
                  <line x1="215" y1="34" x2="125" y2="94"/><line x1="215" y1="34" x2="305" y2="94"/>
                  <line x1="125" y1="94" x2="68" y2="162"/><line x1="125" y1="94" x2="178" y2="162"/>
                  <line x1="305" y1="94" x2="362" y2="162"/>
                  <line x1="178" y1="162" x2="136" y2="230"/><line x1="178" y1="162" x2="220" y2="230"/>
                  <line x1="362" y1="162" x2="318" y2="230"/>
                </g>
                ${[
                  ['F',215,34],['B',125,94],['G',305,94],
                  ['A',68,162],['D',178,162],['I',362,162],
                  ['C',136,230],['E',220,230],['H',318,230]
                ].map(([ch,x,y])=>`
                  <g class="trav-node" data-tr-node="${ch}" transform="translate(${x},${y})">
                    <circle r="21" fill="#ffffff" stroke="#475569" stroke-width="2.6"/>
                    <text y="1" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="16" font-weight="700" fill="#0f172a">${ch}</text>
                    <circle class="trav-dot" cx="-21" cy="0" r="4.5" fill="#4f46e5"/>
                  </g>
                `).join('')}
              </svg>

              <div class="trav-info-pane">
                <div class="trav-rule-badge" id="travRuleBadge">Preorder: Root → Left → Right (DFS)</div>
                <p id="travDesc">Setiap node dicetak <strong>SEBELUM</strong> masuk ke anak kiri dan anak kanannya (titik biru di sisi KIRI node).</p>
                <div class="trav-output-box">
                  <div class="to-label">Urutan Output (Pohon Slide 117–124):</div>
                  <div class="to-tokens" id="travTokens"></div>
                </div>
                <div class="trav-queue-box" id="travQueueBox" hidden>
                  <div class="to-label">Isi Queue (Antrean Level-Order):</div>
                  <div class="to-tokens" id="travQueueTokens"></div>
                </div>
                <div class="tip-mini" style="margin-top:10px;">
                  💡 <strong>Fun Fact Inorder di BST:</strong> Karena pohon <code>F, B, G, A, D, I, C, E, H</code> adalah BST, hasil <strong>Inorder</strong>-nya pasti terurut abjad persis: <code>A B C D E F G H I</code>!
                </div>
              </div>
            </div>
          </div>

          <section class="accordion" aria-label="Pembahasan Challenge Non-Recursive Traversal">
            <details>
              <summary>🧠 Pembahasan Challenge Slide 122: Bagaimana Traversal Non-Rekursif Pakai Stack?</summary>
              <div class="details-body">
                <p>Di Slide 115 &amp; 122, dosen menantang menulis Preorder/Inorder/Postorder <strong>tanpa rekursi</strong> memakai <strong>Stack (LIFO)</strong>! Ini inti triknya:</p>
                <div class="code-compare-grid">
                  <div class="mini-code-card">
                    <div class="mcc-head">Preorder Non-Rekursif (Stack)</div>
                    <pre><code>push(S, root)
while not isEmpty(S):
  curr = pop(S)
  output(curr->info)
  // Push KANAN dulu agar KIRI keluar duluan!
  if curr->right != NIL: push(S, curr->right)
  if curr->left  != NIL: push(S, curr->left)</code></pre>
                  </div>
                  <div class="mini-code-card">
                    <div class="mcc-head">Inorder Non-Rekursif (Stack)</div>
                    <pre><code>curr = root
while curr != NIL or not isEmpty(S):
  while curr != NIL:
    push(S, curr)
    curr = curr->left // selam kiri terus!
  curr = pop(S)
  output(curr->info)
  curr = curr->right</code></pre>
                  </div>
                </div>
              </div>
            </details>
          </section>

          <div class="cta-sim-banner tone-indigo">
            <div>
              <strong>🎬 Buka Simulasi BST Studio 60fps (13 Fungsi C++ Lengkap)!</strong>
              <p>Lihat animasi baris-per-baris <code>createTree</code>, <code>insertNode</code>, <code>searchNode</code>, <code>Pre/In/Post-Order</code>, 3 kasus <code>deleteNode</code>, hingga penggaris <code>getHeight</code>!</p>
            </div>
            <button type="button" class="cta-sim-btn" data-launch-sim="tree">Buka Simulasi BST Studio →</button>
          </div>
        </article>

        <!-- ==================== 7. KUIS KILAT TREE ==================== -->
        <article id="tree-quiz" class="guide-card quiz-card" data-quiz-topic="tree">
          <div class="card-kicker"><span class="kicker-num">07</span> Cek Pemahaman Ala UAS</div>
          <h2>Kuis Kilat Tree &amp; BST</h2>
          <p>Tes dulu rumus &amp; logika BST kamu sebelum meluncur ke Bab Graph!</p>
          <div class="quiz-list" id="quiz-tree"></div>
        </article>
      `;
    },

    quiz: [
      {
        q: 'Sebuah Binary Tree memiliki 15 node. Berapa jumlah pointer NIL (wasted pointers) yang ada di seluruh pohon tersebut (Slide 07_2 hal. 12)?',
        options: ['14 pointer NIL', '15 pointer NIL', '16 pointer NIL', '30 pointer NIL'],
        answer: 2,
        explain: 'Rumus emas: N node punya 2N slot pointer, sementara hanya ada (N - 1) edge yang terpakai. Jadi pointer NIL selalu = 2N - (N - 1) = N + 1 = 15 + 1 = 16!'
      },
      {
        q: 'Pada sebuah Full Binary Tree dengan tinggi H = 3 (root di level 0), berapakah jumlah node MINIMUM dan MAKSIMUM-nya?',
        options: ['Min = 4, Max = 15', 'Min = 7, Max = 15', 'Min = 8, Max = 15', 'Min = 7, Max = 16'],
        answer: 1,
        explain: 'Persis Slide 07_2 hal. 9! Untuk Full Binary Tree: N_min = 2H + 1 = 2(3) + 1 = 7, dan N_max = 2^(H+1) - 1 = 2^4 - 1 = 15.'
      },
      {
        q: 'Saat menghapus node X yang punya 2 anak di BST menggunakan Inorder Successor, node mana yang dicari?',
        options: [
          'Node paling kanan di subtree kiri X',
          'Node paling kiri di subtree kanan X',
          'Root utama dari seluruh pohon',
          'Anak kiri langsung dari X'
        ],
        answer: 1,
        explain: 'Benar! Inorder Successor = nilai terkecil di subtree kanan ("dig as far left as possible in the right subtree"). Kebalikannya, Inorder Predecessor = nilai terbesar di subtree kiri!'
      },
      {
        q: 'Struktur data bantu apakah yang digunakan untuk algoritma Level-Order Traversal (BFS) pada Binary Tree?',
        options: ['Stack (LIFO)', 'Queue (FIFO)', 'Sparse Matrix', 'Doubly Linked List'],
        answer: 1,
        explain: 'Tepat! Level-Order Traversal menggunakan Queue (FIFO): node di level k di-dequeue sambil men-enqueue anak-anaknya di level k+1.'
      }
    ],

    bindInteractions(root) {
      // 1. Tree Terminology Interactive Explorer
      const termData = {
        root: {
          nodes: ['A'], edges: [], color: '#4f46e5',
          html: '<strong>👑 Root = A:</strong> Simpul paling puncak yang tidak memiliki parent. Semua jalur di dalam tree berawal dari Root (<code>Depth = 0</code>).'
        },
        parent: {
          nodes: ['F', 'K', 'L', 'M'], edges: ['F-K', 'F-L', 'F-M'], color: '#0284c7',
          html: '<strong>👨‍👧‍👦 Parent &amp; Children (Slide 6):</strong> Node <code>F</code> adalah <strong>Parent</strong> dari <code>K, L, M</code>, dan <code>A</code> adalah Parent dari <code>F</code>. Di General Tree, tiap node bebas punya berapa pun anak (0, 1, 2, 3, ...).'
        },
        leaves: {
          nodes: ['B', 'C', 'H', 'I', 'P', 'Q', 'K', 'L', 'M', 'N'], edges: [], color: '#059669',
          html: '<strong>🍃 Leaves / Daun (Slide 7):</strong> Semua node yang <strong>tidak punya anak</strong>: <code>B, C, H, I, P, Q, K, L, M, N</code>. Semua daun memiliki <code>Height = 0</code>!'
        },
        siblings: {
          nodes: ['K', 'L', 'M'], edges: ['F-K', 'F-L', 'F-M'], color: '#7c3aed',
          html: '<strong>👯 Siblings / Saudara Kandung (Slide 7):</strong> Node-node yang punya <strong>Parent yang sama</strong>. Di sini <code>K, L, M</code> adalah siblings karena sama-sama anak dari <code>F</code>.'
        },
        path: {
          nodes: ['A', 'E', 'J', 'P'], edges: ['A-E', 'E-J', 'J-P'], color: '#ea580c',
          html: '<strong>🛤️ Path &amp; Length (Slide 8):</strong> Jalur dari <code>A</code> ke <code>P</code> adalah urutan <code>A → E → J → P</code>. Panjang (Length) = <strong>jumlah edge = 3</strong>. Path dari node ke dirinya sendiri panjangnya <code>0</code>.'
        },
        depth: {
          nodes: ['A', 'E', 'J'], edges: ['A-E', 'E-J'], color: '#0ea5e9',
          html: '<strong>⬇️ Depth / Kedalaman (Slide 9):</strong> Panjang jalur dari <strong>Root ke node</strong>. <code>A</code> di Depth 0, <code>E</code> di Depth 1, <code>J</code> di Depth 2, <code>P &amp; Q</code> di Depth 3. Depth seluruh pohon = <strong>3</strong>.'
        },
        height: {
          nodes: ['E', 'J', 'P', 'Q'], edges: ['E-J', 'J-P', 'J-Q'], color: '#d97706',
          html: '<strong>⬆️ Height / Ketinggian (Slide 10):</strong> Panjang jalur terpanjang dari <strong>node turun ke Leaf</strong>. Contoh slide: <code>E</code> punya Depth = 1 dan <strong>Height = 2</strong> (E→J→P), <code>F</code> punya Height = 1, dan Height Tree = Height(Root) = <strong>3</strong>!'
        },
        ancestor: {
          nodes: ['A', 'E', 'J', 'P'], edges: ['A-E', 'E-J', 'J-P'], color: '#db2777',
          html: '<strong>🧬 Ancestor &amp; Descendant (Slide 11):</strong> Karena ada path <code>A→E→J→P</code>, maka <code>A, E, J</code> adalah <strong>Proper Ancestor</strong> dari <code>P</code>, dan <code>P</code> adalah <strong>Proper Descendant</strong> dari <code>A, E, J</code> (setiap node juga ancestor/descendant dirinya sendiri jika tidak "proper").'
        },
        subtree: {
          nodes: ['F', 'K', 'L', 'M'], edges: ['F-K', 'F-L', 'F-M'], color: '#0d9488',
          html: '<strong>🌳 Subtree F (Slide 12):</strong> Setiap node bisa dianggap sebagai Root dari sebuah pohon kecil (Subtree) yang memuat dirinya beserta seluruh keturunannya (<code>F, K, L, M</code>).'
        }
      };

      const termBtns = root.querySelectorAll('[data-term]');
      const termSvg = root.querySelector('#svgTreeTerm');
      const termExp = root.querySelector('#termExplain');

      function applyTerm(key) {
        const d = termData[key];
        if (!d || !termSvg) return;
        const nSet = new Set(d.nodes);
        const eSet = new Set(d.edges);
        termSvg.querySelectorAll('.term-node').forEach((g) => {
          const hit = nSet.has(g.dataset.tn);
          const c = g.querySelector('circle');
          const t = g.querySelector('text');
          c.setAttribute('fill', hit ? d.color : '#ffffff');
          c.setAttribute('stroke', hit ? d.color : '#cbd5e1');
          c.setAttribute('stroke-width', hit ? '3.4' : '2');
          t.setAttribute('fill', hit ? '#ffffff' : '#64748b');
        });
        termSvg.querySelectorAll('[data-te]').forEach((line) => {
          const hit = eSet.has(line.dataset.te);
          line.setAttribute('stroke', hit ? d.color : '#cbd5e1');
          line.setAttribute('stroke-width', hit ? '4.2' : '2');
        });
        if (termExp) termExp.innerHTML = d.html;
      }

      termBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          termBtns.forEach((b) => b.classList.toggle('active', b === btn));
          applyTerm(btn.dataset.term);
        });
      });
      applyTerm('root');

      // 2. Binary Tree Formula Calculator
      const calcH = root.querySelector('#calcH');
      const calcN = root.querySelector('#calcN');
      const calcHVal = root.querySelector('#calcHVal');
      const calcNVal = root.querySelector('#calcNVal');
      const calcRes = root.querySelector('#calcResults');

      function updateCalc() {
        if (!calcH || !calcN || !calcRes) return;
        const H = Number(calcH.value);
        const N = Number(calcN.value);
        calcHVal.textContent = String(H);
        calcNVal.textContent = String(N);

        const hMax = N - 1;
        const hMin = Math.floor(Math.log2(N));
        const nMinGen = H + 1;
        const nMaxGen = Math.pow(2, H + 1) - 1;
        const nMinFull = 2 * H + 1;
        const lMinFull = H + 1;
        const lMaxFull = Math.pow(2, H);
        const nMinComp = Math.pow(2, H);
        const nilPtrs = N + 1;

        calcRes.innerHTML = `
          <div class="cr-item"><span class="cr-tag">Umum (dari N=${N})</span><strong>H<sub>min</sub> = ⌊log₂N⌋ = ${hMin}</strong><span>H<sub>max</sub> = N − 1 = ${hMax}</span></div>
          <div class="cr-item"><span class="cr-tag">Umum (dari H=${H})</span><strong>N<sub>min</sub> = H + 1 = ${nMinGen}</strong><span>N<sub>max</sub> = 2<sup>H+1</sup> − 1 = ${nMaxGen}</span></div>
          <div class="cr-item"><span class="cr-tag">Full Binary (H=${H})</span><strong>N<sub>min</sub> = 2H + 1 = ${nMinFull}</strong><span>Daun: L<sub>min</sub> = ${lMinFull}, L<sub>max</sub> = 2<sup>H</sup> = ${lMaxFull}</span></div>
          <div class="cr-item"><span class="cr-tag">Complete &amp; NIL</span><strong>N<sub>min</sub> = 2<sup>H</sup> = ${nMinComp}</strong><span>Pointer NIL (N=${N}) = N + 1 = <strong>${nilPtrs}</strong></span></div>
        `;
      }
      if (calcH && calcN) {
        calcH.addEventListener('input', updateCalc);
        calcN.addEventListener('input', updateCalc);
        updateCalc();
      }

      // 3. Array Index Interactive Finder
      const arrVals = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
      const arrFormulaText = root.querySelector('#arrFormulaText');
      function selectArrIdx(i) {
        const par = i === 0 ? -1 : Math.floor((i - 1) / 2);
        const left = 2 * i + 1 < arrVals.length ? 2 * i + 1 : -1;
        const right = 2 * i + 2 < arrVals.length ? 2 * i + 2 : -1;

        root.querySelectorAll('.arr-node-btn').forEach((g) => {
          const idx = Number(g.dataset.arrIdx);
          const c = g.querySelector('circle');
          if (idx === i) { c.setAttribute('fill', '#e0e7ff'); c.setAttribute('stroke', '#4f46e5'); c.setAttribute('stroke-width', '3.2'); }
          else if (idx === par) { c.setAttribute('fill', '#fef3c7'); c.setAttribute('stroke', '#d97706'); c.setAttribute('stroke-width', '2.8'); }
          else if (idx === left || idx === right) { c.setAttribute('fill', '#d1fae5'); c.setAttribute('stroke', '#059669'); c.setAttribute('stroke-width', '2.8'); }
          else { c.setAttribute('fill', '#ffffff'); c.setAttribute('stroke', '#94a3b8'); c.setAttribute('stroke-width', '2'); }
        });
        root.querySelectorAll('.arr-cell').forEach((btn) => {
          const idx = Number(btn.dataset.arrIdx);
          btn.classList.toggle('is-cur', idx === i);
          btn.classList.toggle('is-par', idx === par);
          btn.classList.toggle('is-chd', idx === left || idx === right);
        });
        if (arrFormulaText) {
          const pTxt = par >= 0 ? `<code>⌊(${i}-1)/2⌋ = ${par} (${arrVals[par]})</code>` : '<code>Tidak ada (Root)</code>';
          const lTxt = left >= 0 ? `<code>2(${i})+1 = ${left} (${arrVals[left]})</code>` : '<code>Kosong (Leaf)</code>';
          const rTxt = right >= 0 ? `<code>2(${i})+2 = ${right} (${arrVals[right]})</code>` : '<code>Kosong (Leaf)</code>';
          arrFormulaText.innerHTML = `<strong>Node ${arrVals[i]} (i = ${i}):</strong> Parent = ${pTxt} • Left = ${lTxt} • Right = ${rTxt}.`;
        }
      }
      root.querySelectorAll('[data-arr-idx]').forEach((el) => {
        el.addEventListener('click', () => selectArrIdx(Number(el.dataset.arrIdx)));
      });

      // 4. BST Case 4 Comparison (Successor vs Predecessor)
      const c4View = root.querySelector('#bstCase4View');
      const c4Btns = root.querySelectorAll('[data-bst-c4]');
      function renderC4(mode) {
        if (!c4View) return;
        if (mode === 'succ') {
          c4View.innerHTML = `
            <div class="c4-grid">
              <svg viewBox="0 0 380 215" class="guide-svg" role="img" aria-label="Contoh Delete Case 4 dengan Inorder Successor dari Slide 73 sampai 88">
                <g stroke="#64748b" stroke-width="2.2">
                  <line x1="160" y1="26" x2="90" y2="74"/><line x1="160" y1="26" x2="245" y2="74"/>
                  <line x1="245" y1="74" x2="195" y2="122"/><line x1="245" y1="74" x2="310" y2="122"/>
                  <line x1="195" y1="122" x2="150" y2="168"/><line x1="195" y1="122" x2="238" y2="168"/>
                  <line x1="150" y1="168" x2="184" y2="202" stroke="#f59e0b" stroke-width="2.8" stroke-dasharray="5 3"/>
                </g>
                <!-- Dashed copy arc 11 -> 7 -->
                <path d="M 134 156 Q 76 92 140 34" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="6 4"/>
                <circle cx="160" cy="26" r="19" fill="#ffe4e6" stroke="#e11d48" stroke-width="2.8"/>
                <text x="160" y="27" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="14" font-weight="700" fill="#9f1239">7→11</text>
                <circle cx="90" cy="74" r="16" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
                <text x="90" y="75" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13" font-weight="700">5</text>
                <circle cx="245" cy="74" r="16" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
                <text x="245" y="75" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13" font-weight="700">20</text>
                <circle cx="195" cy="122" r="16" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
                <text x="195" y="123" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13" font-weight="700">18</text>
                <circle cx="310" cy="122" r="16" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
                <text x="310" y="123" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13" font-weight="700">25</text>
                <circle cx="150" cy="168" r="17" fill="#d1fae5" stroke="#059669" stroke-width="2.8"/>
                <text x="150" y="169" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13.5" font-weight="700" fill="#065f46">11</text>
                <circle cx="238" cy="168" r="15" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
                <text x="238" y="169" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="12.5" font-weight="700">19</text>
                <circle cx="184" cy="202" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>
                <text x="184" y="203" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700" fill="#92400e">14</text>
                <text x="48" y="168" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#059669">Successor!</text>
              </svg>
              <div class="c4-steps">
                <strong>Langkah Inorder Successor (Hapus 7 — Slide 73–88):</strong>
                <ol class="clean-list">
                  <li>Masuk ke <strong>Subtree Kanan</strong> (<code>20</code>), lalu gali <strong>sekiri-kirinya</strong> (<code>20 → 18 → 11</code>).</li>
                  <li>Ketemu <strong>11</strong> (nilai terkecil di kanan &amp; dijamin tidak punya anak kiri!).</li>
                  <li><strong>Salin 11</strong> menimpa posisi <code>7</code> di atas.</li>
                  <li>Hapus node <code>11</code> lama di bawah! Karena <code>11</code> punya anak kanan <code>14</code>, masuk <strong>Case 3</strong>: node <code>14</code> naik menggantikan posisi <code>11</code> di kiri <code>18</code>!</li>
                </ol>
              </div>
            </div>
          `;
        } else {
          c4View.innerHTML = `
            <div class="c4-grid">
              <svg viewBox="0 0 380 215" class="guide-svg" role="img" aria-label="Contoh Delete Case 4 dengan Inorder Predecessor dari Slide 90 sampai 101">
                <g stroke="#64748b" stroke-width="2.2">
                  <line x1="205" y1="26" x2="128" y2="74"/><line x1="205" y1="26" x2="282" y2="74"/>
                  <line x1="128" y1="74" x2="178" y2="122"/>
                  <line x1="178" y1="122" x2="136" y2="168"/><line x1="178" y1="122" x2="220" y2="168"/>
                  <line x1="220" y1="168" x2="188" y2="202" stroke="#f59e0b" stroke-width="2.8" stroke-dasharray="5 3"/>
                </g>
                <path d="M 235 154 Q 290 92 224 34" fill="none" stroke="#0284c7" stroke-width="3" stroke-dasharray="6 4"/>
                <circle cx="205" cy="26" r="19" fill="#ffe4e6" stroke="#e11d48" stroke-width="2.8"/>
                <text x="205" y="27" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13.5" font-weight="700" fill="#9f1239">14→13</text>
                <circle cx="128" cy="74" r="16" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
                <text x="128" y="75" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13" font-weight="700">6</text>
                <circle cx="282" cy="74" r="16" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
                <text x="282" y="75" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13" font-weight="700">15</text>
                <circle cx="178" cy="122" r="16" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
                <text x="178" y="123" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13" font-weight="700">9</text>
                <circle cx="136" cy="168" r="15" fill="#eef2ff" stroke="#6366f1" stroke-width="2"/>
                <text x="136" y="169" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="12.5" font-weight="700">8</text>
                <circle cx="220" cy="168" r="17" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.8"/>
                <text x="220" y="169" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13.5" font-weight="700" fill="#075985">13</text>
                <circle cx="188" cy="202" r="13" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>
                <text x="188" y="203" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700" fill="#92400e">12</text>
                <text x="252" y="172" font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#0284c7">Predecessor!</text>
              </svg>
              <div class="c4-steps">
                <strong>Langkah Inorder Predecessor (Hapus 14 — Slide 90–101):</strong>
                <ol class="clean-list">
                  <li>Masuk ke <strong>Subtree Kiri</strong> (<code>6</code>), lalu gali <strong>sekanan-kanannya</strong> (<code>6 → 9 → 13</code>).</li>
                  <li>Ketemu <strong>13</strong> (nilai terbesar di kiri &amp; dijamin tidak punya anak kanan!).</li>
                  <li><strong>Salin 13</strong> menimpa posisi <code>14</code> di atas.</li>
                  <li>Hapus node <code>13</code> lama di bawah! Karena <code>13</code> punya anak kiri <code>12</code>, masuk <strong>Case 2</strong>: node <code>12</code> naik menempati kanan <code>9</code>!</li>
                </ol>
              </div>
            </div>
          `;
        }
      }
      c4Btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          c4Btns.forEach((b) => b.classList.toggle('active', b === btn));
          renderC4(btn.dataset.bstC4);
        });
      });
      renderC4('succ');

      // 5. 4-Mode Tree Traversal Interactive Animator
      const travConfigs = {
        pre: {
          title: 'Preorder: Root → Left → Right (DFS)',
          desc: 'Cetak node <strong>SEBELUM</strong> turun ke subtree kiri dan kanan (titik biru di <strong>KIRI</strong> node).',
          order: ['F', 'B', 'A', 'D', 'C', 'E', 'G', 'I', 'H'],
          dotPos: { cx: -21, cy: 0, fill: '#4f46e5' },
          isQueue: false
        },
        in: {
          title: 'Inorder: Left → Root → Right (DFS)',
          desc: 'Habiskan subtree kiri dulu, cetak node di <strong>TENGAH</strong> (titik di <strong>BAWAH</strong> node), baru ke kanan. Di BST selalu urut A→Z!',
          order: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
          dotPos: { cx: 0, cy: 21, fill: '#059669' },
          isQueue: false
        },
        post: {
          title: 'Postorder: Left → Right → Root (DFS)',
          desc: 'Selesaikan dulu anak kiri &amp; anak kanan, baru cetak node di <strong>AKHIR</strong> (titik di <strong>KANAN</strong> node).',
          order: ['A', 'C', 'E', 'D', 'B', 'H', 'I', 'G', 'F'],
          dotPos: { cx: 21, cy: 0, fill: '#d97706' },
          isQueue: false
        },
        level: {
          title: 'Level-Order: Per Tingkat Atas→Bawah (BFS Queue)',
          desc: 'Masukkan Root ke <strong>Queue</strong>, lalu selama Queue tidak kosong: <code>dequeue</code>, cetak, dan <code>enqueue</code> anak kiri &amp; kanan!',
          order: ['F', 'B', 'G', 'A', 'D', 'I', 'C', 'E', 'H'],
          queues: [
            ['B', 'G'], ['G', 'A', 'D'], ['A', 'D', 'I'], ['D', 'I'],
            ['I', 'C', 'E'], ['C', 'E', 'H'], ['E', 'H'], ['H'], ['(kosong)']
          ],
          dotPos: { cx: 0, cy: -21, fill: '#0284c7' },
          isQueue: true
        }
      };

      let curTravMode = 'pre';
      let travTimer = null;
      const travSvg = root.querySelector('#svgTreeTrav');
      const travRuleBadge = root.querySelector('#travRuleBadge');
      const travDesc = root.querySelector('#travDesc');
      const travTokens = root.querySelector('#travTokens');
      const travQueueBox = root.querySelector('#travQueueBox');
      const travQueueTokens = root.querySelector('#travQueueTokens');
      const btnPlayTrav = root.querySelector('#btnPlayTreeTrav');
      const travBtns = root.querySelectorAll('[data-trav-mode]');

      function resetTravVisual(mode, showAllTokens) {
        if (travTimer) { clearInterval(travTimer); travTimer = null; }
        curTravMode = mode;
        const cfg = travConfigs[mode];
        if (!cfg || !travSvg) return;
        travRuleBadge.textContent = cfg.title;
        travDesc.innerHTML = cfg.desc;
        travQueueBox.hidden = !cfg.isQueue;

        travSvg.querySelectorAll('.trav-node').forEach((g) => {
          const c = g.querySelector('circle');
          const t = g.querySelector('text');
          const d = g.querySelector('.trav-dot');
          c.setAttribute('fill', '#ffffff');
          c.setAttribute('stroke', '#475569');
          c.setAttribute('stroke-width', '2.5');
          t.setAttribute('fill', '#0f172a');
          d.setAttribute('cx', cfg.dotPos.cx);
          d.setAttribute('cy', cfg.dotPos.cy);
          d.setAttribute('fill', cfg.dotPos.fill);
        });

        travTokens.innerHTML = showAllTokens
          ? cfg.order.map((ch, i) => `<span class="trav-tok">${i + 1}. ${ch}</span>`).join('')
          : '<span class="trav-tok-muted">Memulai animasi...</span>';

        if (cfg.isQueue && travQueueTokens) {
          travQueueTokens.innerHTML = '<span class="trav-tok q-tok">F (siap dequeue)</span>';
        }
      }

      travBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          travBtns.forEach((b) => b.classList.toggle('active', b === btn));
          resetTravVisual(btn.dataset.travMode, true);
        });
      });

      if (btnPlayTrav) {
        btnPlayTrav.addEventListener('click', () => {
          resetTravVisual(curTravMode, false);
          const cfg = travConfigs[curTravMode];
          let step = 0;
          travTokens.innerHTML = '';

          function tick() {
            if (step >= cfg.order.length) {
              clearInterval(travTimer);
              travTimer = null;
              return;
            }
            const ch = cfg.order[step];
            travSvg.querySelectorAll('.trav-node').forEach((g) => {
              const id = g.dataset.trNode;
              const idx = cfg.order.indexOf(id);
              const c = g.querySelector('circle');
              const t = g.querySelector('text');
              if (idx === step) {
                c.setAttribute('fill', cfg.dotPos.fill);
                c.setAttribute('stroke', cfg.dotPos.fill);
                c.setAttribute('stroke-width', '3.5');
                t.setAttribute('fill', '#ffffff');
              } else if (idx < step) {
                c.setAttribute('fill', '#e0e7ff');
                c.setAttribute('stroke', '#6366f1');
                t.setAttribute('fill', '#312e81');
              }
            });
            const span = document.createElement('span');
            span.className = 'trav-tok is-fresh';
            span.textContent = `${step + 1}. ${ch}`;
            travTokens.appendChild(span);

            if (cfg.isQueue && cfg.queues[step] && travQueueTokens) {
              travQueueTokens.innerHTML = cfg.queues[step]
                .map((q) => `<span class="trav-tok q-tok">${q}</span>`)
                .join('');
            }
            step++;
          }
          tick();
          travTimer = setInterval(tick, 650);
        });
      }

      resetTravVisual('pre', true);
    }
  };

  Guides.tree = TREE_GUIDE;
})(window.STDGuides);
