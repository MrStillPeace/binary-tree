/* ==========================================================================
   guideMll.js — Materi Visual Lengkap, Diagram SVG Interaktif & Pembahasan
   Bab 1: Multi-Linked List (MLL) — Slide 06 CDK2AAB4 Struktur Data
   ========================================================================== */

window.STDGuides = window.STDGuides || {};

(function (Guides) {
  'use strict';

  const MLL_GUIDE = {
    id: 'mll',
    title: 'Multi-Linked List (MLL)',
    shortTitle: 'MLL',
    accent: 'violet',
    slideRef: 'Slide 06 — CDK2AAB4 Struktur Data',
    heroBadge: 'BAB 1 • MULTI-LINKED LIST',
    heroTitle: 'Satu Node, Banyak Jalur & Relasi Data!',
    heroDesc:
      'Kalau Linked List biasa cuma seperti gerbong kereta yang nyambung satu baris, Multi-Linked List (MLL) itu seperti jaringan stasiun modern: satu gerbong bisa punya banyak rel sekaligus — bisa diurutkan pakai beberapa kriteria, menyimpan matriks jarang, sampai menghubungkan relasi Mahasiswa–Kelas (1-to-N) dan Mahasiswa–Matkul (M-to-N).',
    quickHighlights: [
      { icon: '🔀', label: 'Multi-Pointer', desc: '1 node punya ≥ 2 pointer ke node lain' },
      { icon: '🏫', label: 'Relasi 1-to-N', desc: 'Student–Class pakai pointer nextClass' },
      { icon: '📚', label: 'Relasi M-to-N', desc: 'Student–Course pakai child List_Course' },
      { icon: '🛡️', label: 'Anti Bug UAS', desc: 'Putus relasi & kosongkan child sebelum delete!' }
    ],
    toc: [
      { id: 'mll-konsep', label: '1. Konsep Dasar & DLL' },
      { id: 'mll-multiorder', label: '2. Contoh 1: Multiple Orders' },
      { id: 'mll-sparse', label: '3. Contoh 2: Sparse Matrix' },
      { id: 'mll-listoflist', label: '4. Contoh 3: List of List' },
      { id: 'mll-1ton', label: '5. Relasi 1-to-N (Student–Class)' },
      { id: 'mll-mton', label: '6. Relasi M-to-N (Student–Course)' },
      { id: 'mll-revisit', label: '7. Revisit: Kapan Tanpa L2?' },
      { id: 'mll-quiz', label: '8. Kuis Kilat UAS MLL' }
    ],

    renderHtml() {
      return `
        <!-- ==================== 1. KONSEP DASAR ==================== -->
        <article id="mll-konsep" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">01</span> Konsep Inti (Slide 2–3)</div>
          <h2>Apa Sih Multi-Linked List (MLL) Itu?</h2>
          <p class="lead-p">
            Bayangkan kamu punya sekumpulan kartu data mahasiswa di meja. Di <strong>Single Linked List (SLL)</strong>, setiap kartu cuma punya <strong>1 tali (<code>next</code>)</strong> ke kartu berikutnya.
            Nah, di <strong>Multi-Linked List (MLL)</strong>, setiap node boleh punya <strong>banyak pointer sekaligus</strong> (tidak harus saling berkebalikan), sehingga membentuk <strong>dua atau lebih urutan logis</strong>!
          </p>

          <div class="analogy-box tone-violet">
            <div class="analogy-icon" aria-hidden="true">💡</div>
            <div>
              <strong>Analogi Biar Langsung Nempel:</strong>
              Pikirkan playlist lagu di HP kamu. Lagunya sama, tapi kamu bisa jalan mengikuti jalur <em>Urutan Abjad Judul</em> ATAU jalur <em>Urutan Tahun Rilis</em> — tanpa perlu menggandakan file MP3-nya! Cukup pasang 2 panah penunjuk di setiap lagu.
            </div>
          </div>

          <figure class="visual-figure">
            <svg viewBox="0 0 760 215" class="guide-svg" role="img" aria-label="Perbandingan Single Linked List, Doubly Linked List, dan Multi-Linked List">
              <defs>
                <marker id="mllArrIndigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
                </marker>
                <marker id="mllArrRose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48"/>
                </marker>
                <marker id="mllArrTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488"/>
                </marker>
              </defs>

              <!-- Box 1: SLL -->
              <rect x="12" y="14" width="215" height="186" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
              <text x="119" y="38" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="700" fill="#334155">Single Linked List</text>
              <text x="119" y="55" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">1 pointer (next saja)</text>
              <rect x="30" y="88" width="58" height="36" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
              <text x="59" y="110" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#3730a3">A</text>
              <line x1="88" y1="106" x2="132" y2="106" stroke="#4f46e5" stroke-width="2.6" marker-end="url(#mllArrIndigo)"/>
              <rect x="136" y="88" width="58" height="36" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
              <text x="165" y="110" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#3730a3">B</text>
              <text x="119" y="168" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11.5" font-weight="800" fill="#475569">1 arah • 1 urutan logis</text>

              <!-- Box 2: DLL -->
              <rect x="242" y="14" width="236" height="186" rx="16" fill="#fffbeb" stroke="#fcd34d" stroke-width="2"/>
              <text x="360" y="38" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="700" fill="#92400e">Doubly Linked List (DLL)</text>
              <text x="360" y="55" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11.5" font-weight="700" fill="#b45309">Kasus KHUSUS dari MLL!</text>
              <rect x="266" y="88" width="60" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
              <text x="296" y="110" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#92400e">A</text>
              <line x1="326" y1="99" x2="386" y2="99" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#mllArrIndigo)"/>
              <line x1="390" y1="114" x2="330" y2="114" stroke="#e11d48" stroke-width="2.5" marker-end="url(#mllArrRose)"/>
              <rect x="392" y="88" width="60" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
              <text x="422" y="110" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#92400e">B</text>
              <text x="360" y="156" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11" font-weight="800" fill="#92400e">1. Tepat 2 pointer (prev &amp; next)</text>
              <text x="360" y="173" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11" font-weight="800" fill="#92400e">2. Saling berkebalikan persis (inverse)</text>

              <!-- Box 3: MLL -->
              <rect x="493" y="14" width="255" height="186" rx="16" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="2.4"/>
              <text x="620" y="38" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14.5" font-weight="700" fill="#5b21b6">Multi-Linked List (MLL)</text>
              <text x="620" y="55" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11.5" font-weight="700" fill="#6d28d9">Bebas banyak pointer &amp; arah!</text>
              <rect x="520" y="76" width="56" height="34" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
              <text x="548" y="97" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#5b21b6">A</text>
              <rect x="634" y="76" width="56" height="34" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
              <text x="662" y="97" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#5b21b6">B</text>
              <rect x="520" y="138" width="56" height="32" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
              <text x="548" y="158" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="700" fill="#115e59">Child 1</text>
              <rect x="634" y="138" width="56" height="32" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
              <text x="662" y="158" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13.5" font-weight="700" fill="#9f1239">Child 2</text>
              <line x1="576" y1="93" x2="630" y2="93" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#mllArrIndigo)"/>
              <line x1="548" y1="110" x2="548" y2="134" stroke="#0d9488" stroke-width="2.5" marker-end="url(#mllArrTeal)"/>
              <line x1="662" y1="110" x2="662" y2="134" stroke="#e11d48" stroke-width="2.5" marker-end="url(#mllArrRose)"/>
              <line x1="576" y1="154" x2="630" y2="154" stroke="#0d9488" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#mllArrTeal)"/>
            </svg>
            <figcaption>DLL hanyalah kasus khusus dari MLL! Di MLL umum, pointer boleh lebih dari 2 dan tidak wajib punya panah balik.</figcaption>
          </figure>

          <div class="pill-grid-3">
            <div class="mini-pill-card">
              <span class="mp-num">Use Case 1</span>
              <strong>Multiple Orders</strong>
              <p>Satu kumpulan data bisa ditelusuri lewat 2+ urutan sekaligus (misal: Nama &amp; Umur).</p>
            </div>
            <div class="mini-pill-card">
              <span class="mp-num">Use Case 2</span>
              <strong>Sparse Matrix</strong>
              <p>Hemat memori untuk matriks yang isinya hampir semua angka <code>0</code>.</p>
            </div>
            <div class="mini-pill-card">
              <span class="mp-num">Use Case 3</span>
              <strong>List of List</strong>
              <p>List bertingkat untuk memodelkan relasi <strong>1-to-N</strong> dan <strong>M-to-N</strong> (inti soal UAS!).</p>
            </div>
          </div>
        </article>

        <!-- ==================== 2. EXAMPLE 1: MULTIPLE ORDERS ==================== -->
        <article id="mll-multiorder" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">02</span> Contoh 1 — Multiple Orders (Slide 4–5)</div>
          <h2>Satu Set Data, Dua Jalur Urutan Berbeda!</h2>
          <p>
            Misal bank menyimpan data 4 nasabah: <code>(FRED, 19)</code>, <code>(MARY, 16)</code>, <code>(JACK, 21)</code>, <code>(JILL, 18)</code>.
            Kita ingin bisa mencetak data urut <strong>Abjad Nama (A→Z)</strong> sekaligus urut <strong>Umur (Muda→Tua)</strong> tanpa membuat 2 list terpisah.
            Caranya: beri <strong>2 pointer di Header</strong> (<code>by name</code> &amp; <code>by age</code>) dan <strong>2 pointer di tiap Node</strong> (<code>NEXT-name</code> &amp; <code>NEXT-age</code>)!
          </p>

          <div class="interactive-toolbar" role="group" aria-label="Filter jalur Multiple Orders">
            <span class="it-label">Klik untuk menyorot jalur:</span>
            <button type="button" class="chip-btn active" data-mll-mo="all">🔀 Tampilkan Semua</button>
            <button type="button" class="chip-btn" data-mll-mo="name">🔤 Jalur Nama (fred → jack → jill → mary)</button>
            <button type="button" class="chip-btn" data-mll-mo="age">🎂 Jalur Umur (16 → 18 → 19 → 21)</button>
          </div>

          <figure class="visual-figure">
            <svg id="svgMllMultiOrder" viewBox="0 0 760 320" class="guide-svg" role="img" aria-label="Diagram Multi-Linked List Multiple Orders berdasarkan Nama dan Umur">
              <defs>
                <marker id="moArrName" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
                </marker>
                <marker id="moArrAge" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
                </marker>
              </defs>

              <!-- Header Box -->
              <g>
                <rect x="26" y="102" width="118" height="104" rx="14" fill="#ffffff" stroke="#334155" stroke-width="2.5"/>
                <line x1="26" y1="154" x2="144" y2="154" stroke="#cbd5e1" stroke-width="2"/>
                <text x="85" y="92" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="13" font-weight="700" fill="#1e293b">LIST HEADER</text>
                <text x="72" y="133" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#4338ca">by name</text>
                <circle cx="122" cy="129" r="6" fill="#4f46e5"/>
                <text x="72" y="184" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#c2410c">by age</text>
                <circle cx="122" cy="180" r="6" fill="#ea580c"/>
              </g>

              <!-- Node FRED (19) -->
              <g transform="translate(230, 26)">
                <rect width="128" height="118" rx="14" fill="#ffffff" stroke="#334155" stroke-width="2.4"/>
                <rect width="128" height="30" rx="12" fill="#eef2ff"/>
                <line x1="0" y1="30" x2="128" y2="30" stroke="#cbd5e1" stroke-width="1.8"/>
                <line x1="0" y1="60" x2="128" y2="60" stroke="#cbd5e1" stroke-width="1.8"/>
                <line x1="0" y1="90" x2="128" y2="90" stroke="#cbd5e1" stroke-width="1.8"/>
                <text x="64" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#312e81">"fred"</text>
                <text x="42" y="49" text-anchor="middle" font-family="Nunito, sans-serif" font-size="10.5" font-weight="800" fill="#4f46e5">nextName</text>
                <circle cx="96" cy="45" r="5.5" fill="#4f46e5"/>
                <text x="64" y="80" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" font-weight="700" fill="#9a3412">19</text>
                <text x="42" y="108" text-anchor="middle" font-family="Nunito, sans-serif" font-size="10.5" font-weight="800" fill="#ea580c">nextAge</text>
                <circle cx="96" cy="104" r="5.5" fill="#ea580c"/>
              </g>

              <!-- Node JACK (21) -->
              <g transform="translate(460, 26)">
                <rect width="128" height="118" rx="14" fill="#ffffff" stroke="#334155" stroke-width="2.4"/>
                <rect width="128" height="30" rx="12" fill="#eef2ff"/>
                <line x1="0" y1="30" x2="128" y2="30" stroke="#cbd5e1" stroke-width="1.8"/>
                <line x1="0" y1="60" x2="128" y2="60" stroke="#cbd5e1" stroke-width="1.8"/>
                <line x1="0" y1="90" x2="128" y2="90" stroke="#cbd5e1" stroke-width="1.8"/>
                <text x="64" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#312e81">"jack"</text>
                <text x="42" y="49" text-anchor="middle" font-family="Nunito, sans-serif" font-size="10.5" font-weight="800" fill="#4f46e5">nextName</text>
                <circle cx="96" cy="45" r="5.5" fill="#4f46e5"/>
                <text x="64" y="80" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" font-weight="700" fill="#9a3412">21</text>
                <text x="64" y="108" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#dc2626">NULL (Tua)</text>
              </g>

              <!-- Node MARY (16) -->
              <g transform="translate(230, 184)">
                <rect width="128" height="118" rx="14" fill="#ffffff" stroke="#334155" stroke-width="2.4"/>
                <rect width="128" height="30" rx="12" fill="#eef2ff"/>
                <line x1="0" y1="30" x2="128" y2="30" stroke="#cbd5e1" stroke-width="1.8"/>
                <line x1="0" y1="60" x2="128" y2="60" stroke="#cbd5e1" stroke-width="1.8"/>
                <line x1="0" y1="90" x2="128" y2="90" stroke="#cbd5e1" stroke-width="1.8"/>
                <text x="64" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#312e81">"mary"</text>
                <text x="64" y="49" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#dc2626">NULL (Akhir)</text>
                <text x="64" y="80" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" font-weight="700" fill="#9a3412">16</text>
                <text x="42" y="108" text-anchor="middle" font-family="Nunito, sans-serif" font-size="10.5" font-weight="800" fill="#ea580c">nextAge</text>
                <circle cx="96" cy="104" r="5.5" fill="#ea580c"/>
              </g>

              <!-- Node JILL (18) -->
              <g transform="translate(460, 184)">
                <rect width="128" height="118" rx="14" fill="#ffffff" stroke="#334155" stroke-width="2.4"/>
                <rect width="128" height="30" rx="12" fill="#eef2ff"/>
                <line x1="0" y1="30" x2="128" y2="30" stroke="#cbd5e1" stroke-width="1.8"/>
                <line x1="0" y1="60" x2="128" y2="60" stroke="#cbd5e1" stroke-width="1.8"/>
                <line x1="0" y1="90" x2="128" y2="90" stroke="#cbd5e1" stroke-width="1.8"/>
                <text x="64" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#312e81">"jill"</text>
                <text x="42" y="49" text-anchor="middle" font-family="Nunito, sans-serif" font-size="10.5" font-weight="800" fill="#4f46e5">nextName</text>
                <circle cx="96" cy="45" r="5.5" fill="#4f46e5"/>
                <text x="64" y="80" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="16" font-weight="700" fill="#9a3412">18</text>
                <text x="42" y="108" text-anchor="middle" font-family="Nunito, sans-serif" font-size="10.5" font-weight="800" fill="#ea580c">nextAge</text>
                <circle cx="96" cy="104" r="5.5" fill="#ea580c"/>
              </g>

              <!-- JALUR NAMA (Solid Indigo) -->
              <g class="mo-path-name">
                <!-- Header by name -> fred -->
                <path d="M 128 129 C 175 129, 175 71, 226 71" fill="none" stroke="#4f46e5" stroke-width="3.2" marker-end="url(#moArrName)"/>
                <!-- fred -> jack -->
                <path d="M 332 71 L 456 71" fill="none" stroke="#4f46e5" stroke-width="3.2" marker-end="url(#moArrName)"/>
                <!-- jack -> jill -->
                <path d="M 562 71 C 646 71, 646 229, 592 229" fill="none" stroke="#4f46e5" stroke-width="3.2" marker-end="url(#moArrName)"/>
                <!-- jill -> mary -->
                <path d="M 550 229 C 430 229, 430 229, 362 229" fill="none" stroke="#4f46e5" stroke-width="3.2" marker-end="url(#moArrName)"/>
                <rect x="615" y="135" width="128" height="28" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
                <text x="679" y="153" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11.5" font-weight="800" fill="#3730a3">1→fred 2→jack 3→jill 4→mary</text>
              </g>

              <!-- JALUR UMUR (Dashed Orange) -->
              <g class="mo-path-age">
                <!-- Header by age -> mary(16) -->
                <path d="M 128 180 C 172 180, 172 288, 226 288" fill="none" stroke="#ea580c" stroke-width="3.2" stroke-dasharray="6 4" marker-end="url(#moArrAge)"/>
                <!-- mary(16) -> jill(18) -->
                <path d="M 332 288 L 456 288" fill="none" stroke="#ea580c" stroke-width="3.2" stroke-dasharray="6 4" marker-end="url(#moArrAge)"/>
                <!-- jill(18) -> fred(19) -->
                <path d="M 562 288 C 690 288, 690 162, 412 162 C 350 162, 294 162, 294 148" fill="none" stroke="#ea580c" stroke-width="3.2" stroke-dasharray="6 4" marker-end="url(#moArrAge)"/>
                <!-- fred(19) -> jack(21) -->
                <path d="M 332 130 L 456 130" fill="none" stroke="#ea580c" stroke-width="3.2" stroke-dasharray="6 4" marker-end="url(#moArrAge)"/>
                <rect x="615" y="252" width="128" height="28" rx="14" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
                <text x="679" y="270" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11.5" font-weight="800" fill="#c2410c">16 → 18 → 19 → 21</text>
              </g>
            </svg>
            <figcaption id="moCaption">Menampilkan kedua jalur sekaligus: <strong>Indigo Solid</strong> = urutan Abjad Nama, <strong>Oranye Putus-putus</strong> = urutan Umur.</figcaption>
          </figure>
        </article>

        <!-- ==================== 3. EXAMPLE 2: SPARSE MATRIX ==================== -->
        <article id="mll-sparse" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">03</span> Contoh 2 — Sparse Matrix (Slide 6–8)</div>
          <h2>Menyimpan Matriks Jarang Tanpa Boros Memori</h2>
          <p>
            <strong>Sparse Matrix</strong> adalah matriks matematika yang hampir semua isinya adalah angka <code>0</code> (misal matriks <em>N × N</em>, yang terisi cuma sekitar <em>N</em> elemen).
            Kalau pakai Array 2D biasa, kita membuang memori untuk menyimpan ribuan angka <code>0</code>!
            Dengan MLL, <strong>hanya elemen non-zero yang dibuatkan node</strong>. Setiap node punya 2 pointer: <code>next-in-row</code> (ke kanan) dan <code>next-in-column</code> (ke bawah).
          </p>

          <div class="sparse-lab">
            <div class="sparse-left">
              <div class="mini-label">Klik angka non-zero di Matriks 4×3:</div>
              <table class="data-table sparse-matrix-table">
                <caption>Matriks Jarang (Slide 6)</caption>
                <thead>
                  <tr>
                    <th scope="col">Y \ X</th>
                    <th scope="col">X = 1</th>
                    <th scope="col">X = 2</th>
                    <th scope="col">X = 3</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Y = 1</th>
                    <td class="cell-zero">0</td>
                    <td><button type="button" class="sparse-cell-btn active" data-sparse="1-2">88</button></td>
                    <td class="cell-zero">0</td>
                  </tr>
                  <tr>
                    <th scope="row">Y = 2</th>
                    <td class="cell-zero">0</td>
                    <td class="cell-zero">0</td>
                    <td class="cell-zero">0</td>
                  </tr>
                  <tr>
                    <th scope="row">Y = 3</th>
                    <td><button type="button" class="sparse-cell-btn" data-sparse="3-1">27</button></td>
                    <td class="cell-zero">0</td>
                    <td class="cell-zero">0</td>
                  </tr>
                  <tr>
                    <th scope="row">Y = 4</th>
                    <td><button type="button" class="sparse-cell-btn" data-sparse="4-1">19</button></td>
                    <td class="cell-zero">0</td>
                    <td><button type="button" class="sparse-cell-btn" data-sparse="4-3">66</button></td>
                  </tr>
                </tbody>
              </table>
              <div id="sparseExplain" class="sparse-explain">
                <strong>Node (1, 2) = 88:</strong> Ditunjuk header Baris 1 dan header Kolom 2. Baik <code>nextCol</code> maupun <code>nextRow</code> bernilai <code>NULL</code>.
              </div>
              <div class="tip-mini">
                🔗 <strong>Catatan Slide 8:</strong> Konsep header baris + linked list ini nantinya akan dipakai lagi di Bab Graph sebagai <strong>Adjacency List</strong>!
              </div>
            </div>

            <div class="sparse-right">
              <svg id="svgMllSparse" viewBox="0 0 430 330" class="guide-svg" role="img" aria-label="Representasi Multi-Linked List untuk Sparse Matrix 4 kali 3">
                <defs>
                  <marker id="spArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
                  </marker>
                </defs>
                <!-- Column Headers -->
                <g>
                  <rect x="96" y="12" width="44" height="30" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
                  <text x="118" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#0369a1">C1</text>
                  <rect x="210" y="12" width="44" height="30" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
                  <text x="232" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#0369a1">C2</text>
                  <rect x="332" y="12" width="44" height="30" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
                  <text x="354" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#0369a1">C3</text>
                </g>

                <!-- Row Headers -->
                <g>
                  <rect x="10" y="70" width="46" height="32" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                  <text x="33" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#92400e">R1</text>
                  <rect x="10" y="132" width="46" height="32" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
                  <text x="33" y="152" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#64748b">R2:∅</text>
                  <rect x="10" y="186" width="46" height="32" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                  <text x="33" y="206" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#92400e">R3</text>
                  <rect x="10" y="264" width="46" height="32" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
                  <text x="33" y="284" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#92400e">R4</text>
                </g>

                <!-- Arrows -->
                <line x1="232" y1="42" x2="232" y2="62" stroke="#334155" stroke-width="2.2" marker-end="url(#spArr)"/>
                <line x1="56" y1="86" x2="188" y2="86" stroke="#334155" stroke-width="2.2" marker-end="url(#spArr)"/>
                <line x1="118" y1="42" x2="118" y2="176" stroke="#334155" stroke-width="2.2" marker-end="url(#spArr)"/>
                <line x1="56" y1="202" x2="76" y2="202" stroke="#334155" stroke-width="2.2" marker-end="url(#spArr)"/>
                <line x1="118" y1="232" x2="118" y2="254" stroke="#334155" stroke-width="2.2" marker-end="url(#spArr)"/>
                <line x1="56" y1="280" x2="76" y2="280" stroke="#334155" stroke-width="2.2" marker-end="url(#spArr)"/>
                <line x1="162" y1="296" x2="310" y2="296" stroke="#334155" stroke-width="2.2" marker-end="url(#spArr)"/>
                <line x1="354" y1="42" x2="354" y2="254" stroke="#334155" stroke-width="2.2" marker-end="url(#spArr)"/>

                <!-- Node (1,2)=88 -->
                <g class="sp-node is-hl" data-sp-node="1-2" transform="translate(192, 66)">
                  <rect width="84" height="52" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="2.5"/>
                  <line x1="0" y1="26" x2="84" y2="26" stroke="#cbd5e1" stroke-width="1.5"/>
                  <line x1="42" y1="0" x2="42" y2="52" stroke="#cbd5e1" stroke-width="1.5"/>
                  <text x="21" y="17" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#475569">(1,2)</text>
                  <text x="63" y="18" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#5b21b6">88</text>
                  <text x="21" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#94a3b8">NULL</text>
                  <text x="63" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#94a3b8">NULL</text>
                </g>

                <!-- Node (3,1)=27 -->
                <g class="sp-node" data-sp-node="3-1" transform="translate(80, 180)">
                  <rect width="84" height="52" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="2.2"/>
                  <line x1="0" y1="26" x2="84" y2="26" stroke="#cbd5e1" stroke-width="1.5"/>
                  <line x1="42" y1="0" x2="42" y2="52" stroke="#cbd5e1" stroke-width="1.5"/>
                  <text x="21" y="17" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#475569">(3,1)</text>
                  <text x="63" y="18" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#0f172a">27</text>
                  <circle cx="38" cy="39" r="4.5" fill="#0284c7"/>
                  <text x="63" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#94a3b8">NULL</text>
                </g>

                <!-- Node (4,1)=19 -->
                <g class="sp-node" data-sp-node="4-1" transform="translate(80, 258)">
                  <rect width="84" height="52" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="2.2"/>
                  <line x1="0" y1="26" x2="84" y2="26" stroke="#cbd5e1" stroke-width="1.5"/>
                  <line x1="42" y1="0" x2="42" y2="52" stroke="#cbd5e1" stroke-width="1.5"/>
                  <text x="21" y="17" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#475569">(4,1)</text>
                  <text x="63" y="18" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#0f172a">19</text>
                  <text x="21" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#94a3b8">NULL</text>
                  <circle cx="63" cy="38" r="4.5" fill="#d97706"/>
                </g>

                <!-- Node (4,3)=66 -->
                <g class="sp-node" data-sp-node="4-3" transform="translate(314, 258)">
                  <rect width="84" height="52" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="2.2"/>
                  <line x1="0" y1="26" x2="84" y2="26" stroke="#cbd5e1" stroke-width="1.5"/>
                  <line x1="42" y1="0" x2="42" y2="52" stroke="#cbd5e1" stroke-width="1.5"/>
                  <text x="21" y="17" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700" fill="#475569">(4,3)</text>
                  <text x="63" y="18" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#0f172a">66</text>
                  <text x="21" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#94a3b8">NULL</text>
                  <text x="63" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#94a3b8">NULL</text>
                </g>

                <text x="215" y="324" text-anchor="middle" font-family="Nunito, sans-serif" font-size="10.5" font-weight="700" fill="#64748b">Format kotak: Atas = [(row,col) | value] • Bawah = [nextCol | nextRow]</text>
              </svg>
            </div>
          </div>
        </article>

        <!-- ==================== 4. EXAMPLE 3: LIST OF LIST ==================== -->
        <article id="mll-listoflist" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">04</span> Contoh 3 — List of List (Slide 9–10)</div>
          <h2>List di Dalam List (Multi-Level Linked List)</h2>
          <p>
            Di pola <strong>List of List</strong>, setiap node bisa punya "anak" yang juga berbentuk Linked List!
            Struktur kotaknya terdiri dari <strong>3 bagian</strong>: <code>[ DATA | CHILD | NEXT ]</code>.
          </p>

          <figure class="visual-figure">
            <svg viewBox="0 0 740 270" class="guide-svg" role="img" aria-label="Diagram List of List tiga tingkat dari Slide 9">
              <defs>
                <marker id="lolNext" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
                </marker>
                <marker id="lolChild" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#db2777"/>
                </marker>
              </defs>

              <!-- Legend -->
              <rect x="468" y="14" width="256" height="74" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>
              <text x="482" y="35" font-family="Nunito, sans-serif" font-size="12" font-weight="800" fill="#1e293b">3 Slot di Setiap Node:</text>
              <text x="482" y="54" font-family="Nunito, sans-serif" font-size="11.5" font-weight="700" fill="#334155">1. Kiri = DATA (isi nilai)</text>
              <text x="482" y="70" font-family="Nunito, sans-serif" font-size="11.5" font-weight="700" fill="#be185d">2. Tengah = CHILD (turun ke bawah)</text>
              <text x="482" y="84" font-family="Nunito, sans-serif" font-size="11.5" font-weight="700" fill="#4338ca">3. Kanan = NEXT (geser ke kanan)</text>

              <!-- HEAD -->
              <rect x="64" y="8" width="60" height="24" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
              <text x="94" y="24" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#3730a3">HEAD</text>
              <line x1="94" y1="32" x2="94" y2="52" stroke="#4f46e5" stroke-width="2.4" marker-end="url(#lolNext)"/>

              <!-- Level 1: 1 -> 2 -> 3 -> NULL -->
              <text x="16" y="79" font-family="Nunito, sans-serif" font-size="11" font-weight="800" fill="#64748b">Lv 1</text>
              <g transform="translate(60, 56)">
                <rect width="74" height="36" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
                <line x1="28" y1="0" x2="28" y2="36" stroke="#a5b4fc" stroke-width="1.6"/>
                <line x1="51" y1="0" x2="51" y2="36" stroke="#a5b4fc" stroke-width="1.6"/>
                <text x="14" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#312e81">1</text>
                <circle cx="39.5" cy="18" r="4" fill="#db2777"/>
                <circle cx="62.5" cy="18" r="4" fill="#4f46e5"/>
              </g>
              <line x1="134" y1="74" x2="176" y2="74" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#lolNext)"/>

              <g transform="translate(180, 56)">
                <rect width="74" height="36" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
                <line x1="28" y1="0" x2="28" y2="36" stroke="#a5b4fc" stroke-width="1.6"/>
                <line x1="51" y1="0" x2="51" y2="36" stroke="#a5b4fc" stroke-width="1.6"/>
                <text x="14" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#312e81">2</text>
                <text x="39.5" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#94a3b8">/</text>
                <circle cx="62.5" cy="18" r="4" fill="#4f46e5"/>
              </g>
              <line x1="254" y1="74" x2="296" y2="74" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#lolNext)"/>

              <g transform="translate(300, 56)">
                <rect width="74" height="36" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
                <line x1="28" y1="0" x2="28" y2="36" stroke="#a5b4fc" stroke-width="1.6"/>
                <line x1="51" y1="0" x2="51" y2="36" stroke="#a5b4fc" stroke-width="1.6"/>
                <text x="14" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#312e81">3</text>
                <circle cx="39.5" cy="18" r="4" fill="#db2777"/>
                <text x="62.5" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#dc2626">/</text>
              </g>
              <text x="386" y="78" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#dc2626">NULL</text>

              <!-- Child arrows Lv1 -> Lv2 -->
              <line x1="99.5" y1="92" x2="99.5" y2="128" stroke="#db2777" stroke-width="2.5" marker-end="url(#lolChild)"/>
              <line x1="339.5" y1="92" x2="339.5" y2="128" stroke="#db2777" stroke-width="2.5" marker-end="url(#lolChild)"/>

              <!-- Level 2: 5 -> 6 -> NULL, and 4 -> NULL -->
              <text x="16" y="155" font-family="Nunito, sans-serif" font-size="11" font-weight="800" fill="#be185d">Lv 2</text>
              <g transform="translate(60, 132)">
                <rect width="74" height="36" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="2.2"/>
                <line x1="28" y1="0" x2="28" y2="36" stroke="#fbcfe8" stroke-width="1.6"/>
                <line x1="51" y1="0" x2="51" y2="36" stroke="#fbcfe8" stroke-width="1.6"/>
                <text x="14" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#9d174d">5</text>
                <text x="39.5" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#94a3b8">/</text>
                <circle cx="62.5" cy="18" r="4" fill="#4f46e5"/>
              </g>
              <line x1="134" y1="150" x2="176" y2="150" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#lolNext)"/>

              <g transform="translate(180, 132)">
                <rect width="74" height="36" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="2.2"/>
                <line x1="28" y1="0" x2="28" y2="36" stroke="#fbcfe8" stroke-width="1.6"/>
                <line x1="51" y1="0" x2="51" y2="36" stroke="#fbcfe8" stroke-width="1.6"/>
                <text x="14" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#9d174d">6</text>
                <circle cx="39.5" cy="18" r="4" fill="#db2777"/>
                <text x="62.5" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#dc2626">/</text>
              </g>

              <g transform="translate(300, 132)">
                <rect width="74" height="36" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="2.2"/>
                <line x1="28" y1="0" x2="28" y2="36" stroke="#fbcfe8" stroke-width="1.6"/>
                <line x1="51" y1="0" x2="51" y2="36" stroke="#fbcfe8" stroke-width="1.6"/>
                <text x="14" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#9d174d">4</text>
                <text x="39.5" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#94a3b8">/</text>
                <text x="62.5" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#dc2626">/</text>
              </g>
              <text x="386" y="154" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#dc2626">NULL</text>

              <!-- Child arrow 6 -> 7 -->
              <line x1="219.5" y1="168" x2="219.5" y2="204" stroke="#db2777" stroke-width="2.5" marker-end="url(#lolChild)"/>

              <!-- Level 3: 7 -> 8 -> 9 -> NULL -->
              <text x="16" y="231" font-family="Nunito, sans-serif" font-size="11" font-weight="800" fill="#0d9488">Lv 3</text>
              <g transform="translate(180, 208)">
                <rect width="74" height="36" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="2.2"/>
                <line x1="28" y1="0" x2="28" y2="36" stroke="#99f6e4" stroke-width="1.6"/>
                <line x1="51" y1="0" x2="51" y2="36" stroke="#99f6e4" stroke-width="1.6"/>
                <text x="14" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#115e59">7</text>
                <text x="39.5" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#94a3b8">/</text>
                <circle cx="62.5" cy="18" r="4" fill="#4f46e5"/>
              </g>
              <line x1="254" y1="226" x2="296" y2="226" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#lolNext)"/>

              <g transform="translate(300, 208)">
                <rect width="74" height="36" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="2.2"/>
                <line x1="28" y1="0" x2="28" y2="36" stroke="#99f6e4" stroke-width="1.6"/>
                <line x1="51" y1="0" x2="51" y2="36" stroke="#99f6e4" stroke-width="1.6"/>
                <text x="14" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#115e59">8</text>
                <text x="39.5" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#94a3b8">/</text>
                <circle cx="62.5" cy="18" r="4" fill="#4f46e5"/>
              </g>
              <line x1="374" y1="226" x2="416" y2="226" stroke="#4f46e5" stroke-width="2.5" marker-end="url(#lolNext)"/>

              <g transform="translate(420, 208)">
                <rect width="74" height="36" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="2.2"/>
                <line x1="28" y1="0" x2="28" y2="36" stroke="#99f6e4" stroke-width="1.6"/>
                <line x1="51" y1="0" x2="51" y2="36" stroke="#99f6e4" stroke-width="1.6"/>
                <text x="14" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#115e59">9</text>
                <text x="39.5" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#94a3b8">/</text>
                <text x="62.5" y="22" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#dc2626">/</text>
              </g>
              <text x="506" y="230" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#dc2626">NULL</text>
            </svg>
            <figcaption>Rekonstruksi Slide 9: Node <code>1</code> punya child <code>5→6</code>, lalu <code>6</code> punya child <code>7→8→9</code>, sedangkan <code>3</code> punya child <code>4</code>.</figcaption>
          </figure>
        </article>

        <!-- ==================== 5. RELASI 1-to-N (STUDENT - CLASS) ==================== -->
        <article id="mll-1ton" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">05</span> Relasi 1-to-N — Student &amp; Class (Slide 11–18)</div>
          <h2>Relasi 1-to-N: Satu Kelas Banyak Mahasiswa</h2>
          <p>
            Setiap mahasiswa hanya punya <strong>1 kelas default</strong> (misal IF-47-01), tapi 1 kelas berisi <strong>banyak mahasiswa</strong>. Ini adalah relasi <strong>1-to-N</strong>!
            Solusi paling simpel dari Slide 14–15: cukup tambahkan <strong>1 pointer <code>nextClass : Adr_Class</code></strong> di dalam struct <code>Elm_Student</code>!
          </p>

          <div class="code-compare-grid">
            <div class="mini-code-card">
              <div class="mcc-head">ADT Elm_Student (Tambah nextClass!)</div>
              <pre><code>struct Elm_Student {
  Infotype_Student info; // id, name
  Adr_Student next;      // ke mahasiswa berikutnya
  Adr_Class nextClass;   // 🔗 tunjuk ke kelasnya!
};</code></pre>
            </div>
            <div class="mini-code-card">
              <div class="mcc-head">ADT Elm_Class (Tetap SLL Biasa)</div>
              <pre><code>struct Elm_Class {
  Infotype_Class info;   // class_name, supervisor
  Adr_Class next;        // ke kelas berikutnya
};
// L1 : List_Student, L2 : List_Class</code></pre>
            </div>
          </div>

          <div class="interactive-toolbar" role="group" aria-label="Simulasi mini del_class 1-to-N">
            <span class="it-label">Lihat proses <code>del_class(L1, L2, "Z")</code>:</span>
            <button type="button" class="chip-btn active" data-mll-step="normal">1. Kondisi Awal</button>
            <button type="button" class="chip-btn" data-mll-step="unlink">2. Putus Panah ke Z (Anti Dangling!)</button>
            <button type="button" class="chip-btn" data-mll-step="deleted">3. Hapus Z dari L2</button>
          </div>

          <figure class="visual-figure">
            <svg id="svgMll1toN" viewBox="0 0 740 250" class="guide-svg" role="img" aria-label="Diagram Relasi 1-to-N Student ke Class">
              <defs>
                <marker id="arrStu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
                </marker>
                <marker id="arrCls" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
                </marker>
                <marker id="arrClsCut" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e"/>
                </marker>
              </defs>

              <!-- L1 Header -->
              <rect x="20" y="18" width="44" height="28" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
              <text x="42" y="36" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#9a3412">L1</text>
              <path d="M 42 46 L 42 74 L 78 74" fill="none" stroke="#ea580c" stroke-width="2.4" marker-end="url(#arrStu)"/>

              <!-- Students A, B, C, D -->
              <g transform="translate(84, 56)">
                <rect width="106" height="36" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
                <rect x="52" y="0" width="27" height="36" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
                <line x1="79" y1="0" x2="79" y2="36" stroke="#fdba74" stroke-width="1.6"/>
                <text x="26" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#9a3412">A</text>
                <circle cx="65.5" cy="18" r="4.5" fill="#0284c7"/>
                <circle cx="92.5" cy="18" r="4" fill="#ea580c"/>
              </g>
              <line x1="190" y1="74" x2="232" y2="74" stroke="#ea580c" stroke-width="2.4" marker-end="url(#arrStu)"/>

              <g transform="translate(238, 56)">
                <rect width="106" height="36" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
                <rect x="52" y="0" width="27" height="36" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
                <line x1="79" y1="0" x2="79" y2="36" stroke="#fdba74" stroke-width="1.6"/>
                <text x="26" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#9a3412">B</text>
                <circle class="m1n-b-dot" cx="65.5" cy="18" r="4.5" fill="#0284c7"/>
                <text class="m1n-b-nil" x="65.5" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#e11d48" opacity="0">/</text>
                <circle cx="92.5" cy="18" r="4" fill="#ea580c"/>
              </g>
              <line x1="344" y1="74" x2="386" y2="74" stroke="#ea580c" stroke-width="2.4" marker-end="url(#arrStu)"/>

              <g transform="translate(392, 56)">
                <rect width="106" height="36" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
                <rect x="52" y="0" width="27" height="36" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
                <line x1="79" y1="0" x2="79" y2="36" stroke="#fdba74" stroke-width="1.6"/>
                <text x="26" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#9a3412">C</text>
                <text x="65.5" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#64748b">/</text>
                <circle cx="92.5" cy="18" r="4" fill="#ea580c"/>
              </g>
              <line x1="498" y1="74" x2="540" y2="74" stroke="#ea580c" stroke-width="2.4" marker-end="url(#arrStu)"/>

              <g transform="translate(546, 56)">
                <rect width="106" height="36" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
                <rect x="52" y="0" width="27" height="36" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
                <line x1="79" y1="0" x2="79" y2="36" stroke="#fdba74" stroke-width="1.6"/>
                <text x="26" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#9a3412">D</text>
                <circle class="m1n-d-dot" cx="65.5" cy="18" r="4.5" fill="#0284c7"/>
                <text class="m1n-d-nil" x="65.5" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#e11d48" opacity="0">/</text>
                <text x="92.5" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#dc2626">/</text>
              </g>

              <!-- L2 Header -->
              <rect x="20" y="148" width="44" height="28" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
              <text x="42" y="166" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#075985">L2</text>
              <path d="M 42 176 L 42 204 L 78 204" fill="none" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arrCls)"/>

              <!-- Classes X, Y, Z -->
              <g transform="translate(84, 186)">
                <rect width="84" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
                <line x1="56" y1="0" x2="56" y2="36" stroke="#7dd3fc" stroke-width="1.6"/>
                <text x="28" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#075985">X</text>
                <circle cx="70" cy="18" r="4" fill="#0284c7"/>
              </g>
              <line x1="168" y1="204" x2="218" y2="204" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arrCls)"/>

              <g transform="translate(224, 186)">
                <rect width="84" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
                <line x1="56" y1="0" x2="56" y2="36" stroke="#7dd3fc" stroke-width="1.6"/>
                <text x="28" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#075985">Y</text>
                <circle class="m1n-y-dot" cx="70" cy="18" r="4" fill="#0284c7"/>
                <text class="m1n-y-nil" x="70" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#dc2626" opacity="0">/</text>
              </g>
              <line class="m1n-yz-edge" x1="308" y1="204" x2="358" y2="204" stroke="#0284c7" stroke-width="2.4" marker-end="url(#arrCls)"/>

              <g class="m1n-node-z" transform="translate(364, 186)">
                <rect width="84" height="36" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.2"/>
                <line x1="56" y1="0" x2="56" y2="36" stroke="#7dd3fc" stroke-width="1.6"/>
                <text x="28" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#075985">Z</text>
                <text x="70" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" fill="#dc2626">/</text>
              </g>

              <!-- Relation Arrows: A->X, B->Z, D->Z -->
              <line x1="149.5" y1="92" x2="126" y2="182" stroke="#0284c7" stroke-width="2.6" marker-end="url(#arrCls)"/>
              <line class="m1n-rel-z" x1="303.5" y1="92" x2="395" y2="182" stroke="#0284c7" stroke-width="2.6" marker-end="url(#arrCls)"/>
              <line class="m1n-rel-z" x1="611.5" y1="92" x2="416" y2="182" stroke="#0284c7" stroke-width="2.6" marker-end="url(#arrCls)"/>
            </svg>
            <figcaption id="m1nCaption">Kondisi awal (Slide 14): <code>A → X</code>, <code>B → Z</code>, <code>C → NIL</code>, dan <code>D → Z</code>.</figcaption>
          </figure>

          <div class="warning-box">
            <div class="warn-icon" aria-hidden="true">⚠️</div>
            <div>
              <strong>Jebakan UAS Paling Sering di 1-to-N: <code>del_class(L1, L2, class)</code>!</strong>
              Jangan langsung menghapus Kelas <code>Z</code> dari <code>L2</code>! Kalau langsung dihapus, pointer <code>B-&gt;nextClass</code> dan <code>D-&gt;nextClass</code> akan menunjuk ke alamat memori kosong/sampah (<em>dangling pointer</em>!).
              <strong>Urutan Wajib:</strong> (1) Cari <code>Q</code> di <code>L2</code> → (2) Loop seluruh <code>P</code> di <code>L1</code>: jika <code>P-&gt;nextClass == Q</code>, ubah jadi <code>NIL</code> → (3) Baru hapus <code>Q</code> dari <code>L2</code>!
            </div>
          </div>
        </article>

        <!-- ==================== 6. RELASI M-to-N (STUDENT - COURSE) ==================== -->
        <article id="mll-mton" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">06</span> Relasi M-to-N — Student &amp; Course (Slide 19–28)</div>
          <h2>Relasi M-to-N: Banyak Mahasiswa, Banyak Mata Kuliah</h2>
          <p>
            Seorang mahasiswa bisa ambil <strong>banyak mata kuliah</strong> sekaligus, dan satu mata kuliah diambil <strong>banyak mahasiswa</strong>.
            Satu pointer <code>nextClass</code> tidak cukup lagi! Solusinya (Slide 22–23): di dalam setiap <code>Elm_Student</code>, kita tanamkan sebuah <strong>Child List</strong>: <code>course : List_Course</code>!
          </p>

          <figure class="visual-figure">
            <svg viewBox="0 0 740 290" class="guide-svg" role="img" aria-label="Diagram Relasi M-to-N Student ke Course dengan child list">
              <defs>
                <marker id="m2nStu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
                </marker>
                <marker id="m2nCrs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#db2777"/>
                </marker>
              </defs>

              <!-- L1 -->
              <rect x="18" y="14" width="44" height="26" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
              <text x="40" y="31" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#9a3412">L1</text>
              <path d="M 40 40 L 40 66 L 76 66" fill="none" stroke="#ea580c" stroke-width="2.4" marker-end="url(#m2nStu)"/>

              <!-- Parent A -> child X -> Y -->
              <g transform="translate(82, 48)">
                <rect width="108" height="36" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
                <rect x="52" y="0" width="28" height="36" fill="#fce7f3" stroke="#db2777" stroke-width="1.6"/>
                <text x="26" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#9a3412">A</text>
                <circle cx="66" cy="18" r="4" fill="#db2777"/>
                <circle cx="94" cy="18" r="4" fill="#ea580c"/>
              </g>
              <line x1="190" y1="66" x2="232" y2="66" stroke="#ea580c" stroke-width="2.4" marker-end="url(#m2nStu)"/>
              <!-- A's children -->
              <line x1="148" y1="84" x2="148" y2="108" stroke="#db2777" stroke-width="2.4" marker-end="url(#m2nCrs)"/>
              <g transform="translate(106, 112)">
                <rect width="84" height="32" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <line x1="56" y1="0" x2="56" y2="32" stroke="#f9a8d4" stroke-width="1.6"/>
                <text x="28" y="21" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#9d174d">X</text>
                <circle cx="70" cy="16" r="3.8" fill="#db2777"/>
              </g>
              <line x1="176" y1="144" x2="176" y2="162" stroke="#db2777" stroke-width="2.4" marker-end="url(#m2nCrs)"/>
              <g transform="translate(106, 166)">
                <rect width="84" height="32" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <line x1="56" y1="0" x2="56" y2="32" stroke="#f9a8d4" stroke-width="1.6"/>
                <text x="28" y="21" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#9d174d">Y</text>
                <text x="70" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#dc2626">/</text>
              </g>

              <!-- Parent B (no course) -->
              <g transform="translate(238, 48)">
                <rect width="108" height="36" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
                <rect x="52" y="0" width="28" height="36" fill="#fce7f3" stroke="#db2777" stroke-width="1.6"/>
                <text x="26" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#9a3412">B</text>
                <text x="66" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" fill="#64748b">/</text>
                <circle cx="94" cy="18" r="4" fill="#ea580c"/>
              </g>
              <line x1="346" y1="66" x2="388" y2="66" stroke="#ea580c" stroke-width="2.4" marker-end="url(#m2nStu)"/>

              <!-- Parent C -> child Y -->
              <g transform="translate(394, 48)">
                <rect width="108" height="36" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
                <rect x="52" y="0" width="28" height="36" fill="#fce7f3" stroke="#db2777" stroke-width="1.6"/>
                <text x="26" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#9a3412">C</text>
                <circle cx="66" cy="18" r="4" fill="#db2777"/>
                <circle cx="94" cy="18" r="4" fill="#ea580c"/>
              </g>
              <line x1="502" y1="66" x2="544" y2="66" stroke="#ea580c" stroke-width="2.4" marker-end="url(#m2nStu)"/>
              <line x1="460" y1="84" x2="460" y2="108" stroke="#db2777" stroke-width="2.4" marker-end="url(#m2nCrs)"/>
              <g transform="translate(418, 112)">
                <rect width="84" height="32" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <line x1="56" y1="0" x2="56" y2="32" stroke="#f9a8d4" stroke-width="1.6"/>
                <text x="28" y="21" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#9d174d">Y</text>
                <text x="70" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#dc2626">/</text>
              </g>

              <!-- Parent D -> child X -> Z -->
              <g transform="translate(550, 48)">
                <rect width="108" height="36" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
                <rect x="52" y="0" width="28" height="36" fill="#fce7f3" stroke="#db2777" stroke-width="1.6"/>
                <text x="26" y="23" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="15" font-weight="700" fill="#9a3412">D</text>
                <circle cx="66" cy="18" r="4" fill="#db2777"/>
                <text x="94" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#dc2626">/</text>
              </g>
              <line x1="616" y1="84" x2="616" y2="108" stroke="#db2777" stroke-width="2.4" marker-end="url(#m2nCrs)"/>
              <g transform="translate(574, 112)">
                <rect width="84" height="32" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <line x1="56" y1="0" x2="56" y2="32" stroke="#f9a8d4" stroke-width="1.6"/>
                <text x="28" y="21" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#9d174d">X</text>
                <circle cx="70" cy="16" r="3.8" fill="#db2777"/>
              </g>
              <line x1="644" y1="144" x2="644" y2="162" stroke="#db2777" stroke-width="2.4" marker-end="url(#m2nCrs)"/>
              <g transform="translate(574, 166)">
                <rect width="84" height="32" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
                <line x1="56" y1="0" x2="56" y2="32" stroke="#f9a8d4" stroke-width="1.6"/>
                <text x="28" y="21" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#9d174d">Z</text>
                <text x="70" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#dc2626">/</text>
              </g>

              <!-- L2 Master List -->
              <rect x="18" y="220" width="44" height="26" rx="8" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
              <text x="40" y="237" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#9d174d">L2</text>
              <path d="M 40 246 L 40 264 L 76 264" fill="none" stroke="#db2777" stroke-width="2.4" marker-end="url(#m2nCrs)"/>

              <g transform="translate(82, 248)">
                <rect width="84" height="32" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="2"/>
                <line x1="56" y1="0" x2="56" y2="32" stroke="#f9a8d4" stroke-width="1.6"/>
                <text x="28" y="21" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#9d174d">X</text>
                <circle cx="70" cy="16" r="3.8" fill="#db2777"/>
              </g>
              <line x1="166" y1="264" x2="210" y2="264" stroke="#db2777" stroke-width="2.4" marker-end="url(#m2nCrs)"/>
              <g transform="translate(216, 248)">
                <rect width="84" height="32" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="2"/>
                <line x1="56" y1="0" x2="56" y2="32" stroke="#f9a8d4" stroke-width="1.6"/>
                <text x="28" y="21" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#9d174d">Y</text>
                <circle cx="70" cy="16" r="3.8" fill="#db2777"/>
              </g>
              <line x1="300" y1="264" x2="344" y2="264" stroke="#db2777" stroke-width="2.4" marker-end="url(#m2nCrs)"/>
              <g transform="translate(350, 248)">
                <rect width="84" height="32" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="2"/>
                <line x1="56" y1="0" x2="56" y2="32" stroke="#f9a8d4" stroke-width="1.6"/>
                <text x="28" y="21" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="14" font-weight="700" fill="#9d174d">Z</text>
                <text x="70" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#dc2626">/</text>
              </g>
              <text x="454" y="268" font-family="Nunito, sans-serif" font-size="12" font-weight="800" fill="#9d174d">← Master List L2 (sumber data matkul yang diduplikasi ke tiap mahasiswa)</text>
            </svg>
            <figcaption>Rekonstruksi Slide 22: Setiap <code>Elm_Student</code> menyimpan <code>List_Course</code> miliknya sendiri berisi salinan (duplikat) data matkul dari <code>L2</code>.</figcaption>
          </figure>

          <h3>4 Operasi Primitif Wajib Hafal di M-to-N (Slide 24–28)</h3>
          <div class="ops-grid-2">
            <div class="op-card tone-emerald">
              <div class="op-title">1. <code>add_course(L1, L2, id, course_id)</code></div>
              <p>Cari mahasiswa <code>P</code> di L1 &amp; matkul <code>Q</code> di L2. Jika keduanya ketemu, <strong>alokasi node baru <code>R</code></strong>, salin isinya (<code>R-&gt;info = Q-&gt;info</code>), lalu masukkan <code>R</code> ke child list <code>P-&gt;course</code>!</p>
              <span class="op-why">Kenapa harus duplikasi? Karena pointer <code>Q-&gt;next</code> di L2 sudah dipakai menyambung daftar master L2!</span>
            </div>
            <div class="op-card tone-sky">
              <div class="op-title">2. <code>del_course_student(L1, id, course_id)</code></div>
              <p>Mahasiswa batal ambil 1 matkul saja. Cari <code>P</code> di L1 → ambil <code>L3 = P-&gt;course</code> → panggil <code>delete_course(L3, course_id)</code>. Master list L2 tidak ikut terhapus!</p>
            </div>
            <div class="op-card tone-amber">
              <div class="op-title">3. <code>del_student(L1, id)</code></div>
              <p>Mahasiswa keluar/DO. Cari <code>P</code> di L1 → <strong>WAJIB panggil <code>empty_list(P-&gt;course)</code> dulu</strong> untuk membuang seluruh child list-nya (cegah <em>memory leak</em>!), baru hapus <code>P</code> dari L1!</p>
            </div>
            <div class="op-card tone-rose">
              <div class="op-title">4. <code>del_course(L1, L2, course_id)</code></div>
              <p>Mata kuliah dihapus dari kurikulum! Loop semua mahasiswa <code>P</code> dari <code>L1.first</code> sampai <code>NIL</code> → hapus <code>course_id</code> dari setiap <code>P-&gt;course</code> → terakhir baru hapus dari master list <code>L2</code>!</p>
            </div>
          </div>
        </article>

        <!-- ==================== 7. REVISIT: TANPA L2 ==================== -->
        <article id="mll-revisit" class="guide-card">
          <div class="card-kicker"><span class="kicker-num">07</span> Revisit M-to-N (Slide 29–31)</div>
          <h2>Kapan Master List <code>L2</code> Tidak Diperlukan?</h2>
          <p>
            Di Slide 29, dosen menekankan bahwa tidak semua kasus M-to-N/Parent-Child butuh <code>L2</code>!
            Kita boleh <strong>menghapus <code>L2</code></strong> jika:
          </p>
          <ul class="clean-list">
            <li>Data child <strong>tidak penting</strong> untuk didaftarkan secara terpisah/mandiri.</li>
            <li>Isi data child <strong>terlalu bervariasi</strong> antar parent (jarang ada yang sama).</li>
            <li><strong>Contoh nyata di Slide 29:</strong> <em>Daftar Pegawai (L1) dan daftar nama anak-anaknya</em>. Setiap pegawai punya nama anak berbeda-beda, jadi tidak perlu tabel master "Daftar Semua Anak"!</li>
          </ul>
          <div class="code-compare-grid">
            <div class="mini-code-card">
              <div class="mcc-head">Dengan L2 (Slide 30)</div>
              <pre><code>P = search_student(L1, id)
Q = search_course(L2, course_id)
if P != NIL and Q != NIL then
  allocate(R)
  R->info = Q->info // duplikat dari L2
  insert_last_course(P->course, R)</code></pre>
            </div>
            <div class="mini-code-card">
              <div class="mcc-head">Tanpa L2 (Slide 31)</div>
              <pre><code>P = search_student(L1, id)
// Tidak perlu cari Q di L2!
if P != NIL then
  allocate(R)
  R->info = course_id // isi langsung!
  insert_last_course(P->course, R)</code></pre>
            </div>
          </div>

          <div class="cta-sim-banner tone-violet">
            <div>
              <strong>🎬 Siap Lihat Pointer MLL Bergerak Hidup 60fps?</strong>
              <p>Saksikan animasi baris-demi-baris <code>set_class</code>, <code>del_class</code>, <code>add_course</code>, <code>del_student</code>, hingga <code>del_course</code> di MLL Studio!</p>
            </div>
            <button type="button" class="cta-sim-btn" data-launch-sim="mll">Buka Simulasi MLL Studio →</button>
          </div>
        </article>

        <!-- ==================== 8. KUIS KILAT MLL ==================== -->
        <article id="mll-quiz" class="guide-card quiz-card" data-quiz-topic="mll">
          <div class="card-kicker"><span class="kicker-num">08</span> Cek Pemahaman Ala UAS</div>
          <h2>Kuis Kilat Multi-Linked List</h2>
          <p>Uji pemahamanmu sebelum lanjut ke Bab Tree atau Simulasi MLL!</p>
          <div class="quiz-list" id="quiz-mll"></div>
        </article>
      `;
    },

    quiz: [
      {
        q: 'Mengapa Doubly-Linked List (DLL) disebut sebagai kasus khusus dari Multi-Linked List?',
        options: [
          'Karena setiap node DLL punya 3 pointer yang tidak berhubungan',
          'Karena setiap node DLL tepat punya 2 pointer yang saling berkebalikan persis (exact inverses)',
          'Karena DLL hanya bisa menyimpan Sparse Matrix',
          'Karena DLL tidak punya pointer NULL di ujungnya'
        ],
        answer: 1,
        explain: 'Persis Slide 2! DLL spesial karena (1) tiap node hanya punya 2 pointer (prev & next), dan (2) keduanya saling berkebalikan persis.'
      },
      {
        q: 'Pada relasi 1-to-N Student–Class (Elm_Student punya nextClass), apa yang WAJIB dilakukan sebelum menghapus sebuah Kelas Q dari L2?',
        options: [
          'Langsung delete(Q) saja agar cepat',
          'Hapus semua mahasiswa di L1 yang masuk kelas Q',
          'Telusuri L1 dan ubah setiap P->nextClass yang menunjuk ke Q menjadi NIL dulu',
          'Duplikasi kelas Q ke dalam L1'
        ],
        answer: 2,
        explain: 'Benar! Sesuai algoritma del_class (Slide 18), semua pointer P->nextClass == Q harus diputus jadi NIL terlebih dulu agar tidak jadi dangling pointer!'
      },
      {
        q: 'Pada relasi M-to-N Student–Course, mengapa add_course harus membuat node baru R (duplikat dari Q di L2) sebelum dimasukkan ke P->course?',
        options: [
          'Karena pointer next milik node Q di L2 sedang dipakai untuk menyambung daftar master L2',
          'Karena C++ melarang pointer menunjuk ke struct lain',
          'Agar ukuran memori menjadi dua kali lipat',
          'Karena P->course adalah array statis'
        ],
        answer: 0,
        explain: 'Tepat sekali! Jika Q langsung dimasukkan ke P->course, maka Q->next akan menimpa rantai master list L2 dan merusak urutan L2.'
      },
      {
        q: 'Saat menghapus seorang Mahasiswa (del_student) pada MLL M-to-N (Student–Course), langkah penting apa yang dilakukan sebelum menghapus node Mahasiswa P?',
        options: [
          'Menghapus seluruh master list L2',
          'Mengosongkan dulu seluruh list child P->course dengan empty_list(L3)',
          'Menukar pointer L1 dengan L2',
          'Tidak perlu melakukan apa-apa terhadap P->course'
        ],
        answer: 1,
        explain: 'Mantap! Jika node P langsung dihapus tanpa empty_list(P->course), seluruh node matkul di bawah P akan melayang di memori (memory leak)!'
      }
    ],

    bindInteractions(root) {
      // 1. Multiple Orders filter
      const moSvg = root.querySelector('#svgMllMultiOrder');
      const moCap = root.querySelector('#moCaption');
      const moBtns = root.querySelectorAll('[data-mll-mo]');
      moBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const mode = btn.dataset.mllMo;
          moBtns.forEach((b) => b.classList.toggle('active', b === btn));
          if (!moSvg) return;
          const pName = moSvg.querySelector('.mo-path-name');
          const pAge = moSvg.querySelector('.mo-path-age');
          if (mode === 'name') {
            pName.style.opacity = '1';
            pAge.style.opacity = '0.12';
            moCap.innerHTML = 'Jalur <strong>by name</strong>: Header → <code>"fred"</code> → <code>"jack"</code> → <code>"jill"</code> → <code>"mary"</code> → <code>NULL</code> (urut A→Z!).';
          } else if (mode === 'age') {
            pName.style.opacity = '0.12';
            pAge.style.opacity = '1';
            moCap.innerHTML = 'Jalur <strong>by age</strong>: Header → <code>16 (mary)</code> → <code>18 (jill)</code> → <code>19 (fred)</code> → <code>21 (jack)</code> → <code>NULL</code> (urut muda→tua!).';
          } else {
            pName.style.opacity = '1';
            pAge.style.opacity = '1';
            moCap.innerHTML = 'Menampilkan kedua jalur sekaligus: <strong>Indigo Solid</strong> = urutan Abjad Nama, <strong>Oranye Putus-putus</strong> = urutan Umur.';
          }
        });
      });

      // 2. Sparse Matrix mapper
      const spInfo = {
        '1-2': '<strong>Node (1, 2) = 88:</strong> Ditunjuk header Baris 1 (R1) dan Kolom 2 (C2). Tidak ada elemen lain di baris 1 maupun kolom 2 (<code>nextCol = NULL</code>, <code>nextRow = NULL</code>).',
        '3-1': '<strong>Node (3, 1) = 27:</strong> Ditunjuk R3 dan C1. Pointer <code>nextCol</code> turun menunjuk node <code>(4,1)=19</code> di kolom yang sama, sedangkan <code>nextRow = NULL</code>.',
        '4-1': '<strong>Node (4, 1) = 19:</strong> Ditunjuk R4 dan dari atas oleh <code>(3,1)</code>. Pointer <code>nextRow</code> meluncur ke kanan menunjuk <code>(4,3)=66</code> di baris yang sama!',
        '4-3': '<strong>Node (4, 3) = 66:</strong> Ditunjuk C3 dari atas dan dari kiri oleh <code>(4,1)=19</code>. Kedua pointer <code>nextCol</code> &amp; <code>nextRow</code> = <code>NULL</code>.'
      };
      const spBtns = root.querySelectorAll('[data-sparse]');
      const spExplain = root.querySelector('#sparseExplain');
      const spNodes = root.querySelectorAll('[data-sp-node]');
      spBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.sparse;
          spBtns.forEach((b) => b.classList.toggle('active', b === btn));
          spNodes.forEach((g) => {
            const match = g.dataset.spNode === key;
            g.classList.toggle('is-hl', match);
            const rect = g.querySelector('rect');
            if (rect) {
              rect.setAttribute('stroke', match ? '#7c3aed' : '#64748b');
              rect.setAttribute('stroke-width', match ? '3.2' : '2');
              rect.setAttribute('fill', match ? '#f5f3ff' : '#ffffff');
            }
          });
          if (spExplain) spExplain.innerHTML = spInfo[key] || '';
        });
      });

      // 3. 1-to-N del_class interactive stepper
      const m1nBtns = root.querySelectorAll('[data-mll-step]');
      const m1nSvg = root.querySelector('#svgMll1toN');
      const m1nCap = root.querySelector('#m1nCaption');
      m1nBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const st = btn.getAttribute('data-mll-step') || 'normal';
          m1nBtns.forEach((b) => b.classList.toggle('active', b === btn));
          if (!m1nSvg) return;
          const relZ = m1nSvg.querySelectorAll('.m1n-rel-z');
          const bDot = m1nSvg.querySelector('.m1n-b-dot');
          const bNil = m1nSvg.querySelector('.m1n-b-nil');
          const dDot = m1nSvg.querySelector('.m1n-d-dot');
          const dNil = m1nSvg.querySelector('.m1n-d-nil');
          const nodeZ = m1nSvg.querySelector('.m1n-node-z');
          const yzEdge = m1nSvg.querySelector('.m1n-yz-edge');
          const yDot = m1nSvg.querySelector('.m1n-y-dot');
          const yNil = m1nSvg.querySelector('.m1n-y-nil');

          if (st === 'normal') {
            relZ.forEach((l) => {
              l.style.opacity = '1';
              l.setAttribute('stroke', '#0284c7');
              l.removeAttribute('stroke-dasharray');
              l.setAttribute('marker-end', 'url(#arrCls)');
            });
            bDot.setAttribute('opacity', '1'); bDot.style.opacity = '1';
            bNil.setAttribute('opacity', '0'); bNil.style.opacity = '0';
            dDot.setAttribute('opacity', '1'); dDot.style.opacity = '1';
            dNil.setAttribute('opacity', '0'); dNil.style.opacity = '0';
            nodeZ.style.opacity = '1'; yzEdge.style.opacity = '1';
            yDot.setAttribute('opacity', '1'); yDot.style.opacity = '1';
            yNil.setAttribute('opacity', '0'); yNil.style.opacity = '0';
            m1nCap.innerHTML = 'Kondisi awal (Slide 14): <code>A → X</code>, <code>B → Z</code>, <code>C → NIL</code>, dan <code>D → Z</code>.';
          } else if (st === 'unlink') {
            relZ.forEach((l) => {
              l.style.opacity = '0.45';
              l.setAttribute('stroke', '#f43f5e');
              l.setAttribute('stroke-dasharray', '6 4');
              l.setAttribute('marker-end', 'url(#arrClsCut)');
            });
            bDot.setAttribute('opacity', '0'); bDot.style.opacity = '0';
            bNil.setAttribute('opacity', '1'); bNil.style.opacity = '1';
            dDot.setAttribute('opacity', '0'); dDot.style.opacity = '0';
            dNil.setAttribute('opacity', '1'); dNil.style.opacity = '1';
            nodeZ.style.opacity = '1'; yzEdge.style.opacity = '1';
            yDot.setAttribute('opacity', '1'); yDot.style.opacity = '1';
            yNil.setAttribute('opacity', '0'); yNil.style.opacity = '0';
            m1nCap.innerHTML = 'Langkah 1 (<code>while P != NIL</code>): Loop menyapu <code>L1</code>! Karena <code>B-&gt;nextClass == Z</code> dan <code>D-&gt;nextClass == Z</code>, keduanya diputus jadi <code>NIL</code> (sedangkan <code>Z</code> masih ada di <code>L2</code>)!';
          } else if (st === 'deleted') {
            relZ.forEach((l) => {
              l.style.opacity = '0';
            });
            bDot.setAttribute('opacity', '0'); bDot.style.opacity = '0';
            bNil.setAttribute('opacity', '1'); bNil.style.opacity = '1';
            dDot.setAttribute('opacity', '0'); dDot.style.opacity = '0';
            dNil.setAttribute('opacity', '1'); dNil.style.opacity = '1';
            nodeZ.style.opacity = '0.14'; yzEdge.style.opacity = '0';
            yDot.setAttribute('opacity', '0'); yDot.style.opacity = '0';
            yNil.setAttribute('opacity', '1'); yNil.style.opacity = '1';
            m1nCap.innerHTML = 'Langkah 2 (<code>delete_class(L2, Q)</code>): Kelas <code>Z</code> aman dihapus dari <code>L2</code>, <code>Y-&gt;next = NIL</code>, tanpa ada dangling pointer!';
          }
        });
      });
    }
  };

  Guides.mll = MLL_GUIDE;
})(window.STDGuides);
