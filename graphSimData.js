/* ==========================================================================
   graphSimData.js — Kode C++ & Generator Timeline 60fps untuk Graph Studio
   Mencakup ADT Graph, BFS 2-Status vs BFS 3-Status, DFS Stack (Slide 08_3),
   dan Topological Sort dengan Queue / Kahn's Algorithm (Slide 08_4)
   ========================================================================== */

window.GraphSim = (function () {
  'use strict';

  const FILES = {
    'graph.h': {
      id: 'graph.h',
      label: 'graph.h',
      subtitle: 'ADT Graph, Vertex, Neighbor',
      lines: [
        '// [FILE: graph.h] - ADT Graph (Slide 08_3 hal. 31)',
        '#include <queue>',
        '#include <stack>',
        'using namespace std;',
        '',
        'struct Vertex;',
        'struct Neighbor {',
        '    Vertex *ptrV;       // Tunjuk ke simpul tetangga',
        '    Neighbor *ptrN;     // Tetangga berikutnya',
        '};',
        '',
        'struct Vertex {',
        '    int id;             // Nomor / nama simpul',
        '    int status;         // 0=UNPROC, 1=INPROC, 2=PROC',
        '    int indegree;       // Jumlah panah masuk (DAG)',
        '    int topnum;         // Urutan hasil TopSort',
        '    Neighbor *ptrN;     // Head linked list tetangga',
        '};',
        '',
        'struct Graph {',
        '    Vertex V[20];       // Array daftar semua Vertex',
        '    int numV;',
        '};'
      ]
    },

    'graph.cpp': {
      id: 'graph.cpp',
      label: 'graph.cpp',
      subtitle: 'BFS 2/3-Status, DFS & TopSort',
      lines: [
        '// [FILE: graph.cpp] - Traversal & Topological Sort',
        '#include <iostream>',
        '#include "graph.h"',
        '',
        '// 1. BFS 2-Status (Slide 35-37) — Rentan duplikat di Queue!',
        'void bfs2Status(Graph &G, int s) {',
        '    init(G); // semua status = 0 (UNVISITED)',
        '    queue<int> Q; Q.push(s);',
        '    while (!Q.empty()) {',
        '        int u = Q.front(); Q.pop();',
        '        if (G.V[u].status == 0) {',
        '            G.V[u].status = 1; // VISITED',
        '            cout << u << " ";',
        '            for (int v : neighbor(G, u))',
        '                if (G.V[v].status == 0) Q.push(v);',
        '        }',
        '    }',
        '}',
        '',
        '// 2. BFS 3-Status Optimasi (Slide 55-56) — Bebas Duplikat!',
        'void bfs3Status(Graph &G, int s) {',
        '    init(G); G.V[s].status = 1; // INPROCESS saat masuk',
        '    queue<int> Q; Q.push(s);',
        '    while (!Q.empty()) {',
        '        int u = Q.front(); Q.pop();',
        '        for (int v : neighbor(G, u)) {',
        '            if (G.V[v].status == 0) {',
        '                G.V[v].status = 1; // Tandai INPROCESS!',
        '                Q.push(v);',
        '            }',
        '        }',
        '        G.V[u].status = 2; // PROCESSED',
        '        cout << u << " ";',
        '    }',
        '}',
        '',
        '// 3. DFS dengan Stack (Slide 42-44) — LIFO Menyelam!',
        'void dfsStack(Graph &G, int s) {',
        '    init(G);',
        '    stack<int> S; S.push(s);',
        '    while (!S.empty()) {',
        '        int u = S.top(); S.pop();',
        '        if (G.V[u].status == 0) {',
        '            G.V[u].status = 1; // VISITED',
        '            cout << u << " ";',
        '            for (int v : neighbor(G, u))',
        '                if (G.V[v].status == 0) S.push(v);',
        '        }',
        '    }',
        '}',
        '',
        '// 4. Topological Sort dengan Queue (Slide 08_4 hal. 23)',
        'void topSortQueue(Graph &G) {',
        '    queue<int> Q; int counter = 0;',
        '    for (int v = 1; v <= G.numV; v++)',
        '        if (G.V[v].indegree == 0) Q.push(v);',
        '    while (!Q.empty()) {',
        '        int v = Q.front(); Q.pop();',
        '        G.V[v].topnum = ++counter;',
        '        cout << "v" << v << " ";',
        '        for (int w : neighbor(G, v)) {',
        '            G.V[w].indegree--;',
        '            if (G.V[w].indegree == 0) Q.push(w);',
        '        }',
        '    }',
        '    if (counter != G.numV) cout << "Cycle found.";',
        '}'
      ]
    },

    'main.cpp': {
      id: 'main.cpp',
      label: 'main.cpp',
      subtitle: 'Demo BFS, DFS & TopSort',
      lines: [
        '// [FILE: main.cpp] - Demo Lengkap Graph Studio',
        '#include <iostream>',
        '#include "graph.h"',
        '',
        'int main() {',
        '    // 1. BFS 2-Status pada Graf 1..8 (Slide 37)',
        '    cout << "BFS-2St : "; bfs2Status(G8, 1); cout << endl;',
        '',
        '    // 2. BFS 3-Status Optimasi (Slide 56)',
        '    cout << "BFS-3St : "; bfs3Status(G8, 1); cout << endl;',
        '',
        '    // 3. DFS dengan Stack pada Graf 1..8 (Slide 44)',
        '    cout << "DFS-Stk : "; dfsStack(G8, 1);   cout << endl;',
        '',
        '    // 4. Topological Sort pada DAG v1..v7 (Slide 08_4)',
        '    cout << "TopSort : "; topSortQueue(DAG7); cout << endl;',
        '',
        '    return 0;',
        '}'
      ]
    }
  };

  function findLine(fileId, needle) {
    const lines = FILES[fileId].lines;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes(needle)) return i + 1;
    }
    throw new Error('Line not found in ' + fileId + ': ' + needle);
  }

  const L = {
    h: {
      top: findLine('graph.h', '// [FILE: graph.h]'),
      nbr: findLine('graph.h', 'struct Neighbor {'),
      vtx: findLine('graph.h', 'struct Vertex {'),
      grp: findLine('graph.h', 'struct Graph {')
    },
    cpp: {
      b2Sig: findLine('graph.cpp', 'void bfs2Status('),
      b2PushS: findLine('graph.cpp', 'queue<int> Q; Q.push(s);'),
      b2Pop: findLine('graph.cpp', 'int u = Q.front(); Q.pop();'),
      b2Visit: findLine('graph.cpp', 'G.V[u].status = 1; // VISITED'),
      b2PushV: findLine('graph.cpp', 'if (G.V[v].status == 0) Q.push(v);'),

      b3Sig: findLine('graph.cpp', 'void bfs3Status('),
      b3Init: findLine('graph.cpp', 'init(G); G.V[s].status = 1;'),
      b3Pop: findLine('graph.cpp', 'int u = Q.front(); Q.pop();') + 15,
      b3Mark1: findLine('graph.cpp', 'G.V[v].status = 1; // Tandai INPROCESS!'),
      b3Mark2: findLine('graph.cpp', 'G.V[u].status = 2; // PROCESSED'),

      dfsSig: findLine('graph.cpp', 'void dfsStack('),
      dfsPushS: findLine('graph.cpp', 'stack<int> S; S.push(s);'),
      dfsPop: findLine('graph.cpp', 'int u = S.top(); S.pop();'),
      dfsVisit: findLine('graph.cpp', 'for (int v : neighbor(G, u))') - 2,
      dfsPushV: findLine('graph.cpp', 'if (G.V[v].status == 0) S.push(v);'),

      tsSig: findLine('graph.cpp', 'void topSortQueue('),
      tsInitQ: findLine('graph.cpp', 'if (G.V[v].indegree == 0) Q.push(v);'),
      tsPop: findLine('graph.cpp', 'int v = Q.front(); Q.pop();'),
      tsTopNum: findLine('graph.cpp', 'G.V[v].topnum = ++counter;'),
      tsDec: findLine('graph.cpp', 'G.V[w].indegree--;'),
      tsCheck: findLine('graph.cpp', 'if (counter != G.numV)')
    },
    main: {
      b2: findLine('main.cpp', 'bfs2Status(G8, 1)'),
      b3: findLine('main.cpp', 'bfs3Status(G8, 1)'),
      dfs: findLine('main.cpp', 'dfsStack(G8, 1)'),
      ts: findLine('main.cpp', 'topSortQueue(DAG7)'),
      ret0: findLine('main.cpp', 'return 0;')
    }
  };

  // Layout Graf 1-8 (kiri kanvas, x: 40..515, kanan x: 545..780 untuk Queue/Stack panel!)
  const G8_NODES = [
    { id: '1', label: '1', x: 278, y: 66 },
    { id: '2', label: '2', x: 174, y: 158 },
    { id: '3', label: '3', x: 382, y: 158 },
    { id: '4', label: '4', x: 108, y: 266 },
    { id: '5', label: '5', x: 222, y: 266 },
    { id: '6', label: '6', x: 334, y: 266 },
    { id: '7', label: '7', x: 448, y: 266 },
    { id: '8', label: '8', x: 278, y: 378 }
  ];

  const G8_EDGES = [
    ['1', '2'], ['1', '3'], ['2', '4'], ['2', '5'],
    ['3', '6'], ['3', '7'], ['4', '8'], ['5', '8'], ['6', '8'], ['7', '8']
  ];

  // Layout DAG v1..v7 (Slide 08_4 hal. 14-15, kiri kanvas!)
  const DAG_NODES = [
    { id: 'v1', label: 'v1', x: 148, y: 74 },
    { id: 'v2', label: 'v2', x: 392, y: 74 },
    { id: 'v3', label: 'v3', x: 86, y: 215 },
    { id: 'v4', label: 'v4', x: 270, y: 215 },
    { id: 'v5', label: 'v5', x: 454, y: 215 },
    { id: 'v6', label: 'v6', x: 174, y: 360 },
    { id: 'v7', label: 'v7', x: 368, y: 360 }
  ];

  const DAG_EDGES = [
    ['v1', 'v2'], ['v1', 'v3'], ['v1', 'v4'],
    ['v2', 'v4'], ['v2', 'v5'],
    ['v3', 'v6'],
    ['v4', 'v3'], ['v4', 'v6'], ['v4', 'v7'],
    ['v5', 'v4'], ['v5', 'v7'],
    ['v7', 'v6']
  ];

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function buildTimeline() {
    const steps = [];
    const sections = [];
    const seen = new Set();
    let consoleLines = [];

    function addConsole(id, prefix, token) {
      let row = consoleLines.find((r) => r.id === id);
      if (!row) {
        row = { id, prefix, tokens: [] };
        consoleLines.push(row);
      }
      if (token !== undefined) row.tokens.push(token);
      return row;
    }

    function pushStep(opts) {
      if (opts.sectionId && !seen.has(opts.sectionId)) {
        seen.add(opts.sectionId);
        sections.push({ id: opts.sectionId, label: opts.sectionLabel, stepIndex: steps.length });
      }
      steps.push({
        index: steps.length,
        engine: 'graph',
        sectionId: opts.sectionId,
        sectionLabel: opts.sectionLabel,
        badge: opts.badge || { icon: '🕸️', label: 'Graph', tone: 'teal' },
        file: opts.file,
        line: opts.line,
        callStack: opts.callStack || '',
        subtitle: opts.subtitle,
        duration: opts.duration || 1350,
        mode: opts.mode || 'canvas',
        blueprintHighlight: opts.blueprintHighlight || null,
        scene: clone(opts.scene || {}),
        hudCard: opts.hudCard || null,
        consoleLines: clone(consoleLines),
        highlightConsoleId: opts.highlightConsoleId || null
      });
    }

    // ==================== 1. BLUEPRINT ADT GRAPH ====================
    const SEC_BP = { sectionId: 'bp', sectionLabel: '01. Cetak Biru ADT Graph (graph.h)', badge: { icon: '📐', label: 'Cetak Biru Graph', tone: 'teal' } };

    pushStep({
      ...SEC_BP,
      mode: 'blueprint',
      blueprintHighlight: 'all',
      file: 'graph.h',
      line: L.h.top,
      callStack: 'file: graph.h — Graph, Vertex, Neighbor',
      subtitle: 'Selamat datang di Graph Studio! Sebelum BFS, DFS, dan Topological Sort jalan, yuk lihat dulu struktur Adjacency List dari Slide 08_3 hal. 31–34!',
      duration: 1800
    });

    pushStep({
      ...SEC_BP,
      mode: 'blueprint',
      blueprintHighlight: 'vertex',
      file: 'graph.h',
      line: L.h.vtx,
      callStack: 'struct Vertex { id, status, indegree, ptrN }',
      subtitle: 'Array G.V menyimpan setiap Vertex lengkap dengan status kunjungan (0/1/2), indegree (untuk DAG), dan pointer ptrN ke rantai tetangganya!',
      duration: 1800
    });

    pushStep({
      ...SEC_BP,
      mode: 'blueprint',
      blueprintHighlight: 'neighbor',
      file: 'graph.h',
      line: L.h.nbr,
      callStack: 'struct Neighbor { ptrV, ptrN }',
      subtitle: 'Setiap kotak Neighbor menyimpan ptrV (menunjuk tetangga yang terhubung) dan ptrN (lanjut ke tetangga berikutnya). Hemat memori O(|V|+|E|)!',
      duration: 1800
    });

    // ==================== 2. BFS 2-STATUS (GRAF 1-8, SLIDE 37) ====================
    const SEC_B2 = { sectionId: 'bfs2', sectionLabel: '02. BFS 2-Status (Lihat Duplikat 8!)', badge: { icon: '🌊', label: 'BFS 2-Status', tone: 'amber' } };

    function makeG8Scene(stMap, activeId, activeEdges, containerType, items, visited, warningText, bubble) {
      return {
        directed: false,
        title: containerType === 'stack' ? 'DFS Stack (LIFO) — Graf 1..8' : (warningText ? 'BFS 2-Status (Slide 37) — Graf 1..8' : 'BFS 3-Status Optimasi (Slide 56)'),
        nodes: G8_NODES.map((n) => ({
          ...n,
          status: stMap[n.id] || 0, // 0=unvisited, 1=inprocess/queued, 2=visited/processed
          active: n.id === activeId
        })),
        edges: G8_EDGES.map(([u, v]) => ({
          u, v,
          state: activeEdges.some(([a, b]) => (a === u && b === v) || (a === v && b === u)) ? 'active' : 'normal'
        })),
        container: {
          type: containerType, // 'queue' | 'stack'
          label: containerType === 'stack' ? 'Stack S (TOP di kanan)' : 'Queue Q (HEAD di kiri)',
          items: items.slice(),
          warning: warningText || ''
        },
        visited: visited.slice(),
        bubble: bubble || null
      };
    }

    const b2Trace = [
      { line: L.cpp.b2PushS, active: '1', st: {}, edges: [], q: ['1'], vis: [], sub: 'Mulai BFS 2-Status dari simpul 1! Masukkan 1 ke Queue Q. Perhatikan: 1 belum ditandai VISITED sampai nanti di-dequeue!' },
      { line: L.cpp.b2Visit, active: '1', st: { 1: 2 }, edges: [['1', '2'], ['1', '3']], q: ['2', '3'], vis: ['1'], tok: '1', sub: 'Dequeue 1 → tandai VISITED & cetak 1! Lalu enqueue tetangga yang belum visited: 2 dan 3.' },
      { line: L.cpp.b2Visit, active: '2', st: { 1: 2, 2: 2 }, edges: [['2', '4'], ['2', '5']], q: ['3', '4', '5'], vis: ['1', '2'], tok: '2', sub: 'Dequeue 2 → VISITED & cetak 2! Tetangga belum visited (4 dan 5) masuk ke belakang Queue.' },
      { line: L.cpp.b2Visit, active: '3', st: { 1: 2, 2: 2, 3: 2 }, edges: [['3', '6'], ['3', '7']], q: ['4', '5', '6', '7'], vis: ['1', '2', '3'], tok: '3', sub: 'Dequeue 3 → VISITED & cetak 3! Tetangga 6 dan 7 masuk Queue. Sekarang seluruh Level 2 (4,5,6,7) siap antre!' },
      { line: L.cpp.b2PushV, active: '4', st: { 1: 2, 2: 2, 3: 2, 4: 2 }, edges: [['4', '8']], q: ['5', '6', '7', '8'], vis: ['1', '2', '3', '4'], tok: '4', sub: 'Dequeue 4 → VISITED & cetak 4! Enqueue 8 (ke-1). Karena 8 belum di-dequeue, status 8 masih 0!' },
      { line: L.cpp.b2PushV, active: '5', st: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2 }, edges: [['5', '8']], q: ['6', '7', '8', '8'], vis: ['1', '2', '3', '4', '5'], tok: '5', warn: '⚠️ Duplikat 8 mulai muncul!', sub: 'Dequeue 5 → VISITED! Cek tetangga 8: statusnya masih 0, jadi 8 MASUK QUEUE LAGI (2x)! Mulai boros!' },
      { line: L.cpp.b2PushV, active: '6', st: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2 }, edges: [['6', '8']], q: ['7', '8', '8', '8'], vis: ['1', '2', '3', '4', '5', '6'], tok: '6', warn: '⚠️ 8 sudah masuk 3 kali!', sub: 'Dequeue 6 → VISITED! Cek 8: masih 0, masuk Queue ke-3 kalinya! (Q = 7 8 8 8)' },
      { line: L.cpp.b2PushV, active: '7', st: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2, 7: 2 }, edges: [['7', '8']], q: ['8', '8', '8', '8'], vis: ['1', '2', '3', '4', '5', '6', '7'], tok: '7', warn: '🚨 Persis Slide 37: Q = [8, 8, 8, 8]!', sub: 'Dequeue 7 → VISITED! Cek 8: masih 0 → masuk Queue ke-4 kalinya! Lihat panel Queue: [8, 8, 8, 8] — persis masalah di Slide 37!' },
      { line: L.cpp.b2Visit, active: '8', st: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2, 7: 2, 8: 2 }, edges: [], q: ['8', '8', '8'], vis: ['1', '2', '3', '4', '5', '6', '7', '8'], tok: '8', warn: '⚠️ Masih ada 3 sisa 8 sia-sia!', sub: 'Dequeue 8 pertama → VISITED & cetak 8! Tapi Queue masih berisi 3 buah "8" lagi yang harus dibuang percuma!' },
      { line: L.cpp.b2Pop, active: null, st: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2, 7: 2, 8: 2 }, edges: [], q: [], vis: ['1', '2', '3', '4', '5', '6', '7', '8'], warn: 'Selesai (3 iterasi terbuang!)', sub: 'Ketiga sisa "8" di-dequeue lalu dilewati karena sudah VISITED. Yuk lihat solusinya di BFS 3-Status!' }
    ];

    pushStep({
      ...SEC_B2,
      file: 'main.cpp',
      line: L.main.b2,
      callStack: 'main() → bfs2Status(G8, 1)',
      subtitle: 'Sekarang kita jalankan BFS versi 2-Status (Slide 35–37) pada Graf 1..8! Perhatikan kotak Queue di kanan!',
      scene: makeG8Scene({}, null, [], 'queue', [], [], 'Mode: 2-Status (0/1)')
    });

    b2Trace.forEach((t, idx) => {
      if (t.tok) addConsole('bfs2', 'BFS-2St : ', t.tok);
      pushStep({
        ...SEC_B2,
        file: 'graph.cpp',
        line: t.line,
        callStack: `bfs2Status → iterasi ${idx + 1}`,
        subtitle: t.sub,
        scene: makeG8Scene(t.st, t.active, t.edges, 'queue', t.q, t.vis, t.warn || 'Mode: 2-Status (0/1)'),
        highlightConsoleId: t.tok ? 'bfs2' : null
      });
    });

    // ==================== 3. BFS 3-STATUS OPTIMASI (SLIDE 55-56) ====================
    const SEC_B3 = { sectionId: 'bfs3', sectionLabel: '03. BFS 3-Status Optimasi (Bebas Duplikat!)', badge: { icon: '✨', label: 'BFS 3-Status', tone: 'emerald' } };

    const b3Trace = [
      { line: L.cpp.b3Init, active: '1', st: { 1: 1 }, edges: [], q: ['1'], vis: [], sub: 'Mulai BFS 3-Status (Slide 55)! Kuning = Status 1 (INPROCESS, sudah masuk Queue), Hijau = Status 2 (PROCESSED). Simpul 1 langsung jadi KUNING (1) saat masuk Queue!' },
      { line: L.cpp.b3Mark2, active: '1', st: { 1: 2, 2: 1, 3: 1 }, edges: [['1', '2'], ['1', '3']], q: ['2', '3'], vis: ['1'], tok: '1', sub: 'Dequeue 1: tetangga 2 & 3 langsung ditandai KUNING (1) SEBELUM masuk Queue, lalu 1 menjadi HIJAU (2 = PROCESSED)!' },
      { line: L.cpp.b3Mark2, active: '2', st: { 1: 2, 2: 2, 3: 1, 4: 1, 5: 1 }, edges: [['2', '4'], ['2', '5']], q: ['3', '4', '5'], vis: ['1', '2'], tok: '2', sub: 'Dequeue 2: tandai 4 & 5 = KUNING (1) lalu enqueue! Simpul 2 selesai jadi HIJAU (2).' },
      { line: L.cpp.b3Mark2, active: '3', st: { 1: 2, 2: 2, 3: 2, 4: 1, 5: 1, 6: 1, 7: 1 }, edges: [['3', '6'], ['3', '7']], q: ['4', '5', '6', '7'], vis: ['1', '2', '3'], tok: '3', sub: 'Dequeue 3: tandai 6 & 7 = KUNING (1) lalu enqueue! Simpul 3 jadi HIJAU (2).' },
      { line: L.cpp.b3Mark1, active: '4', st: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 1, 6: 1, 7: 1, 8: 1 }, edges: [['4', '8']], q: ['5', '6', '7', '8'], vis: ['1', '2', '3', '4'], tok: '4', sub: 'INI DIA KUNCINYA! Saat 4 menemukan 8, simpul 8 LANGSUNG ditandai KUNING (Status 1) lalu masuk Queue! (Q = 5 6 7 8)' },
      { line: L.cpp.b3Mark2, active: '5', st: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 1, 7: 1, 8: 1 }, edges: [['5', '8']], q: ['6', '7', '8'], vis: ['1', '2', '3', '4', '5'], tok: '5', sub: 'Dequeue 5: cek tetangga 8 — eh, 8 sudah KUNING (status != 0)! Jadi 8 TIDAK masuk Queue lagi! Queue tetap bersih: [6, 7, 8]!' },
      { line: L.cpp.b3Mark2, active: '6', st: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2, 7: 1, 8: 1 }, edges: [['6', '8']], q: ['7', '8'], vis: ['1', '2', '3', '4', '5', '6'], tok: '6', sub: 'Dequeue 6: 8 sudah KUNING → skip! Simpul 6 selesai (HIJAU). Queue tinggal [7, 8]!' },
      { line: L.cpp.b3Mark2, active: '7', st: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2, 7: 2, 8: 1 }, edges: [['7', '8']], q: ['8'], vis: ['1', '2', '3', '4', '5', '6', '7'], tok: '7', sub: 'Dequeue 7: 8 sudah KUNING → skip! Simpul 7 selesai (HIJAU). Queue tinggal [8] saja — 0 duplikat!' },
      { line: L.cpp.b3Mark2, active: '8', st: { 1: 2, 2: 2, 3: 2, 4: 2, 5: 2, 6: 2, 7: 2, 8: 2 }, edges: [], q: [], vis: ['1', '2', '3', '4', '5', '6', '7', '8'], tok: '8', sub: 'Dequeue 8 → selesai (HIJAU) & Queue langsung KOSONG! Hemat 3 iterasi sia-sia persis Slide 57!' }
    ];

    pushStep({
      ...SEC_B3,
      file: 'main.cpp',
      line: L.main.b3,
      callStack: 'main() → bfs3Status(G8, 1)',
      subtitle: 'Sekarang bandingkan dengan BFS 3-Status (Supplementary Slide 51–57)! Abu = 0, Kuning = 1 (di Queue), Hijau = 2 (Selesai)!',
      scene: makeG8Scene({}, null, [], 'queue', [], [], '')
    });

    b3Trace.forEach((t, idx) => {
      if (t.tok) addConsole('bfs3', 'BFS-3St : ', t.tok);
      pushStep({
        ...SEC_B3,
        file: 'graph.cpp',
        line: t.line,
        callStack: `bfs3Status → iterasi ${idx + 1}`,
        subtitle: t.sub,
        scene: makeG8Scene(t.st, t.active, t.edges, 'queue', t.q, t.vis, ''),
        highlightConsoleId: t.tok ? 'bfs3' : null
      });
    });

    // ==================== 4. DFS DENGAN STACK (GRAF 1-8, SLIDE 44) ====================
    const SEC_DFS = { sectionId: 'dfs', sectionLabel: '04. DFS dengan Stack (Slide 44)', badge: { icon: '🤿', label: 'DFS Stack', tone: 'violet' } };

    const dfsTrace = [
      { line: L.cpp.dfsPushS, active: '1', st: {}, edges: [], s: ['1'], vis: [], sub: 'Mulai DFS (Slide 42–44)! Kodenya persis BFS, bedanya wadahnya sekarang STACK (LIFO: yang masuk terakhir keluar paling dulu di sisi kanan)!' },
      { line: L.cpp.dfsPushV, active: '1', st: { 1: 2 }, edges: [['1', '2'], ['1', '3']], s: ['3', '2'], vis: ['1'], tok: '1', sub: 'Pop 1 → VISITED & cetak 1! Push tetangga 3 lalu 2 → TOP Stack sekarang adalah 2.' },
      { line: L.cpp.dfsPushV, active: '2', st: { 1: 2, 2: 2 }, edges: [['2', '4'], ['2', '5']], s: ['3', '5', '4'], vis: ['1', '2'], tok: '2', sub: 'Pop 2 (TOP!) → VISITED! Push tetangga 5 lalu 4 → DFS langsung menyelam dalam ke 4 (3 masih menunggu di dasar stack!).' },
      { line: L.cpp.dfsPushV, active: '4', st: { 1: 2, 2: 2, 4: 2 }, edges: [['4', '8']], s: ['3', '5', '8'], vis: ['1', '2', '4'], tok: '4', sub: 'Pop 4 → VISITED! Push tetangga 8 → DFS menukik tajam langsung ke simpul terdalam 8!' },
      { line: L.cpp.dfsPushV, active: '8', st: { 1: 2, 2: 2, 4: 2, 8: 2 }, edges: [['8', '5'], ['8', '6'], ['8', '7']], s: ['3', '5', '7', '6', '5'], vis: ['1', '2', '4', '8'], tok: '8', sub: 'Pop 8 → VISITED! Push tetangga belum visited: 7, 6, 5! Sekarang 5 di puncak Stack (S = 3 5 7 6 5).' },
      { line: L.cpp.dfsVisit, active: '5', st: { 1: 2, 2: 2, 4: 2, 8: 2, 5: 2 }, edges: [['8', '5']], s: ['3', '5', '7', '6'], vis: ['1', '2', '4', '8', '5'], tok: '5', sub: 'Pop 5 → VISITED & cetak 5! Semua tetangga 5 (2 dan 8) sudah visited, tidak ada yang di-push.' },
      { line: L.cpp.dfsPushV, active: '6', st: { 1: 2, 2: 2, 4: 2, 8: 2, 5: 2, 6: 2 }, edges: [['6', '3']], s: ['3', '5', '7', '3'], vis: ['1', '2', '4', '8', '5', '6'], tok: '6', sub: 'Pop 6 → VISITED & cetak 6! Tetangga 3 belum visited → push 3 ke puncak Stack!' },
      { line: L.cpp.dfsPushV, active: '3', st: { 1: 2, 2: 2, 4: 2, 8: 2, 5: 2, 6: 2, 3: 2 }, edges: [['3', '7']], s: ['3', '5', '7', '7'], vis: ['1', '2', '4', '8', '5', '6', '3'], tok: '3', sub: 'Pop 3 → VISITED & cetak 3! Tetangga 7 belum visited → push 7 ke puncak Stack!' },
      { line: L.cpp.dfsVisit, active: '7', st: { 1: 2, 2: 2, 4: 2, 8: 2, 5: 2, 6: 2, 3: 2, 7: 2 }, edges: [['3', '7']], s: [], vis: ['1', '2', '4', '8', '5', '6', '3', '7'], tok: '7', sub: 'Pop 7 → VISITED & cetak 7! Sisa [3, 5, 7] di Stack sudah visited semua → dilewati hingga kosong! Hasil persis Slide 44: 1 2 4 8 5 6 3 7!' }
    ];

    pushStep({
      ...SEC_DFS,
      file: 'main.cpp',
      line: L.main.dfs,
      callStack: 'main() → dfsStack(G8, 1)',
      subtitle: 'Sekarang jalankan DFS dengan Stack pada graf yang sama! Bandingkan urutannya dengan BFS tadi!',
      scene: makeG8Scene({}, null, [], 'stack', [], [])
    });

    dfsTrace.forEach((t, idx) => {
      if (t.tok) addConsole('dfs', 'DFS-Stk : ', t.tok);
      pushStep({
        ...SEC_DFS,
        file: 'graph.cpp',
        line: t.line,
        callStack: `dfsStack → langkah ${idx + 1}`,
        subtitle: t.sub,
        scene: makeG8Scene(t.st, t.active, t.edges, 'stack', t.s, t.vis),
        highlightConsoleId: t.tok ? 'dfs' : null
      });
    });

    // ==================== 5. TOPOLOGICAL SORT QUEUE (DAG v1..v7, SLIDE 08_4) ====================
    const SEC_TS = { sectionId: 'topsort', sectionLabel: '05. Topological Sort Queue (DAG v1..v7)', badge: { icon: '📋', label: 'Topological Sort', tone: 'teal' } };

    function makeDagScene(indeg, topnum, doneSet, activeId, removedEdges, highlightEdges, queueItems, order) {
      return {
        directed: true,
        isDag: true,
        title: 'Topological Sort Queue (Kahn) — Slide 08_4 hal. 15 & 24',
        nodes: DAG_NODES.map((n) => ({
          ...n,
          status: doneSet.has(n.id) ? 2 : (queueItems.includes(n.id) ? 1 : 0),
          active: n.id === activeId,
          indegree: indeg[n.id],
          topnum: topnum[n.id] || null
        })),
        edges: DAG_EDGES.map(([u, v]) => {
          const key = u + '-' + v;
          let state = 'normal';
          if (highlightEdges.includes(key)) state = 'active';
          else if (removedEdges.has(key)) state = 'dimmed';
          return { u, v, state };
        }),
        container: {
          type: 'queue',
          label: 'Queue In-Degree 0 (Special Box)',
          items: queueItems.slice(),
          warning: ''
        },
        visited: order.slice()
      };
    }

    const indeg = { v1: 0, v2: 1, v3: 2, v4: 3, v5: 1, v6: 3, v7: 2 };
    const topnum = {};
    const done = new Set();
    const removed = new Set();
    let order = [];

    pushStep({
      ...SEC_TS,
      file: 'main.cpp',
      line: L.main.ts,
      callStack: 'main() → topSortQueue(DAG7)',
      subtitle: 'Terakhir: Topological Sort dengan Queue pada DAG v1..v7 (Slide 08_4 hal. 14–24)! Lihat badge "in:..." di atas tiap simpul yang menunjukkan jumlah panah masuk!',
      scene: makeDagScene(indeg, topnum, done, null, removed, [], [], order)
    });

    pushStep({
      ...SEC_TS,
      file: 'graph.cpp',
      line: L.cpp.tsInitQ,
      callStack: 'Init Queue → hanya v1 yang indegree == 0!',
      subtitle: 'Loop awal mencari semua simpul dengan indegree == 0. Hanya v1 yang tidak punya prasyarat (in:0), jadi v1 masuk Queue!',
      scene: makeDagScene(indeg, topnum, done, 'v1', removed, [], ['v1'], order)
    });

    const tsSteps = [
      { v: 'v1', nbrs: ['v2', 'v3', 'v4'], qAfter: ['v2'], msg: 'Dequeue v1 (topnum=1)! Panah dari v1 dihapus → indegree v2(1→0!), v3(2→1), v4(3→2). Karena v2 jadi 0, enqueue v2!' },
      { v: 'v2', nbrs: ['v4', 'v5'], qAfter: ['v5'], msg: 'Dequeue v2 (topnum=2)! Hapus panah v2 → indegree v4(2→1), v5(1→0!). Karena v5 jadi 0, enqueue v5!' },
      { v: 'v5', nbrs: ['v4', 'v7'], qAfter: ['v4'], msg: 'Dequeue v5 (topnum=3)! Hapus panah v5 → indegree v4(1→0!), v7(2→1). Karena v4 jadi 0, enqueue v4!' },
      { v: 'v4', nbrs: ['v3', 'v6', 'v7'], qAfter: ['v3', 'v7'], msg: 'Dequeue v4 (topnum=4)! Hapus 3 panah v4 → indegree v3(1→0!), v6(3→2), v7(1→0!). Keduanya (v3 & v7) masuk Queue!' },
      { v: 'v3', nbrs: ['v6'], qAfter: ['v7'], msg: 'Dequeue v3 (topnum=5)! Hapus panah v3→v6 → indegree v6(2→1). Belum 0, jadi v6 masih menunggu!' },
      { v: 'v7', nbrs: ['v6'], qAfter: ['v6'], msg: 'Dequeue v7 (topnum=6)! Hapus panah v7→v6 → indegree v6(1→0!). Akhirnya v6 bebas prasyarat → enqueue v6!' },
      { v: 'v6', nbrs: [], qAfter: [], msg: 'Dequeue v6 (topnum=7)! Queue kosong! Semua 7 simpul selesai diurutkan!' }
    ];

    tsSteps.forEach((st, idx) => {
      const hlEdges = st.nbrs.map((w) => `${st.v}-${w}`);
      done.add(st.v);
      topnum[st.v] = idx + 1;
      order.push(st.v);
      st.nbrs.forEach((w) => {
        indeg[w]--;
        removed.add(`${st.v}-${w}`);
      });
      addConsole('ts', 'TopSort : ', st.v);
      pushStep({
        ...SEC_TS,
        file: 'graph.cpp',
        line: st.nbrs.length ? L.cpp.tsDec : L.cpp.tsTopNum,
        callStack: `Dequeue ${st.v} → topnum = ${idx + 1} (${idx + 1}/7)`,
        subtitle: st.msg,
        scene: makeDagScene(indeg, topnum, done, st.v, removed, hlEdges, st.qAfter, order),
        highlightConsoleId: 'ts'
      });
    });

    pushStep({
      sectionId: 'finish',
      sectionLabel: 'Selesai — Ringkasan Graph',
      badge: { icon: '🎉', label: 'Selesai!', tone: 'emerald' },
      file: 'main.cpp',
      line: L.main.ret0,
      callStack: 'counter == 7 == |V| → Valid DAG (No Cycle!)',
      subtitle: 'Sempurna! counter == 7 == |V| artinya TIDAK ADA CYCLE! Hasil Topological Sort: v1 → v2 → v5 → v4 → v3 → v7 → v6 persis Slide 08_4! Kamu siap taklukkan UAS Graph!',
      scene: makeDagScene(indeg, topnum, done, null, removed, [], [], order),
      duration: 2400
    });

    return { steps, sections };
  }

  return {
    FILES,
    buildTimeline
  };
})();
