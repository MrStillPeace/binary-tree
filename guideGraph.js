/* ==========================================================================
   guideGraph.js — Materi Visual Lengkap, Diagram SVG Interaktif & Pembahasan
   Bab 3: Graph Introduction, Representation, BFS/DFS & Topological Sort
   (Slide 08_1 s.d. 08_4 — CDK2AAB4 Struktur Data)
   ========================================================================== */

window.STDGuides = window.STDGuides || {};

(function (Guides) {
  'use strict';

  const GRAPH_GUIDE = {
    id: 'graph',
    title: 'Graph, BFS/DFS & Topological Sort',
    shortTitle: 'Graph',
    accent: 'teal',
    slideRef: 'Slide 08_1 • 08_2 • 08_3 • 08_4 — CDK2AAB4',
    heroBadge: 'BAB 3 • GRAPH DATA STRUCTURE',
    heroTitle: 'Peta Koneksi Bebas: Rute Terpendek, BFS/DFS & Urutan Tugas!',
    heroDesc:
      'Kalau Tree punya aturan ketat (harus 1 Root, tidak boleh berputar/cycle), maka Graph adalah struktur jaringan paling bebas! Simpul (Vertex) bisa saling terhubung membentuk jalur bolak-balik, siklus, hingga peta berbobot. Di sini kamu kuasai semua jenis Graph, 3 representasi (Matrix & List), BFS 2-status vs 3-status, DFS Stack, sampai Topological Sort!',
    quickHighlights: [
      { icon: '🗺️', label: 'Konsep & 12 Jenis', desc: 'Directed, DAG, Bipartite, Spanning Tree' },
      { icon: '📊', label: '3 Representasi', desc: 'Adjacency Matrix, Incidence Matrix, Adj List' },
      { icon: '🔍', label: 'BFS vs DFS', desc: 'Queue vs Stack + Optimasi 3 Status BFS!' },
      { icon: '📋', label: 'Topological Sort', desc: 'Urutkan tugas DAG pakai In-Degree & Queue' }
    ],
    toc: [
      { id: 'gr-intro', label: '1. Analogi Twin Peaks & Dasar Graph' },
      { id: 'gr-kamus', label: '2. Kamus Visual 12 Jenis & Exercise Kota AS' },
      { id: 'gr-repr', label: '3. Lab Interaktif 3 Representasi Graph' },
      { id: 'gr-trav', label: '4. BFS (2 vs 3 Status) & DFS Stack' },
      { id: 'gr-topo', label: '5. Topological Sort (DAG & Queue Kahn)' },
      { id: 'gr-quiz', label: '6. Kuis Kilat UAS Graph' }
    ],

    renderHtml() {
      return `
        <!-- ==================== 1. ANALOGI TWIN PEAKS & DASAR ==================== -->
        <article id="gr-intro" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">01</span> Graph Introduction (Slide 08_1 hal. 2–15)</div>
          <h2>Apa Itu Graph? Mulai dari Peta Bus Twin Peaks!</h2>
          <p class="lead-p">
            Secara matematis, sebuah Graph ditulis <strong>G = (V, E)</strong> — gabungan dari himpunan simpul <strong>Vertices (V)</strong> dan garis penghubung <strong>Edges (E)</strong>.
            Dua simpul yang terhubung langsung oleh 1 garis disebut <strong>Neighbors (Tetangga)</strong> atau <strong>Adjacent</strong>.
          </p>

          <div class="analogy-box tone-teal">
            <div class="analogy-icon" aria-hidden="true">🚌</div>
            <div>
              <strong>Kisah Slide 2–8 (Twin Peaks → Golden Gate Bridge):</strong>
              Kamu ingin pergi dari <em>Twin Peaks</em> ke <em>Golden Gate Bridge</em> dengan <strong>pindah bus paling sedikit</strong> (Shortest-Path Problem).
              Coba klik tombol <strong>Step 1, Step 2, Step 3</strong> di bawah untuk melihat bagaimana gelombang <strong>BFS</strong> menemukannya dalam 3 langkah!
            </div>
          </div>

          <div class="interactive-toolbar" role="group" aria-label="Eksplorasi langkah BFS Twin Peaks">
            <span class="it-label">Gelombang pencarian:</span>
            <button type="button" class="chip-btn active" data-tp-step="0">Start (0 Step)</button>
            <button type="button" class="chip-btn" data-tp-step="1">1 Step</button>
            <button type="button" class="chip-btn" data-tp-step="2">2 Steps</button>
            <button type="button" class="chip-btn" data-tp-step="3">3 Steps (Ketemu! ★)</button>
            <button type="button" class="chip-btn" data-tp-step="4">Bandingkan Rute 4 Steps</button>
          </div>

          <figure class="visual-figure">
            <svg id="svgTwinPeaks" viewBox="0 0 740 235" class="guide-svg" role="img" aria-label="Peta bus Twin Peaks menuju Golden Gate Bridge dari Slide 08_1">
              <defs>
                <marker id="tpArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
                </marker>
                <marker id="tpArrActive" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488"/>
                </marker>
                <marker id="tpArrAlt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
                </marker>
              </defs>

              <!-- Edges -->
              <g id="tpEdges" stroke="#94a3b8" stroke-width="2.6" fill="none">
                <line data-tpe="s-u1" x1="112" y1="100" x2="238" y2="48" marker-end="url(#tpArr)"/>
                <line data-tpe="s-d1" x1="112" y1="138" x2="238" y2="188" marker-end="url(#tpArr)"/>
                <line data-tpe="u1-u2" x1="286" y1="42" x2="480" y2="54" marker-end="url(#tpArr)"/>
                <line data-tpe="d1-m" x1="282" y1="176" x2="364" y2="128" marker-end="url(#tpArr)"/>
                <line data-tpe="d1-d2" x1="286" y1="194" x2="480" y2="186" marker-end="url(#tpArr)"/>
                <line data-tpe="m-u2" x1="406" y1="108" x2="484" y2="66" marker-end="url(#tpArr)"/>
                <line data-tpe="d2-u2" x1="504" y1="162" x2="504" y2="78" marker-end="url(#tpArr)"/>
                <line data-tpe="u2-g" x1="526" y1="64" x2="612" y2="104" marker-end="url(#tpArr)"/>
              </g>

              <!-- Edge labels -->
              <g font-family="Nunito,sans-serif" font-size="11" font-weight="800" fill="#475569">
                <text x="165" y="64" text-anchor="middle">WALK</text>
                <text x="165" y="178" text-anchor="middle">WALK</text>
                <text x="385" y="38" text-anchor="middle">BUS #44</text>
                <text x="316" y="144" text-anchor="middle">BUS #33</text>
                <text x="385" y="210" text-anchor="middle">BUS #33</text>
                <text x="444" y="76" text-anchor="middle">BUS #5L</text>
                <text x="538" y="128" text-anchor="middle">BUS #38L</text>
                <text x="580" y="74" text-anchor="middle">BUS #28</text>
              </g>

              <!-- Nodes -->
              <g data-tpn="s" transform="translate(74, 118)">
                <circle r="40" fill="#ccfbf1" stroke="#0d9488" stroke-width="3"/>
                <text y="-6" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="13" font-weight="700" fill="#115e59">TWIN</text>
                <text y="11" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="13" font-weight="700" fill="#115e59">PEAKS</text>
              </g>
              <g data-tpn="u1" transform="translate(262, 42)"><circle r="21" fill="#fff" stroke="#475569" stroke-width="2.4"/><text y="1" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700">H1</text></g>
              <g data-tpn="d1" transform="translate(262, 194)"><circle r="21" fill="#fff" stroke="#475569" stroke-width="2.4"/><text y="1" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700">H2</text></g>
              <g data-tpn="m" transform="translate(386, 118)"><circle r="21" fill="#fff" stroke="#475569" stroke-width="2.4"/><text y="1" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700">H3</text></g>
              <g data-tpn="d2" transform="translate(504, 184)"><circle r="21" fill="#fff" stroke="#475569" stroke-width="2.4"/><text y="1" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700">H4</text></g>
              <g data-tpn="u2" transform="translate(504, 56)"><circle r="21" fill="#fff" stroke="#475569" stroke-width="2.4"/><text y="1" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700">H5</text></g>
              <g data-tpn="g" transform="translate(658, 122)">
                <circle r="44" fill="#fff" stroke="#475569" stroke-width="2.8"/>
                <text y="-10" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="#0f172a">GOLDEN</text>
                <text y="5" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="#0f172a">GATE</text>
                <text y="20" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">BRIDGE</text>
              </g>
            </svg>
            <figcaption id="tpCaption">Posisi awal di <strong>Twin Peaks</strong>. Bisakah sampai ke Golden Gate Bridge dalam 1, 2, atau 3 langkah?</figcaption>
          </figure>

          <div class="mini-callout-row">
            <div class="mc-box">
              <strong>🤝 Neighbors (Contoh Poker Slide 10–14):</strong>
              <code>Alex → Rama → Adit ← Tom</code>. <strong>Rama</strong> adalah tetangga langsung Alex. <strong>Adit BUKAN</strong> tetangga Alex (tidak ada garis langsung), tapi Adit tetangga Rama &amp; Tom!
            </div>
            <div class="mc-box">
              <strong>📏 Rumus Jumlah Edge Maksimum (Slide 34):</strong>
              Pada Undirected Graph sederhana: <code>0 ≤ |E| ≤ |V|(|V| − 1) / 2</code>. Jika <code>|E| &lt; |V| log |V|</code> → <strong>Sparse Graph</strong>; jika hampir penuh → <strong>Dense Graph</strong>!
            </div>
          </div>
        </article>

        <!-- ==================== 2. KAMUS VISUAL 12 JENIS GRAPH ==================== -->
        <article id="gr-kamus" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">02</span> Kamus Visual Terminologi &amp; Jenis Graph (Slide 08_1 hal. 16–40)</div>
          <h2>12 Istilah &amp; Jenis Graph yang Wajib Kamu Kenali di UAS</h2>

          <div class="vocab-grid">
            <div class="vocab-card">
              <div class="vc-head">1. Directed vs Undirected</div>
              <svg viewBox="0 0 210 72" class="vc-svg" role="img" aria-label="Directed edge dengan panah dan Undirected edge tanpa panah">
                <defs><marker id="vcA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0d9488"/></marker></defs>
                <line x1="34" y1="22" x2="86" y2="22" stroke="#0d9488" stroke-width="2.4" marker-end="url(#vcA)"/>
                <circle cx="22" cy="22" r="11" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/><text x="22" y="23" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="700">u</text>
                <circle cx="100" cy="22" r="11" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/><text x="100" y="23" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="700">v</text>
                <text x="158" y="26" font-size="10.5" font-weight="800" fill="#0f766e">Directed (1 arah)</text>
                <line x1="34" y1="54" x2="88" y2="54" stroke="#4f46e5" stroke-width="2.4"/>
                <circle cx="22" cy="54" r="11" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/><text x="22" y="55" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="700">u</text>
                <circle cx="100" cy="54" r="11" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/><text x="100" y="55" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="700">v</text>
                <text x="158" y="58" font-size="10.5" font-weight="800" fill="#3730a3">Undirected (2 arah)</text>
              </svg>
              <p><strong>Directed (Digraph):</strong> pasangan terurut <code>(u, v)</code> (jalan satu arah). <strong>Undirected:</strong> dua arah (rel kereta / penerbangan).</p>
            </div>

            <div class="vocab-card">
              <div class="vc-head">2. Adjacent vs Incident</div>
              <svg viewBox="0 0 210 72" class="vc-svg" role="img" aria-label="Ilustrasi Adjacent antar simpul dan Incident antara simpul dan edge">
                <line x1="48" y1="36" x2="162" y2="36" stroke="#ea580c" stroke-width="3.2"/>
                <rect x="92" y="10" width="26" height="18" rx="6" fill="#ffedd5" stroke="#ea580c"/><text x="105" y="22" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9a3412">E</text>
                <circle cx="36" cy="36" r="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/><text x="36" y="37" text-anchor="middle" dominant-baseline="central" font-size="12" font-weight="700">A</text>
                <circle cx="174" cy="36" r="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/><text x="174" y="37" text-anchor="middle" dominant-baseline="central" font-size="12" font-weight="700">B</text>
                <text x="105" y="61" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">A↔B = Adjacent • A,B↔E = Incident</text>
              </svg>
              <p><strong>Adjacent</strong> = hubungan <em>Vertex ↔ Vertex</em>. <strong>Incident</strong> = hubungan <em>Vertex ↔ Edge</em>.</p>
            </div>

            <div class="vocab-card">
              <div class="vc-head">3. Self-Loop, Parallel &amp; Degree</div>
              <svg viewBox="0 0 210 72" class="vc-svg" role="img" aria-label="Ilustrasi self-loop dan parallel edges">
                <path d="M 38 30 C 12 4, 12 66, 38 42" fill="none" stroke="#e11d48" stroke-width="2.2"/>
                <circle cx="48" cy="36" r="13" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/><text x="48" y="37" text-anchor="middle" dominant-baseline="central" font-size="11.5" font-weight="700">A</text>
                <path d="M 116 32 Q 146 10 176 32" fill="none" stroke="#0284c7" stroke-width="2.2"/>
                <path d="M 116 40 Q 146 62 176 40" fill="none" stroke="#0284c7" stroke-width="2.2"/>
                <circle cx="106" cy="36" r="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="106" y="37" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="700">X</text>
                <circle cx="186" cy="36" r="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><text x="186" y="37" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="700">Y</text>
              </svg>
              <p><strong>Self-loop:</strong> edge ke dirinya sendiri. <strong>Parallel:</strong> 2+ edge hubungkan pasangan simpul sama. <strong>Degree:</strong> jumlah edge incident pada simpul.</p>
            </div>

            <div class="vocab-card">
              <div class="vc-head">4. Path &amp; Cycle (Simple)</div>
              <svg viewBox="0 0 210 72" class="vc-svg" role="img" aria-label="Ilustrasi simple cycle C D A B C">
                <rect x="52" y="14" width="106" height="44" rx="4" fill="none" stroke="#7c3aed" stroke-width="2.4" stroke-dasharray="5 3"/>
                ${[['C',52,14],['D',158,14],['B',52,58],['A',158,58]].map(([t,x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-size="10.5" font-weight="700">${t}</text>`).join('')}
              </svg>
              <p><strong>Simple Path:</strong> urutan vertex tanpa pengulangan. <strong>Cycle:</strong> path dengan simpul awal = simpul akhir (<code>C→D→A→B→C</code>).</p>
            </div>

            <div class="vocab-card">
              <div class="vc-head">5. Connected vs Components</div>
              <svg viewBox="0 0 210 72" class="vc-svg" role="img" aria-label="Disconnected graph dengan dua connected components">
                <line x1="28" y1="42" x2="62" y2="20" stroke="#0284c7" stroke-width="2.2"/><line x1="62" y1="20" x2="62" y2="56" stroke="#0284c7" stroke-width="2.2"/>
                <line x1="128" y1="20" x2="178" y2="20" stroke="#059669" stroke-width="2.2"/><line x1="128" y1="20" x2="128" y2="56" stroke="#059669" stroke-width="2.2"/><line x1="178" y1="20" x2="178" y2="56" stroke="#059669" stroke-width="2.2"/><line x1="128" y1="20" x2="178" y2="56" stroke="#059669" stroke-width="2.2"/>
                ${[['G',28,42,'#e0f2fe'],['C',62,20,'#e0f2fe'],['B',62,56,'#e0f2fe'],['D',128,20,'#d1fae5'],['F',178,20,'#d1fae5'],['A',128,56,'#d1fae5'],['E',178,56,'#d1fae5']].map(([t,x,y,bg])=>`<circle cx="${x}" cy="${y}" r="10" fill="${bg}" stroke="#334155" stroke-width="1.8"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-size="9.5" font-weight="700">${t}</text>`).join('')}
              </svg>
              <p><strong>Connected:</strong> ada path antar semua pasangan simpul. Jika terputus, tiap pulau terpisah disebut <strong>Connected Component</strong>.</p>
            </div>

            <div class="vocab-card">
              <div class="vc-head">6. DAG (Directed Acyclic Graph)</div>
              <svg viewBox="0 0 210 72" class="vc-svg" role="img" aria-label="Directed Acyclic Graph A B C D tanpa siklus">
                <defs><marker id="dagA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0d9488"/></marker></defs>
                <line x1="66" y1="18" x2="142" y2="18" stroke="#0d9488" stroke-width="2" marker-end="url(#dagA)"/>
                <line x1="54" y1="29" x2="54" y2="45" stroke="#0d9488" stroke-width="2" marker-end="url(#dagA)"/>
                <line x1="145" y1="48" x2="66" y2="24" stroke="#0d9488" stroke-width="2" marker-end="url(#dagA)"/>
                <line x1="156" y1="45" x2="156" y2="29" stroke="#0d9488" stroke-width="2" marker-end="url(#dagA)"/>
                <line x1="142" y1="56" x2="68" y2="56" stroke="#0d9488" stroke-width="2" marker-end="url(#dagA)"/>
                ${[['A',54,18],['B',156,18],['D',54,56],['C',156,56]].map(([t,x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-size="10.5" font-weight="700">${t}</text>`).join('')}
              </svg>
              <p>Graph <strong>berarah TANPA cycle</strong>! Syarat mutlak agar bisa dijalankan <strong>Topological Sort</strong>.</p>
            </div>

            <div class="vocab-card">
              <div class="vc-head">7. Spanning Tree &amp; Forest</div>
              <svg viewBox="0 0 210 72" class="vc-svg" role="img" aria-label="Segitiga ABC dan 3 spanning tree-nya">
                <!-- G -->
                <polygon points="34,16 16,54 52,54" fill="none" stroke="#94a3b8" stroke-width="2"/>
                <text x="34" y="68" text-anchor="middle" font-size="8.5" font-weight="800" fill="#64748b">Graf G</text>
                <!-- ST 1 -->
                <polyline points="82,54 100,16 118,54" fill="none" stroke="#059669" stroke-width="2.4"/>
                <!-- ST 2 -->
                <polyline points="134,16 152,54 118,54" fill="none" stroke="#0284c7" stroke-width="2.4" transform="translate(12,0)"/>
                <!-- ST 3 -->
                <polyline points="174,54 192,16 174,54 202,54" fill="none" stroke="#7c3aed" stroke-width="2.4"/>
                <text x="148" y="68" text-anchor="middle" font-size="8.5" font-weight="800" fill="#059669">3 Spanning Trees (buang 1 edge!)</text>
              </svg>
              <p><strong>Forest:</strong> kumpulan tree terpisah. <strong>Spanning Tree:</strong> subgraph memuat semua simpul &amp; membentuk tepat 1 tree (tanpa cycle).</p>
            </div>

            <div class="vocab-card">
              <div class="vc-head">8. Bipartite Graph (Slide 31)</div>
              <svg viewBox="0 0 210 72" class="vc-svg" role="img" aria-label="Perbandingan Not Bipartite dan Bipartite">
                <!-- Not Bipartite -->
                <rect x="18" y="14" width="52" height="40" fill="none" stroke="#e11d48" stroke-width="2"/>
                <line x1="18" y1="54" x2="70" y2="14" stroke="#e11d48" stroke-width="2.2"/>
                ${[[18,14,'#4f46e5'],[70,14,'#f59e0b'],[18,54,'#f59e0b'],[70,54,'#4f46e5']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`).join('')}
                <text x="44" y="68" text-anchor="middle" font-size="8.5" font-weight="800" fill="#e11d48">✕ Not Bipartite</text>
                <!-- Bipartite -->
                <rect x="132" y="14" width="52" height="40" fill="none" stroke="#059669" stroke-width="2"/>
                ${[[132,14,'#4f46e5'],[184,14,'#f59e0b'],[132,54,'#f59e0b'],[184,54,'#4f46e5']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`).join('')}
                <text x="158" y="68" text-anchor="middle" font-size="8.5" font-weight="800" fill="#059669">✓ Bipartite (2 warna)</text>
              </svg>
              <p>Semua simpul bisa dibagi jadi <strong>2 kubu warna</strong> sehingga setiap edge hanya menghubungkan warna berbeda!</p>
            </div>

            <div class="vocab-card">
              <div class="vc-head">9. Complete &amp; Weighted Network</div>
              <svg viewBox="0 0 210 72" class="vc-svg" role="img" aria-label="Complete graph K4 dengan semua diagonal terhubung">
                <rect x="52" y="14" width="106" height="44" fill="none" stroke="#d97706" stroke-width="2"/>
                <line x1="52" y1="14" x2="158" y2="58" stroke="#d97706" stroke-width="2"/>
                <line x1="158" y1="14" x2="52" y2="58" stroke="#d97706" stroke-width="2"/>
                ${[['A',52,14],['B',158,14],['D',52,58],['C',158,58]].map(([t,x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-size="10.5" font-weight="700">${t}</text>`).join('')}
              </svg>
              <p><strong>Complete Graph:</strong> semua pasangan simpul terhubung. <strong>Weighted:</strong> edge punya bobot (jarak/biaya); jika berarah disebut <strong>Network</strong>.</p>
            </div>
          </div>

          <!-- Pembahasan Exercise Slide 40 (Peta Kota AS) -->
          <section class="accordion" aria-label="Pembahasan Exercise Peta 8 Kota AS">
            <details>
              <summary>📝 Pembahasan Exercise Slide 40: Graf Berarah &amp; Berbobot 8 Kota AS (V, E, Path, Cycle, Degree!)</summary>
              <div class="details-body">
                <svg viewBox="0 0 700 265" class="guide-svg" role="img" aria-label="Graf berarah berbobot 8 kota Amerika Serikat dari Exercise Slide 40">
                  <defs>
                    <marker id="usArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
                    </marker>
                    <marker id="usArrCyc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                      <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48"/>
                    </marker>
                  </defs>
                  <!-- Normal edges -->
                  <g stroke="#475569" stroke-width="2.2" fill="none">
                    <line x1="590" y1="36" x2="364" y2="86" marker-end="url(#usArr)"/>
                    <line x1="596" y1="42" x2="544" y2="122" marker-end="url(#usArr)"/>
                    <line x1="528" y1="124" x2="366" y2="92" marker-end="url(#usArr)"/>
                    <line x1="342" y1="92" x2="210" y2="112" marker-end="url(#usArr)"/>
                    <line x1="186" y1="116" x2="88" y2="136" marker-end="url(#usArr)"/>
                    <line x1="188" y1="122" x2="86" y2="196" marker-end="url(#usArr)"/>
                    <line x1="76" y1="146" x2="76" y2="192" marker-end="url(#usArr)"/>
                    <line x1="322" y1="224" x2="88" y2="204" marker-end="url(#usArr)"/>
                  </g>
                  <!-- Cycle edges in Rose: 6 -> 7 -> 8 -> 6 -->
                  <g stroke="#e11d48" stroke-width="2.8" fill="none">
                    <line x1="534" y1="138" x2="480" y2="220" marker-end="url(#usArrCyc)"/>
                    <line x1="464" y1="228" x2="346" y2="228" marker-end="url(#usArrCyc)"/>
                    <line x1="342" y1="220" x2="526" y2="136" marker-end="url(#usArrCyc)"/>
                  </g>
                  <!-- Weights -->
                  <g font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#1e293b">
                    <text x="476" y="52">1500</text><text x="582" y="92">250</text><text x="444" y="102">1000</text>
                    <text x="272" y="96">1200</text><text x="132" y="118">800</text><text x="148" y="168">1000</text>
                    <text x="48" y="174">300</text><text x="196" y="206">1700</text>
                    <text x="518" y="186" fill="#be123c">900</text><text x="404" y="246" fill="#be123c">1000</text><text x="412" y="176" fill="#be123c">1400</text>
                  </g>
                  <!-- City Nodes -->
                  ${[
                    ['5', 'Boston(5)', 600, 32, 0, -18], ['6', 'New York(6)', 538, 130, 52, 4],
                    ['4', 'Chicago(4)', 352, 88, 0, -18], ['3', 'Denver(3)', 196, 114, 0, -18],
                    ['2', 'San Francisco(2)', 76, 138, 0, -18], ['1', 'Los Angeles(1)', 76, 204, 0, 24],
                    ['7', 'Miami(7)', 474, 228, 42, 4], ['8', 'New Orleans(8)', 334, 228, 0, 24]
                  ].map(([n,lbl,x,y,lx,ly])=>`
                    <circle cx="${x}" cy="${y}" r="11" fill="#0f172a"/>
                    <text x="${x}" y="${y+1}" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="10.5" font-weight="700" fill="#fff">${n}</text>
                    <text x="${x+lx}" y="${y+ly}" text-anchor="middle" font-family="Nunito,sans-serif" font-size="11.5" font-weight="800" fill="#1e293b">${lbl}</text>
                  `).join('')}
                </svg>

                <ul class="clean-list">
                  <li><strong>V</strong> = <code>{1 (LA), 2 (SF), 3 (Denver), 4 (Chicago), 5 (Boston), 6 (NY), 7 (Miami), 8 (New Orleans)}</code> → <strong>|V| = 8</strong>.</li>
                  <li><strong>E</strong> = <code>{(5,4), (5,6), (6,4), (6,7), (4,3), (3,2), (3,1), (2,1), (7,8), (8,6), (8,1)}</code> → <strong>|E| = 11</strong>.</li>
                  <li><strong>Contoh Path:</strong> <code>Boston(5) → Chicago(4) → Denver(3) → Los Angeles(1)</code> (panjang = <strong>3 edge</strong>, total bobot = 1500+1200+1000 = <strong>3700</strong>).</li>
                  <li><strong>Cycle yang Ada (garis merah!):</strong> <code>New York(6) → Miami(7) → New Orleans(8) → New York(6)</code> (panjang = <strong>3 edge</strong>, bobot = 900+1000+1400 = <strong>3300</strong>)!</li>
                </ul>

                <div class="table-scroll">
                  <table class="data-table">
                    <caption>Derajat (Degree) Tiap Simpul pada Graf 8 Kota AS</caption>
                    <thead>
                      <tr><th scope="col">Vertex</th><th scope="col">LA (1)</th><th scope="col">SF (2)</th><th scope="col">Denver (3)</th><th scope="col">Chicago (4)</th><th scope="col">Boston (5)</th><th scope="col">NY (6)</th><th scope="col">Miami (7)</th><th scope="col">N. Orleans (8)</th></tr>
                    </thead>
                    <tbody>
                      <tr><th scope="row">In-Degree</th><td>3</td><td>1</td><td>1</td><td>2</td><td>0</td><td>2</td><td>1</td><td>1</td></tr>
                      <tr><th scope="row">Out-Degree</th><td>0</td><td>1</td><td>2</td><td>1</td><td>2</td><td>2</td><td>1</td><td>2</td></tr>
                      <tr><th scope="row">Total Degree</th><td><strong>3</strong></td><td><strong>2</strong></td><td><strong>3</strong></td><td><strong>3</strong></td><td><strong>2</strong></td><td><strong>4</strong></td><td><strong>2</strong></td><td><strong>3</strong></td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </details>
          </section>
        </article>

        <!-- ==================== 3. LAB INTERAKTIF 3 REPRESENTASI GRAPH ==================== -->
        <article id="gr-repr" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">03</span> Graph Representation (Slide 08_2 hal. 2–11)</div>
          <h2>Lab Interaktif: Adjacency Matrix, Incidence Matrix &amp; Adjacency List!</h2>
          <p>
            Pilih salah satu contoh graf persis dari <strong>Slide 08_2</strong> (termasuk <strong>Exercise Slide 11</strong>!) untuk melihat ketiganya sekaligus secara live:
          </p>

          <div class="interactive-toolbar" role="group" aria-label="Pilih contoh graf untuk melihat 3 representasinya">
            <button type="button" class="chip-btn active" data-grepr="undir">1. Undirected (A–F, Slide 4 &amp; 9)</button>
            <button type="button" class="chip-btn" data-grepr="dir">2. Directed (A–F, Slide 5)</button>
            <button type="button" class="chip-btn" data-grepr="weighted">3. Weighted + Loop (1–6, Slide 6)</button>
            <button type="button" class="chip-btn" data-grepr="incdir">4. Digraph Incidence (v1–v4, Slide 8)</button>
            <button type="button" class="chip-btn" data-grepr="ex11">📝 Exercise Slide 11 (a,b,c,d)</button>
          </div>

          <div id="graphReprLab" class="repr-lab"></div>

          <div class="table-scroll" style="margin-top:14px;">
            <table class="data-table">
              <caption>Kapan Pakai Adjacency Matrix vs Adjacency List?</caption>
              <thead>
                <tr><th scope="col">Aspek</th><th scope="col">Adjacency Matrix (|V| × |V|)</th><th scope="col">Incidence Matrix (|V| × |E|)</th><th scope="col">Adjacency List</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Memori</th><td><code>O(|V|²)</code> — boros jika Sparse</td><td><code>O(|V| · |E|)</code></td><td><strong><code>O(|V| + |E|)</code> — hemat untuk Sparse!</strong></td></tr>
                <tr><th scope="row">Cek Edge (u,v)</th><td><strong><code>O(1)</code> super cepat!</strong></td><td><code>O(|E|)</code></td><td><code>O(degree(u))</code></td></tr>
                <tr><th scope="row">Aturan Khusus</th><td>Undirected = simetris; Weighted pakai bobot / <code>~</code></td><td>Digraph: <strong>+1 masuk</strong>, <strong>−1 keluar</strong>, 0 lain</td><td>Dipakai langsung di BFS, DFS &amp; TopSort!</td></tr>
              </tbody>
            </table>
          </div>
        </article>

        <!-- ==================== 4. BFS (2 vs 3 STATUS) & DFS ==================== -->
        <article id="gr-trav" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">04</span> Graph Traversals: BFS &amp; DFS (Slide 08_3 hal. 2–57)</div>
          <h2>BFS vs DFS: Kembar Identik Beda Container + Optimasi 3 Status!</h2>
          <p>
            <strong>BFS (Breadth-First Search)</strong> mencari secara <em>melebar per tingkat</em> (1st-degree friends dulu baru 2nd-degree, persis cerita mencari penjual mangga di Slide 6–27!). BFS bisa menjawab 2 hal: <em>(1) Apakah ada jalur?</em> dan <em>(2) Mana jalur terpendek?</em>
            Sebaliknya, <strong>DFS (Depth-First Search)</strong> (John Hopcroft &amp; Robert Tarjan) <em>menyelam sedalam mungkin</em> lalu <strong>backtrack</strong> jika buntu!
          </p>

          <div class="analogy-box tone-indigo">
            <div class="analogy-icon" aria-hidden="true">🤯</div>
            <div>
              <strong>The Grand Unification (Slide 46–47):</strong>
              Pseudocode BFS dan DFS sebenarnya <strong>100% SAMA</strong>! Bedanya cuma 1 kata pada tipe <strong>Container <code>C</code></strong>:
              ganti <code>C = Queue (FIFO)</code> → jadilah <strong>BFS</strong>; ganti <code>C = Stack (LIFO)</code> → jadilah <strong>DFS</strong>!
            </div>
          </div>

          <h3>🔥 Materi Emas Supplementary (Slide 50–57): Kenapa BFS 2-Status Boros?</h3>
          <p>
            Lihat trace BFS pada graf <code>1..8</code> (Slide 37 vs Slide 56)!
            Di versi <strong>2-Status</strong> (<code>UNVISITED / VISITED</code>), sebuah node baru ditandai <code>VISITED</code> <em>setelah keluar (dequeue)</em>. Akibatnya simpul <code>8</code> yang punya 4 tetangga (4, 5, 6, 7) ikut <strong>di-enqueue sampai 4 KALI (<code>8 8 8 8</code>)</strong>!
            Solusi <strong>3-Status (Slide 51–55)</strong>:
          </p>
          <div class="pill-grid-3">
            <div class="mini-pill-card"><span class="mp-num">Status 0</span><strong>UNPROCESSED</strong><p>Belum pernah ditemukan sama sekali.</p></div>
            <div class="mini-pill-card"><span class="mp-num">Status 1</span><strong>INPROCESS</strong><p>Sudah masuk <strong>Queue</strong>! Tandai <code>visit(G, v)</code> <em>sebelum enqueue</em> agar tidak masuk 2 kali!</p></div>
            <div class="mini-pill-card"><span class="mp-num">Status 2</span><strong>PROCESSED</strong><p>Sudah selesai diproses seluruh tetangganya (<code>visit(G, u)</code> di akhir loop).</p></div>
          </div>

          <div class="two-col-visual" style="margin-top:14px;">
            <div class="table-scroll">
              <table class="data-table compact-table">
                <caption>❌ BFS 2-Status (Slide 37) — Duplikat 8!</caption>
                <thead><tr><th scope="col">Queue Q ({head} kiri)</th><th scope="col">u VISITED</th></tr></thead>
                <tbody>
                  <tr><td><code>1</code></td><td></td></tr>
                  <tr><td><code>2 3</code></td><td>1</td></tr>
                  <tr><td><code>3 4 5</code></td><td>1 2</td></tr>
                  <tr><td><code>4 5 6 7</code></td><td>1 2 3</td></tr>
                  <tr><td><code>5 6 7 8</code></td><td>1 2 3 4</td></tr>
                  <tr><td><code>6 7 <mark>8 8</mark></code></td><td>1 2 3 4 5</td></tr>
                  <tr><td><code>7 <mark>8 8 8</mark></code></td><td>1 2 3 4 5 6</td></tr>
                  <tr><td><code><mark>8 8 8 8</mark></code></td><td>1 2 3 4 5 6 7</td></tr>
                  <tr><td><code>8 8 8 → 8 8 → 8 → empty</code></td><td>1 2 3 4 5 6 7 8 (3 iterasi sia-sia!)</td></tr>
                </tbody>
              </table>
            </div>
            <div class="table-scroll">
              <table class="data-table compact-table">
                <caption>✅ BFS 3-Status (Slide 56) — Bersih &amp; Cepat!</caption>
                <thead><tr><th scope="col">Queue Q ({head} kiri)</th><th scope="col">u VISITED (2)</th></tr></thead>
                <tbody>
                  <tr><td><code>1</code></td><td></td></tr>
                  <tr><td><code>2 3</code></td><td>1</td></tr>
                  <tr><td><code>3 4 5</code></td><td>1 2</td></tr>
                  <tr><td><code>4 5 6 7</code></td><td>1 2 3</td></tr>
                  <tr><td><code>5 6 7 8</code></td><td>1 2 3 4</td></tr>
                  <tr><td><code>6 7 8</code> ✨</td><td>1 2 3 4 5</td></tr>
                  <tr><td><code>7 8</code> ✨</td><td>1 2 3 4 5 6</td></tr>
                  <tr><td><code>8</code> ✨</td><td>1 2 3 4 5 6 7</td></tr>
                  <tr><td><code>empty</code> (Langsung selesai!)</td><td>1 2 3 4 5 6 7 8</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <section class="accordion" aria-label="Pembahasan Exercise Graf a sampai j">
            <details>
              <summary>📝 Pembahasan Exercise Slide 39: Trace BFS &amp; DFS pada Graf 10 Simpul (a..j)!</summary>
              <div class="details-body">
                <p>Dengan memulai dari simpul <code>a</code> dan mengurutkan tetangga secara alfabetis (<code>a: b,f,g,i</code>; <code>b: a,c,f,g</code>; <code>c: b,d</code>; <code>d: c,e</code>; <code>e: d,f</code>; <code>f: a,b,e,h,j</code>; <code>g: a,b,h</code>; <code>h: f,g,i</code>; <code>i: a,h,j</code>; <code>j: f,i</code>):</p>
                <ul class="clean-list">
                  <li><strong>Urutan BFS (Queue, mulai <code>a</code>):</strong> Level 0: <code>a</code> → Level 1: <code>b, f, g, i</code> → Level 2: <code>c</code> (dari b), <code>e, h, j</code> (dari f) → Level 3: <code>d</code> (dari c) ⇒ <strong><code>a, b, f, g, i, c, e, h, j, d</code></strong>!</li>
                  <li><strong>Urutan DFS (Stack, push alfabetis sehingga yang besar di-pop dulu, mulai <code>a</code>):</strong> <code>a → i → j → f → h → g → b → c → d → e</code> (atau jika menyelam alfabetis kecil dulu via rekursi: <code>a → b → c → d → e → f → h → g → i → j</code>).</li>
                </ul>
              </div>
            </details>
          </section>
        </article>

        <!-- ==================== 5. TOPOLOGICAL SORT ==================== -->
        <article id="gr-topo" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">05</span> Topological Sort (Slide 08_4 hal. 1–24)</div>
          <h2>Topological Sort: Menyusun Urutan Tugas yang Punya Prasyarat!</h2>
          <p>
            <strong>Topological Sort</strong> adalah pengurutan simpul-simpul pada <strong>DAG (Directed Acyclic Graph)</strong> sehingga jika ada panah <code>v<sub>i</sub> → v<sub>j</sub></code> (artinya <code>v<sub>i</sub></code> harus selesai sebelum <code>v<sub>j</sub></code>), maka <code>v<sub>i</sub></code> selalu muncul <strong>SEBELUM</strong> <code>v<sub>j</sub></code>.
            Contoh di Slide: <em>Rutinitas Pagi</em> (Wake Up → Exercise → Shower → Get Dressed), <em>Prasyarat Mata Kuliah</em>, dan <em>Job Scheduling perakitan mobil</em>.
          </p>

          <div class="analogy-box tone-amber">
            <div class="analogy-icon" aria-hidden="true">🎓</div>
            <div>
              <strong>Contoh Prasyarat Kuliah (Slide 4–9):</strong>
              Untuk dapat <code>H (Degree)</code>, harus lulus <code>G (Senior Seminar)</code> &amp; <code>F (Comp. Lit)</code>. Hasil Topological Sort <strong>TIDAK harus tunggal</strong>! Baik <code>B A E D G C F H</code> maupun <code>C F B A E D G H</code> sama-sama valid selama setiap prasyarat diambil lebih dulu!
            </div>
          </div>

          <h3>2 Versi Algoritma Topological Sort (Slide 11–24)</h3>
          <div class="ops-grid-2">
            <div class="op-card tone-amber">
              <div class="op-title">Versi 1: Scan Array — <code>O(|V|²)</code> (Slide 13)</div>
              <p>Ulangi <code>counter = 1 .. |V|</code>: cari simpul ber-<strong>indegree = 0</strong> dengan scan semua simpul → beri <code>topnum = counter</code> → kurangi <code>indegree</code> semua tetangganya sebesar 1. Jika tidak ada indegree 0 sebelum selesai ⇒ <strong>"Cycle found."</strong>!</p>
            </div>
            <div class="op-card tone-emerald">
              <div class="op-title">Versi 2: Pakai Queue (Special Box / Kahn) — <code>O(|V|+|E|)</code> (Slide 23)</div>
              <p>Jauh lebih cepat untuk <em>sparse graph</em>! Masukkan semua simpul awal ber-<code>indegree == 0</code> ke <strong>Queue</strong>. Tiap <code>dequeue(v)</code>, kurangi <code>indegree[w]</code> tetangganya; <strong>begitu jadi 0 langsung <code>enqueue(w)</code></strong>! Di akhir, jika <code>counter != |V|</code> ⇒ ada <strong>Cycle</strong>!</p>
            </div>
          </div>

          <div class="table-scroll" style="margin-top:14px;">
            <table class="data-table compact-table">
              <caption>Trace Lengkap Topological Sort dengan Queue pada DAG v1–v7 (Slide 15 &amp; 24)</caption>
              <thead>
                <tr><th scope="col">Vertex</th><th scope="col">topnum</th><th scope="col">Step 1</th><th scope="col">Step 2</th><th scope="col">Step 3</th><th scope="col">Step 4</th><th scope="col">Step 5</th><th scope="col">Step 6</th><th scope="col">Step 7</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">v1</th><td><strong>1</strong></td><td class="cell-hi">0</td><td>x</td><td></td><td></td><td></td><td></td><td></td></tr>
                <tr><th scope="row">v2</th><td><strong>2</strong></td><td>1</td><td class="cell-hi">0</td><td>x</td><td></td><td></td><td></td><td></td></tr>
                <tr><th scope="row">v3</th><td><strong>5</strong></td><td>2</td><td>1</td><td>1</td><td>1</td><td class="cell-hi">0</td><td>x</td><td></td></tr>
                <tr><th scope="row">v4</th><td><strong>4</strong></td><td>3</td><td>2</td><td>1</td><td class="cell-hi">0</td><td>x</td><td></td><td></td></tr>
                <tr><th scope="row">v5</th><td><strong>3</strong></td><td>1</td><td>1</td><td class="cell-hi">0</td><td>x</td><td></td><td></td><td></td></tr>
                <tr><th scope="row">v6</th><td><strong>7</strong></td><td>3</td><td>3</td><td>3</td><td>3</td><td>2</td><td>1</td><td class="cell-hi">0</td></tr>
                <tr><th scope="row">v7</th><td><strong>6</strong></td><td>2</td><td>2</td><td>2</td><td>1</td><td>0</td><td class="cell-hi">0</td><td>x</td></tr>
                <tr><th scope="row">Enqueue</th><td>—</td><td><code>v1</code></td><td><code>v2</code></td><td><code>v5</code></td><td><code>v4</code></td><td><code>v3, v7</code></td><td>—</td><td><code>v6</code></td></tr>
                <tr><th scope="row">Dequeue (Hasil)</th><td>—</td><td><strong>v1</strong></td><td><strong>v2</strong></td><td><strong>v5</strong></td><td><strong>v4</strong></td><td><strong>v3</strong></td><td><strong>v7</strong></td><td><strong>v6</strong></td></tr>
              </tbody>
            </table>
          </div>

          <div class="cta-sim-banner tone-teal">
            <div>
              <strong>🎬 Tonton Simulasi Graph Studio 60fps Sekarang!</strong>
              <p>Saksikan langsung animasi Queue <strong>BFS 2-Status vs 3-Status</strong>, Stack <strong>DFS</strong>, hingga pengurangan live <strong>In-Degree Topological Sort</strong> pada DAG <code>v1..v7</code>!</p>
            </div>
            <button type="button" class="cta-sim-btn" data-launch-sim="graph">Buka Simulasi Graph Studio →</button>
          </div>
        </article>

        <!-- ==================== 6. KUIS KILAT GRAPH ==================== -->
        <article id="gr-quiz" class="guide-card quiz-card" data-quiz-topic="graph">
          <div class="card-kicker"><span class="kicker-num">06</span> Cek Pemahaman Ala UAS</div>
          <h2>Kuis Kilat Graph, BFS/DFS &amp; Topological Sort</h2>
          <p>Uji penguasaanmu sebelum meluncur ke Simulasi Graph Studio!</p>
          <div class="quiz-list" id="quiz-graph"></div>
        </article>
      `;
    },

    quiz: [
      {
        q: 'Pada Incidence Matrix untuk sebuah Directed Graph (Digraph, Slide 08_2 hal. 8), berapakah nilai entri a[i][j] jika edge e_j KELUAR (leaves) dari vertex v_i?',
        options: ['+1', '0', '-1', '~ (tak hingga)'],
        answer: 2,
        explain: 'Persis Slide 08_2 hal. 8! Di Digraph Incidence Matrix: +1 jika edge MASUK (enters) ke vertex, dan -1 jika edge KELUAR (leaves) dari vertex.'
      },
      {
        q: 'Mengapa algoritma BFS versi 3-status (UNPROCESSED=0, INPROCESS=1, PROCESSED=2) lebih efisien dibanding versi 2-status?',
        options: [
          'Karena mengganti Queue menjadi Stack',
          'Karena menandai tetangga sebagai INPROCESS (1) saat enqueue sehingga mencegah simpul yang sama masuk Queue berkali-kali',
          'Karena menghapus semua edge di dalam graph',
          'Karena hanya bisa dipakai di Tree'
        ],
        answer: 1,
        explain: 'Benar! Pada graf 1–8 (Slide 57), versi 2-status memasukkan simpul 8 sampai 4 kali (8 8 8 8), sedangkan versi 3-status langsung menandai 8 jadi INPROCESS (1) saat pertama kali di-enqueue.'
      },
      {
        q: 'Dalam Topological Sort (versi Queue / Kahn), bagaimana algoritma mendeteksi bahwa graf ternyata memiliki CYCLE?',
        options: [
          'Jika semua vertex awalnya punya indegree 0',
          'Jika jumlah vertex yang berhasil di-dequeue (counter) kurang dari |V| saat Queue sudah kosong',
          'Jika graf memiliki lebih dari 5 edge',
          'Jika hasil topological sort lebih dari satu kemungkinan'
        ],
        answer: 1,
        explain: 'Tepat sekali! Persis Slide 08_4 hal. 23: "if counter != |V| then output(\'Cycle found.\')". Simpul yang terjebak dalam cycle indegree-nya tidak akan pernah turun menjadi 0.'
      },
      {
        q: 'Berapa jumlah edge MAKSIMUM pada sebuah Undirected Graph sederhana dengan 6 simpul (|V| = 6)?',
        options: ['12 edge', '15 edge', '30 edge', '36 edge'],
        answer: 1,
        explain: 'Rumus Slide 08_1 hal. 34: |E|_max = |V|(|V| - 1) / 2 = 6 × 5 / 2 = 15 edge (Complete Graph K_6)!'
      }
    ],

    bindInteractions(root) {
      // 1. Twin Peaks BFS Wave Explorer
      const tpBtns = root.querySelectorAll('[data-tp-step]');
      const tpSvg = root.querySelector('#svgTwinPeaks');
      const tpCap = root.querySelector('#tpCaption');
      const tpConfig = {
        0: { nodes: ['s'], edges: [], tone: '#0d9488', text: '<strong>Start (0 Step):</strong> Kamu berada di <strong>Twin Peaks</strong>. Belum ada perjalanan.' },
        1: { nodes: ['s', 'u1', 'd1'], edges: ['s-u1', 's-d1'], tone: '#0d9488', text: '<strong>1 Step (Slide 3):</strong> Dengan 1 langkah (WALK), kamu bisa sampai ke <code>H1</code> atau <code>H2</code>. Golden Gate Bridge belum terjangkau!' },
        2: { nodes: ['s', 'u1', 'd1', 'u2', 'm', 'd2'], edges: ['s-u1', 's-d1', 'u1-u2', 'd1-m', 'd1-d2'], tone: '#0d9488', text: '<strong>2 Steps (Slide 4):</strong> Gelombang meluas ke <code>H5</code> (Bus #44), <code>H3</code> (Bus #33), dan <code>H4</code> (Bus #33). Jembatan masih belum kena!' },
        3: { nodes: ['s', 'u1', 'u2', 'g'], edges: ['s-u1', 'u1-u2', 'u2-g'], tone: '#059669', text: '<strong>3 Steps — KETEMU! ★ (Slide 5):</strong> Rute terpendek: <code>Twin Peaks → WALK → H1 → BUS #44 → H5 → BUS #28 → Golden Gate Bridge</code> (cuma 3 langkah!).' },
        4: { nodes: ['s', 'd1', 'm', 'd2', 'u2', 'g'], edges: ['s-d1', 'd1-m', 'm-u2', 'd1-d2', 'd2-u2', 'u2-g'], tone: '#ea580c', text: '<strong>Bandingkan Rute 4 Steps (Slide 6–7):</strong> Lewat bawah (<code>WALK → Bus #33 → Bus #5L/#38L → Bus #28</code>) butuh <strong>4 langkah</strong> — lebih panjang dari hasil BFS!' }
      };

      function applyTp(step) {
        const cfg = tpConfig[step];
        if (!cfg || !tpSvg) return;
        const nSet = new Set(cfg.nodes);
        const eSet = new Set(cfg.edges);
        const isAlt = Number(step) === 4;
        tpSvg.querySelectorAll('[data-tpn]').forEach((g) => {
          const hit = nSet.has(g.dataset.tpn);
          const c = g.querySelector('circle');
          c.setAttribute('fill', hit ? (isAlt ? '#ffedd5' : '#ccfbf1') : '#ffffff');
          c.setAttribute('stroke', hit ? cfg.tone : '#cbd5e1');
          c.setAttribute('stroke-width', hit ? '3.4' : '2');
        });
        tpSvg.querySelectorAll('[data-tpe]').forEach((l) => {
          const hit = eSet.has(l.dataset.tpe);
          l.setAttribute('stroke', hit ? cfg.tone : '#cbd5e1');
          l.setAttribute('stroke-width', hit ? '4' : '2.2');
          l.setAttribute('marker-end', hit ? (isAlt ? 'url(#tpArrAlt)' : 'url(#tpArrActive)') : 'url(#tpArr)');
        });
        if (tpCap) tpCap.innerHTML = cfg.text;
      }

      tpBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          tpBtns.forEach((b) => b.classList.toggle('active', b === btn));
          applyTp(btn.dataset.tpStep);
        });
      });
      applyTp(0);

      // 2. Interactive 3-in-1 Graph Representation Lab
      const reprPresets = {
        undir: {
          title: 'Undirected Graph (A–F) — Slide 08_2 hal. 4 & 9',
          note: 'Perhatikan: Adjacency Matrix <strong>SIMETRIS</strong> terhadap diagonal utama karena setiap edge berlaku 2 arah!',
          directed: false, weighted: false,
          verts: [
            { id: 'A', x: 118, y: 34 }, { id: 'B', x: 64, y: 102 }, { id: 'E', x: 158, y: 102 },
            { id: 'C', x: 64, y: 176 }, { id: 'D', x: 158, y: 176 }, { id: 'F', x: 230, y: 146 }
          ],
          edges: [
            { id: 'e1', u: 'A', v: 'B' }, { id: 'e2', u: 'B', v: 'C' }, { id: 'e3', u: 'B', v: 'E' },
            { id: 'e4', u: 'C', v: 'D' }, { id: 'e5', u: 'C', v: 'E' }, { id: 'e6', u: 'D', v: 'E' }, { id: 'e7', u: 'E', v: 'F' }
          ]
        },
        dir: {
          title: 'Directed Graph (A–F) — Slide 08_2 hal. 5',
          note: 'Di Directed Graph, <code>a[i][j] = 1</code> HANYA jika ada panah dari <strong>baris i → kolom j</strong>. Matriks tidak lagi simetris!',
          directed: true, weighted: false,
          verts: [
            { id: 'A', x: 118, y: 34 }, { id: 'B', x: 64, y: 102 }, { id: 'E', x: 158, y: 102 },
            { id: 'C', x: 64, y: 176 }, { id: 'D', x: 158, y: 176 }, { id: 'F', x: 230, y: 146 }
          ],
          edges: [
            { id: 'e1', u: 'A', v: 'B' }, { id: 'e2', u: 'B', v: 'C' }, { id: 'e3', u: 'B', v: 'E' },
            { id: 'e4', u: 'C', v: 'D' }, { id: 'e5', u: 'C', v: 'E' }, { id: 'e6', u: 'E', v: 'D' }, { id: 'e7', u: 'E', v: 'F' }
          ]
        },
        weighted: {
          title: 'Weighted Graph + Self-Loop (1–6) — Slide 08_2 hal. 6',
          note: 'Sel berisi <strong>bobot edge</strong> (boleh <code>0</code> seperti 2–5, atau self-loop <code>1–1 = 3</code>!), dan <code>~</code> jika tidak bertetangga!',
          directed: false, weighted: true,
          verts: [
            { id: '1', x: 90, y: 186 }, { id: '2', x: 56, y: 122 }, { id: '3', x: 82, y: 54 },
            { id: '4', x: 162, y: 66 }, { id: '5', x: 144, y: 132 }, { id: '6', x: 232, y: 34 }
          ],
          edges: [
            { id: 'e1', u: '1', v: '1', w: 3 }, { id: 'e2', u: '1', v: '2', w: 2 }, { id: 'e3', u: '1', v: '5', w: 4 },
            { id: 'e4', u: '2', v: '3', w: 7 }, { id: 'e5', u: '2', v: '5', w: 0 }, { id: 'e6', u: '3', v: '4', w: 2 },
            { id: 'e7', u: '4', v: '5', w: 6 }, { id: 'e8', u: '4', v: '6', w: 2 }
          ]
        },
        incdir: {
          title: 'Digraph Incidence Matrix (v1–v4) — Slide 08_2 hal. 8',
          note: 'Fokus ke <strong>Incidence Matrix</strong>: nilai <code>+1</code> jika panah <strong>MASUK</strong> ke simpul, <code>−1</code> jika panah <strong>KELUAR</strong> dari simpul!',
          directed: true, weighted: false,
          verts: [
            { id: 'v1', x: 130, y: 36 }, { id: 'v2', x: 54, y: 128 },
            { id: 'v3', x: 214, y: 98 }, { id: 'v4', x: 158, y: 188 }
          ],
          edges: [
            { id: 'e1', u: 'v2', v: 'v1' }, { id: 'e2', u: 'v1', v: 'v3' },
            { id: 'e3', u: 'v1', v: 'v4' }, { id: 'e4', u: 'v4', v: 'v3' }
          ]
        },
        ex11: {
          title: '📝 Pembahasan Exercise Slide 11 (Graf Berbobot a, b, c, d)',
          note: 'Complete Weighted Undirected Graph K<sub>4</sub>: semua pasangan terhubung (6 edge: <code>ab=12, bc=8, cd=15, da=10, ac=5, bd=9</code>)!',
          directed: false, weighted: true,
          verts: [
            { id: 'a', x: 64, y: 48 }, { id: 'b', x: 216, y: 48 },
            { id: 'c', x: 216, y: 168 }, { id: 'd', x: 64, y: 168 }
          ],
          edges: [
            { id: 'ab', u: 'a', v: 'b', w: 12 }, { id: 'bc', u: 'b', v: 'c', w: 8 },
            { id: 'cd', u: 'c', v: 'd', w: 15 }, { id: 'da', u: 'd', v: 'a', w: 10 },
            { id: 'ac', u: 'a', v: 'c', w: 5 }, { id: 'bd', u: 'b', v: 'd', w: 9 }
          ]
        }
      };

      const labEl = root.querySelector('#graphReprLab');
      const reprBtns = root.querySelectorAll('[data-grepr]');

      function renderReprLab(key) {
        const p = reprPresets[key];
        if (!p || !labEl) return;

        const vIds = p.verts.map((v) => v.id);
        const vMap = Object.fromEntries(p.verts.map((v) => [v.id, v]));

        // Build SVG
        const edgeSvg = p.edges.map((e) => {
          const a = vMap[e.u];
          const b = vMap[e.v];
          if (e.u === e.v) {
            return `
              <path d="M ${a.x + 14} ${a.y - 8} C ${a.x + 56} ${a.y - 26}, ${a.x + 56} ${a.y + 26}, ${a.x + 14} ${a.y + 8}" fill="none" stroke="#0d9488" stroke-width="2.4"/>
              ${p.weighted ? `<text x="${a.x + 52}" y="${a.y + 4}" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700" fill="#be123c">${e.w}</text>` : ''}
            `;
          }
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          const ux = dx / dist;
          const uy = dy / dist;
          const x1 = a.x + ux * 18;
          const y1 = a.y + uy * 18;
          const x2 = b.x - ux * (p.directed ? 21 : 18);
          const y2 = b.y - uy * (p.directed ? 21 : 18);
          const mx = (a.x + b.x) / 2 + (e.id === 'ac' ? -24 : e.id === 'bd' ? 24 : -uy * 11);
          const my = (a.y + b.y) / 2 + (e.id === 'ac' ? -16 : e.id === 'bd' ? -16 : ux * 11);
          const lbl = p.weighted ? String(e.w) : (key === 'incdir' ? e.id : '');
          return `
            <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#475569" stroke-width="2.4" ${p.directed ? 'marker-end="url(#rlArr)"' : ''}/>
            ${lbl ? `<rect x="${(mx - 12).toFixed(1)}" y="${(my - 9).toFixed(1)}" width="24" height="16" rx="6" fill="#ffffff" opacity="0.9"/><text x="${mx.toFixed(1)}" y="${(my + 3).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10.5" font-weight="700" fill="#0f766e">${lbl}</text>` : ''}
          `;
        }).join('');

        const nodeSvg = p.verts.map((v) => `
          <g transform="translate(${v.x},${v.y})">
            <circle r="17" fill="#f0fdfa" stroke="#0d9488" stroke-width="2.4"/>
            <text y="1" text-anchor="middle" dominant-baseline="central" font-family="Fredoka,sans-serif" font-size="13.5" font-weight="700" fill="#115e59">${v.id}</text>
          </g>
        `).join('');

        // Build Adjacency Matrix
        const adjRows = vIds.map((r) => {
          const cells = vIds.map((c) => {
            const match = p.edges.find((e) => (e.u === r && e.v === c) || (!p.directed && e.u === c && e.v === r));
            if (match) {
              const val = p.weighted ? String(match.w) : '1';
              return `<td class="cell-hi"><strong>${val}</strong></td>`;
            }
            return `<td class="cell-zero">${p.weighted ? '~' : '0'}</td>`;
          }).join('');
          return `<tr><th scope="row">${r}</th>${cells}</tr>`;
        }).join('');

        // Build Incidence Matrix
        const incHead = p.edges.map((e) => `<th scope="col">${e.id}</th>`).join('');
        const incRows = vIds.map((r) => {
          const cells = p.edges.map((e) => {
            let val = '0';
            let cls = 'cell-zero';
            if (p.directed) {
              if (e.v === r) { val = '+1'; cls = 'cell-hi'; }
              else if (e.u === r) { val = '−1'; cls = 'cell-neg'; }
            } else {
              if (e.u === r || e.v === r) { val = '1'; cls = 'cell-hi'; }
            }
            return `<td class="${cls}">${val}</td>`;
          }).join('');
          return `<tr><th scope="row">${r}</th>${cells}</tr>`;
        }).join('');

        // Build Adjacency List
        const adjListHtml = vIds.map((r) => {
          const nbrs = [];
          p.edges.forEach((e) => {
            if (e.u === r) nbrs.push(p.weighted ? `${e.v}(${e.w})` : e.v);
            else if (!p.directed && e.v === r) nbrs.push(p.weighted ? `${e.u}(${e.w})` : e.u);
          });
          const chain = nbrs.length
            ? nbrs.map((n) => `<span class="al-arrow">→</span><span class="al-node">${n}</span>`).join('') + '<span class="al-arrow">→</span><span class="al-null">∅</span>'
            : '<span class="al-arrow">→</span><span class="al-null">∅</span>';
          return `<div class="al-row"><span class="al-head">${r}</span>${chain}</div>`;
        }).join('');

        labEl.innerHTML = `
          <div class="repr-top">
            <div class="repr-graph-box">
              <div class="nb-head">${p.title}</div>
              <svg viewBox="0 0 280 220" class="guide-svg" role="img" aria-label="${p.title}">
                <defs><marker id="rlArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 1 L10 5 L0 9z" fill="#0d9488"/></marker></defs>
                ${edgeSvg}${nodeSvg}
              </svg>
              <p class="nb-note">${p.note}</p>
            </div>
            <div class="repr-list-box">
              <div class="nb-head">3. Adjacency List</div>
              <div class="al-container">${adjListHtml}</div>
            </div>
          </div>
          <div class="repr-matrices">
            <div class="table-scroll">
              <table class="data-table compact-table">
                <caption>1. Adjacency Matrix (${vIds.length} × ${vIds.length})</caption>
                <thead><tr><th scope="col">V</th>${vIds.map((v) => `<th scope="col">${v}</th>`).join('')}</tr></thead>
                <tbody>${adjRows}</tbody>
              </table>
            </div>
            <div class="table-scroll">
              <table class="data-table compact-table">
                <caption>2. Incidence Matrix (${vIds.length} × ${p.edges.length})</caption>
                <thead><tr><th scope="col">V \\ E</th>${incHead}</tr></thead>
                <tbody>${incRows}</tbody>
              </table>
            </div>
          </div>
        `;
      }

      reprBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          reprBtns.forEach((b) => b.classList.toggle('active', b === btn));
          renderReprLab(btn.dataset.grepr);
        });
      });
      renderReprLab('undir');
    }
  };

  Guides.graph = GRAPH_GUIDE;
})(window.STDGuides);
