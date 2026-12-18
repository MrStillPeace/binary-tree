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
      subtitle: 'Header ADT Graph, Queue & Stack (Code::Blocks)',
      lines: [
        '// [FILE: graph.h] - Header ADT Graph (Hanya #include <iostream>)',
        '#ifndef GRAPH_H_INCLUDED',
        '#define GRAPH_H_INCLUDED',
        '#include <iostream>',
        'using namespace std;',
        '#define Nil NULL',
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
        '};',
        '',
        '// ADT Queue & Stack Manual (Modul 7 & 8 — Tanpa <queue>/<stack>)',
        'struct Queue { int info[50]; int head, tail; };',
        'struct Stack { int info[50]; int top; };',
        '',
        '// Prototipe Primitif Queue, Stack & Graph (Wajib di .h)',
        'void createQueue(Queue &Q);',
        'bool isEmptyQueue(Queue Q);',
        'void enqueue(Queue &Q, int x);',
        'int dequeue(Queue &Q);',
        'void createStack(Stack &S);',
        'bool isEmptyStack(Stack S);',
        'void push(Stack &S, int x);',
        'int pop(Stack &S);',
        'void init(Graph &G);',
        'void bfs2Status(Graph &G, int s);',
        'void bfs3Status(Graph &G, int s);',
        'void dfsStack(Graph &G, int s);',
        'void topSortQueue(Graph &G);',
        '',
        '#endif // GRAPH_H_INCLUDED'
      ]
    },

    'graph.cpp': {
      id: 'graph.cpp',
      label: 'graph.cpp',
      subtitle: 'Queue/Stack Manual, BFS, DFS & TopSort',
      lines: [
        '// [FILE: graph.cpp] - Realisasi Primitif Graph (Code::Blocks)',
        '#include "graph.h"',
        '',
        '// --- Primitif Queue & Stack Manual (Modul 7 & 8) ---',
        'void createQueue(Queue &Q) { Q.head = -1; Q.tail = -1; }',
        'bool isEmptyQueue(Queue Q) { return Q.head == -1; }',
        'void enqueue(Queue &Q, int x) {',
        '    if (Q.head == -1) Q.head = 0;',
        '    Q.info[++Q.tail] = x;',
        '}',
        'int dequeue(Queue &Q) {',
        '    int x = Q.info[Q.head];',
        '    if (Q.head == Q.tail) { Q.head = -1; Q.tail = -1; }',
        '    else Q.head++;',
        '    return x;',
        '}',
        'void createStack(Stack &S) { S.top = -1; }',
        'bool isEmptyStack(Stack S) { return S.top == -1; }',
        'void push(Stack &S, int x) { S.info[++S.top] = x; }',
        'int pop(Stack &S) { return S.info[S.top--]; }',
        '',
        '// 1. BFS 2-Status (Slide 35-37) — Rentan duplikat di Queue!',
        'void bfs2Status(Graph &G, int s) {',
        '    init(G); // semua status = 0 (UNVISITED)',
        '    Queue Q; createQueue(Q); enqueue(Q, s);',
        '    while (!isEmptyQueue(Q)) {',
        '        int u = dequeue(Q);',
        '        if (G.V[u].status == 0) {',
        '            G.V[u].status = 1; // VISITED',
        '            cout << u << " ";',
        '            for (Neighbor *e = G.V[u].ptrN; e != Nil; e = e->ptrN) {',
        '                int v = e->ptrV->id;',
        '                if (G.V[v].status == 0) enqueue(Q, v);',
        '            }',
        '        }',
        '    }',
        '}',
        '',
        '// 2. BFS 3-Status Optimasi (Slide 55-56) — Bebas Duplikat!',
        'void bfs3Status(Graph &G, int s) {',
        '    init(G); G.V[s].status = 1; // INPROCESS saat masuk',
        '    Queue Q; createQueue(Q); enqueue(Q, s);',
        '    while (!isEmptyQueue(Q)) {',
        '        int u = dequeue(Q);',
        '        for (Neighbor *e = G.V[u].ptrN; e != Nil; e = e->ptrN) {',
        '            int v = e->ptrV->id;',
        '            if (G.V[v].status == 0) {',
        '                G.V[v].status = 1; // Tandai INPROCESS!',
        '                enqueue(Q, v);',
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
        '    Stack S; createStack(S); push(S, s);',
        '    while (!isEmptyStack(S)) {',
        '        int u = pop(S);',
        '        if (G.V[u].status == 0) {',
        '            G.V[u].status = 1; // VISITED',
        '            cout << u << " ";',
        '            for (Neighbor *e = G.V[u].ptrN; e != Nil; e = e->ptrN) {',
        '                int v = e->ptrV->id;',
        '                if (G.V[v].status == 0) push(S, v);',
        '            }',
        '        }',
        '    }',
        '}',
        '',
        '// 4. Topological Sort dengan Queue (Slide 08_4 hal. 23)',
        'void topSortQueue(Graph &G) {',
        '    Queue Q; createQueue(Q); int counter = 0;',
        '    for (int v = 1; v <= G.numV; v++)',
        '        if (G.V[v].indegree == 0) enqueue(Q, v);',
        '    while (!isEmptyQueue(Q)) {',
        '        int v = dequeue(Q);',
        '        G.V[v].topnum = ++counter;',
        '        cout << "v" << v << " ";',
        '        for (Neighbor *e = G.V[v].ptrN; e != Nil; e = e->ptrN) {',
        '            int w = e->ptrV->id;',
        '            G.V[w].indegree--;',
        '            if (G.V[w].indegree == 0) enqueue(Q, w);',
        '        }',
        '    }',
        '    if (counter != G.numV) cout << "Cycle found.";',
        '}'
      ]
    },

    'main.cpp': {
      id: 'main.cpp',
      label: 'main.cpp',
      subtitle: 'Driver Graph (Code::Blocks)',
      lines: [
        '// [FILE: main.cpp] - Driver Demo Graph Studio (Code::Blocks)',
        '#include <iostream>',
        '#include "graph.h"',
        'using namespace std;',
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

  function findLine(fileId, needle, startLine) {
    const lines = FILES[fileId].lines;
    const from = Math.max(0, (startLine || 1) - 1);
    for (let i = from; i < lines.length; i++) {
      if (lines[i].includes(needle)) return i + 1;
    }
    throw new Error('Line not found in ' + fileId + ': ' + needle);
  }

  const L_B2_SIG = findLine('graph.cpp', 'void bfs2Status(');
  const L_B3_SIG = findLine('graph.cpp', 'void bfs3Status(');
  const L_DFS_SIG = findLine('graph.cpp', 'void dfsStack(');
  const L_TS_SIG = findLine('graph.cpp', 'void topSortQueue(');

  const L = {
    h: {
      top: findLine('graph.h', '// [FILE: graph.h]'),
      nbr: findLine('graph.h', 'struct Neighbor {'),
      vtx: findLine('graph.h', 'struct Vertex {'),
      grp: findLine('graph.h', 'struct Graph {')
    },
    cpp: {
      b2Sig: L_B2_SIG,
      b2Init: findLine('graph.cpp', 'init(G);', L_B2_SIG),
      b2PushS: findLine('graph.cpp', 'Queue Q; createQueue(Q); enqueue(Q, s);', L_B2_SIG),
      b2While: findLine('graph.cpp', 'while (!isEmptyQueue(Q))', L_B2_SIG),
      b2Pop: findLine('graph.cpp', 'int u = dequeue(Q);', L_B2_SIG),
      b2IfU: findLine('graph.cpp', 'if (G.V[u].status == 0)', L_B2_SIG),
      b2Visit: findLine('graph.cpp', 'G.V[u].status = 1; // VISITED', L_B2_SIG),
      b2Cout: findLine('graph.cpp', 'cout << u << " ";', L_B2_SIG),
      b2For: findLine('graph.cpp', 'for (Neighbor *e = G.V[u].ptrN; e != Nil; e = e->ptrN)', L_B2_SIG),
      b2PushV: findLine('graph.cpp', 'if (G.V[v].status == 0) enqueue(Q, v);', L_B2_SIG),

      b3Sig: L_B3_SIG,
      b3Init: findLine('graph.cpp', 'init(G); G.V[s].status = 1;', L_B3_SIG),
      b3PushS: findLine('graph.cpp', 'Queue Q; createQueue(Q); enqueue(Q, s);', L_B3_SIG),
      b3While: findLine('graph.cpp', 'while (!isEmptyQueue(Q))', L_B3_SIG),
      b3Pop: findLine('graph.cpp', 'int u = dequeue(Q);', L_B3_SIG),
      b3For: findLine('graph.cpp', 'for (Neighbor *e = G.V[u].ptrN; e != Nil; e = e->ptrN)', L_B3_SIG),
      b3IfV: findLine('graph.cpp', 'if (G.V[v].status == 0)', L_B3_SIG),
      b3Mark1: findLine('graph.cpp', 'G.V[v].status = 1; // Tandai INPROCESS!', L_B3_SIG),
      b3PushV: findLine('graph.cpp', 'enqueue(Q, v);', L_B3_SIG + 3),
      b3Mark2: findLine('graph.cpp', 'G.V[u].status = 2; // PROCESSED', L_B3_SIG),
      b3Cout: findLine('graph.cpp', 'cout << u << " ";', L_B3_SIG),

      dfsSig: L_DFS_SIG,
      dfsInit: findLine('graph.cpp', 'init(G);', L_DFS_SIG),
      dfsPushS: findLine('graph.cpp', 'Stack S; createStack(S); push(S, s);', L_DFS_SIG),
      dfsWhile: findLine('graph.cpp', 'while (!isEmptyStack(S))', L_DFS_SIG),
      dfsPop: findLine('graph.cpp', 'int u = pop(S);', L_DFS_SIG),
      dfsIfU: findLine('graph.cpp', 'if (G.V[u].status == 0)', L_DFS_SIG),
      dfsVisit: findLine('graph.cpp', 'G.V[u].status = 1; // VISITED', L_DFS_SIG),
      dfsCout: findLine('graph.cpp', 'cout << u << " ";', L_DFS_SIG),
      dfsFor: findLine('graph.cpp', 'for (Neighbor *e = G.V[u].ptrN; e != Nil; e = e->ptrN)', L_DFS_SIG),
      dfsPushV: findLine('graph.cpp', 'if (G.V[v].status == 0) push(S, v);', L_DFS_SIG),

      tsSig: L_TS_SIG,
      tsDecl: findLine('graph.cpp', 'Queue Q; createQueue(Q); int counter = 0;', L_TS_SIG),
      tsInitFor: findLine('graph.cpp', 'for (int v = 1; v <= G.numV; v++)', L_TS_SIG),
      tsInitQ: findLine('graph.cpp', 'if (G.V[v].indegree == 0) enqueue(Q, v);', L_TS_SIG),
      tsWhile: findLine('graph.cpp', 'while (!isEmptyQueue(Q))', L_TS_SIG),
      tsPop: findLine('graph.cpp', 'int v = dequeue(Q);', L_TS_SIG),
      tsTopNum: findLine('graph.cpp', 'G.V[v].topnum = ++counter;', L_TS_SIG),
      tsCout: findLine('graph.cpp', 'cout << "v" << v << " ";', L_TS_SIG),
      tsForW: findLine('graph.cpp', 'for (Neighbor *e = G.V[v].ptrN; e != Nil; e = e->ptrN)', L_TS_SIG),
      tsDec: findLine('graph.cpp', 'G.V[w].indegree--;', L_TS_SIG),
      tsPushW: findLine('graph.cpp', 'if (G.V[w].indegree == 0) enqueue(Q, w);', L_TS_SIG),
      tsCheck: findLine('graph.cpp', 'if (counter != G.numV)', L_TS_SIG)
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

    const b2Plan = [
      { u: '1', push: ['2', '3'], edges: [['1', '2'], ['1', '3']], warn: 'Mode: 2-Status (0/1)', note: 'Tetangga 1 yang belum visited (2 & 3) masuk ke belakang Queue.' },
      { u: '2', push: ['4', '5'], edges: [['2', '4'], ['2', '5']], warn: 'Mode: 2-Status (0/1)', note: 'Tetangga 2 yang belum visited (4 & 5) masuk Queue.' },
      { u: '3', push: ['6', '7'], edges: [['3', '6'], ['3', '7']], warn: 'Mode: 2-Status (0/1)', note: 'Tetangga 3 (6 & 7) masuk Queue. Seluruh Level 2 siap antre!' },
      { u: '4', push: ['8'],      edges: [['4', '8']],            warn: 'Mode: 2-Status (0/1)', note: 'Enqueue 8 (ke-1). Karena 8 belum di-dequeue, status 8 masih 0!' },
      { u: '5', push: ['8'],      edges: [['5', '8']],            warn: '⚠️ Duplikat 8 mulai muncul!', note: 'Cek tetangga 8: statusnya masih 0, jadi 8 MASUK QUEUE LAGI (2x)!' },
      { u: '6', push: ['8'],      edges: [['6', '8']],            warn: '⚠️ 8 sudah masuk 3 kali!', note: 'Cek 8: masih 0, masuk Queue ke-3 kalinya!' },
      { u: '7', push: ['8'],      edges: [['7', '8']],            warn: '🚨 Persis Slide 37: Q = [8, 8, 8, 8]!', note: 'Cek 8: masih 0 → masuk Queue ke-4 kalinya! Q = [8, 8, 8, 8]!' },
      { u: '8', push: [],         edges: [],                      warn: '⚠️ Masih ada 3 sisa 8 sia-sia!', note: 'Semua tetangga 8 sudah visited, tapi masih ada 3 duplikat "8" di Queue!' }
    ];

    pushStep({
      ...SEC_B2,
      file: 'main.cpp',
      line: L.main.b2,
      callStack: 'main() → bfs2Status(G8, 1)',
      subtitle: 'Sekarang kita jalankan BFS versi 2-Status (Slide 35–37) pada Graf 1..8! Kita telusuri baris demi baris!',
      scene: makeG8Scene({}, null, [], 'queue', [], [], 'Mode: 2-Status (0/1)'),
      duration: 1100
    });

    pushStep({
      ...SEC_B2,
      file: 'graph.cpp',
      line: L.cpp.b2Sig,
      callStack: 'bfs2Status(G8, s=1)',
      subtitle: 'Masuk ke fungsi bfs2Status di graph.cpp dengan simpul awal s = 1.',
      scene: makeG8Scene({}, null, [], 'queue', [], [], 'Mode: 2-Status (0/1)'),
      duration: 850
    });

    pushStep({
      ...SEC_B2,
      file: 'graph.cpp',
      line: L.cpp.b2Init,
      callStack: 'init(G) → semua status = 0',
      subtitle: 'Baris 1: inisialisasi semua simpul menjadi status 0 (UNVISITED).',
      scene: makeG8Scene({}, null, [], 'queue', [], [], 'Mode: 2-Status (0/1)'),
      duration: 850
    });

    let b2St = {};
    let b2Q = ['1'];
    let b2Vis = [];
    pushStep({
      ...SEC_B2,
      file: 'graph.cpp',
      line: L.cpp.b2PushS,
      callStack: 'Queue Q; createQueue(Q); enqueue(Q, 1);',
      subtitle: 'Baris 2: buat Queue Q lalu masukkan simpul awal 1. Perhatikan: 1 belum ditandai VISITED sampai nanti di-dequeue!',
      scene: makeG8Scene(b2St, '1', [], 'queue', b2Q, b2Vis, 'Mode: 2-Status (0/1)'),
      duration: 1100
    });

    b2Plan.forEach((step) => {
      const warnNow = step.warn;
      pushStep({
        ...SEC_B2,
        file: 'graph.cpp',
        line: L.cpp.b2While,
        callStack: `while (!isEmptyQueue(Q)) → Q=[${b2Q.join(',')}]`,
        subtitle: `Cek while: Queue tidak kosong (depan = ${b2Q[0]}), lanjut masuk ke dalam loop.`,
        scene: makeG8Scene(b2St, null, [], 'queue', b2Q, b2Vis, warnNow),
        duration: 750
      });

      b2Q = b2Q.slice(1);
      pushStep({
        ...SEC_B2,
        file: 'graph.cpp',
        line: L.cpp.b2Pop,
        callStack: `u = dequeue(Q) → u = ${step.u}`,
        subtitle: `Ambil simpul terdepan Queue: u = ${step.u}, lalu keluarkan dari Q.`,
        scene: makeG8Scene(b2St, step.u, [], 'queue', b2Q, b2Vis, warnNow),
        duration: 850
      });

      pushStep({
        ...SEC_B2,
        file: 'graph.cpp',
        line: L.cpp.b2IfU,
        callStack: `if (G.V[${step.u}].status == 0) → TRUE`,
        subtitle: `Cek if: apakah simpul ${step.u} belum dikunjungi (status == 0)? Benar! Masuk blok if.`,
        scene: makeG8Scene(b2St, step.u, [], 'queue', b2Q, b2Vis, warnNow),
        duration: 800
      });

      b2St = { ...b2St, [step.u]: 2 };
      b2Vis = [...b2Vis, step.u];
      pushStep({
        ...SEC_B2,
        file: 'graph.cpp',
        line: L.cpp.b2Visit,
        callStack: `G.V[${step.u}].status = 1 (VISITED)`,
        subtitle: `Tandai simpul ${step.u} sebagai VISITED (hijau)!`,
        scene: makeG8Scene(b2St, step.u, [], 'queue', b2Q, b2Vis, warnNow),
        duration: 850
      });

      addConsole('bfs2', 'BFS-2St : ', step.u);
      pushStep({
        ...SEC_B2,
        file: 'graph.cpp',
        line: L.cpp.b2Cout,
        callStack: `cout << ${step.u} << " ";`,
        subtitle: `Cetak simpul ${step.u} ke Output Console!`,
        scene: makeG8Scene(b2St, step.u, [], 'queue', b2Q, b2Vis, warnNow),
        highlightConsoleId: 'bfs2',
        duration: 850
      });

      if (step.push.length > 0) {
        pushStep({
          ...SEC_B2,
          file: 'graph.cpp',
          line: L.cpp.b2For,
          callStack: `for (e = G.V[${step.u}].ptrN; e != Nil) → [${step.push.join(', ')}]`,
          subtitle: `Periksa tetangga dari simpul ${step.u} yang terhubung oleh garis aktif.`,
          scene: makeG8Scene(b2St, step.u, step.edges, 'queue', b2Q, b2Vis, warnNow),
          duration: 800
        });

        b2Q = [...b2Q, ...step.push];
        pushStep({
          ...SEC_B2,
          file: 'graph.cpp',
          line: L.cpp.b2PushV,
          callStack: `enqueue(Q, ${step.push.join(', ')}) → Q=[${b2Q.join(',')}]`,
          subtitle: step.note,
          scene: makeG8Scene(b2St, step.u, step.edges, 'queue', b2Q, b2Vis, warnNow),
          duration: 1100
        });
      }
    });

    // Buang 3 duplikat '8' secara baris demi baris!
    for (let dup = 1; dup <= 3; dup++) {
      b2Q = b2Q.slice(1);
      pushStep({
        ...SEC_B2,
        file: 'graph.cpp',
        line: L.cpp.b2Pop,
        callStack: `Duplikat #${dup}: u = dequeue(Q) → 8`,
        subtitle: `Dequeue duplikat "8" ke-${dup} dari Queue (sisa Q = [${b2Q.join(',') || 'kosong'}]).`,
        scene: makeG8Scene(b2St, '8', [], 'queue', b2Q, b2Vis, `⚠️ Buang duplikat 8 (#${dup}/3)`),
        duration: 750
      });
      pushStep({
        ...SEC_B2,
        file: 'graph.cpp',
        line: L.cpp.b2IfU,
        callStack: 'if (G.V[8].status == 0) → FALSE (skip!)',
        subtitle: `Cek if: status simpul 8 sudah 1 (VISITED)! Jadi iterasi ini terbuang percuma (dilewati).`,
        scene: makeG8Scene(b2St, '8', [], 'queue', b2Q, b2Vis, dup === 3 ? 'Selesai (3 iterasi terbuang!)' : `⚠️ Buang duplikat 8 (#${dup}/3)`),
        duration: 800
      });
    }

    // ==================== 3. BFS 3-STATUS OPTIMASI (SLIDE 55-56) ====================
    const SEC_B3 = { sectionId: 'bfs3', sectionLabel: '03. BFS 3-Status Optimasi (Bebas Duplikat!)', badge: { icon: '✨', label: 'BFS 3-Status', tone: 'emerald' } };

    const b3Plan = [
      { u: '1', push: ['2', '3'], edges: [['1', '2'], ['1', '3']], note: 'Tetangga 2 & 3 langsung ditandai KUNING (1) SEBELUM masuk Queue!' },
      { u: '2', push: ['4', '5'], edges: [['2', '4'], ['2', '5']], note: 'Tetangga 4 & 5 ditandai KUNING (1) lalu masuk Queue!' },
      { u: '3', push: ['6', '7'], edges: [['3', '6'], ['3', '7']], note: 'Tetangga 6 & 7 ditandai KUNING (1) lalu masuk Queue!' },
      { u: '4', push: ['8'],      edges: [['4', '8']],            note: 'INI KUNCINYA! Saat 4 menemukan 8, simpul 8 LANGSUNG ditandai KUNING (Status 1) lalu masuk Queue!' },
      { u: '5', push: [],         edges: [['5', '8']],            note: 'Cek tetangga 8: sudah KUNING (status != 0) → SKIP! Tidak masuk Queue lagi!' },
      { u: '6', push: [],         edges: [['6', '8']],            note: 'Cek tetangga 8: sudah KUNING → SKIP! Queue tetap bersih tanpa duplikat!' },
      { u: '7', push: [],         edges: [['7', '8']],            note: 'Cek tetangga 8: sudah KUNING → SKIP! Queue tinggal [8] saja!' },
      { u: '8', push: [],         edges: [],                      note: 'Semua tetangga 8 sudah selesai → Queue langsung KOSONG! Hemat 3 iterasi!' }
    ];

    pushStep({
      ...SEC_B3,
      file: 'main.cpp',
      line: L.main.b3,
      callStack: 'main() → bfs3Status(G8, 1)',
      subtitle: 'Sekarang bandingkan dengan BFS 3-Status (Slide 51–57)! Abu = 0, Kuning = 1 (INPROCESS di Queue), Hijau = 2 (PROCESSED)!',
      scene: makeG8Scene({}, null, [], 'queue', [], [], ''),
      duration: 1100
    });

    pushStep({
      ...SEC_B3,
      file: 'graph.cpp',
      line: L.cpp.b3Sig,
      callStack: 'bfs3Status(G8, s=1)',
      subtitle: 'Masuk ke bfs3Status di graph.cpp — lihat bedanya baris demi baris!',
      scene: makeG8Scene({}, null, [], 'queue', [], [], ''),
      duration: 850
    });

    let b3St = { 1: 1 };
    let b3Q = [];
    let b3Vis = [];
    pushStep({
      ...SEC_B3,
      file: 'graph.cpp',
      line: L.cpp.b3Init,
      callStack: 'init(G); G.V[1].status = 1 (INPROCESS)',
      subtitle: 'Baris 1: inisialisasi graf lalu LANGSUNG tandai simpul awal 1 menjadi KUNING (status = 1 / INPROCESS)!',
      scene: makeG8Scene(b3St, '1', [], 'queue', b3Q, b3Vis, ''),
      duration: 1000
    });

    b3Q = ['1'];
    pushStep({
      ...SEC_B3,
      file: 'graph.cpp',
      line: L.cpp.b3PushS,
      callStack: 'Queue Q; createQueue(Q); enqueue(Q, 1);',
      subtitle: 'Baris 2: masukkan simpul 1 ke dalam Queue Q.',
      scene: makeG8Scene(b3St, '1', [], 'queue', b3Q, b3Vis, ''),
      duration: 900
    });

    b3Plan.forEach((step) => {
      pushStep({
        ...SEC_B3,
        file: 'graph.cpp',
        line: L.cpp.b3While,
        callStack: `while (!isEmptyQueue(Q)) → Q=[${b3Q.join(',')}]`,
        subtitle: `Cek while: Queue tidak kosong (depan = ${b3Q[0]}), masuk loop.`,
        scene: makeG8Scene(b3St, null, [], 'queue', b3Q, b3Vis, ''),
        duration: 700
      });

      b3Q = b3Q.slice(1);
      pushStep({
        ...SEC_B3,
        file: 'graph.cpp',
        line: L.cpp.b3Pop,
        callStack: `u = dequeue(Q) → u = ${step.u}`,
        subtitle: `Dequeue simpul u = ${step.u} dari depan Queue.`,
        scene: makeG8Scene(b3St, step.u, [], 'queue', b3Q, b3Vis, ''),
        duration: 800
      });

      if (step.edges.length > 0) {
        pushStep({
          ...SEC_B3,
          file: 'graph.cpp',
          line: L.cpp.b3For,
          callStack: `for (e = G.V[${step.u}].ptrN; e != Nil)`,
          subtitle: `Periksa setiap tetangga dari simpul ${step.u}.`,
          scene: makeG8Scene(b3St, step.u, step.edges, 'queue', b3Q, b3Vis, ''),
          duration: 750
        });

        pushStep({
          ...SEC_B3,
          file: 'graph.cpp',
          line: L.cpp.b3IfV,
          callStack: step.push.length ? `if (status == 0) → TRUE (${step.push.join(',')})` : `if (status == 0) → FALSE (sudah kuning/hijau!)`,
          subtitle: step.push.length
            ? `Cek if: tetangga ${step.push.join(' & ')} masih berstatus 0 (belum masuk Queue)!`
            : step.note,
          scene: makeG8Scene(b3St, step.u, step.edges, 'queue', b3Q, b3Vis, ''),
          duration: 900
        });

        if (step.push.length > 0) {
          step.push.forEach((v) => { b3St = { ...b3St, [v]: 1 }; });
          pushStep({
            ...SEC_B3,
            file: 'graph.cpp',
            line: L.cpp.b3Mark1,
            callStack: `G.V[${step.push.join(',')}].status = 1 (KUNING)`,
            subtitle: step.note,
            scene: makeG8Scene(b3St, step.u, step.edges, 'queue', b3Q, b3Vis, ''),
            duration: 950
          });

          b3Q = [...b3Q, ...step.push];
          pushStep({
            ...SEC_B3,
            file: 'graph.cpp',
            line: L.cpp.b3PushV,
            callStack: `enqueue(Q, ${step.push.join(',')}) → Q=[${b3Q.join(',')}]`,
            subtitle: `Masukkan ${step.push.join(' & ')} ke belakang Queue Q.`,
            scene: makeG8Scene(b3St, step.u, step.edges, 'queue', b3Q, b3Vis, ''),
            duration: 850
          });
        }
      }

      b3St = { ...b3St, [step.u]: 2 };
      b3Vis = [...b3Vis, step.u];
      pushStep({
        ...SEC_B3,
        file: 'graph.cpp',
        line: L.cpp.b3Mark2,
        callStack: `G.V[${step.u}].status = 2 (PROCESSED)`,
        subtitle: `Semua tetangga ${step.u} beres dicek! Tandai simpul ${step.u} menjadi HIJAU (status = 2 / PROCESSED).`,
        scene: makeG8Scene(b3St, step.u, [], 'queue', b3Q, b3Vis, ''),
        duration: 850
      });

      addConsole('bfs3', 'BFS-3St : ', step.u);
      pushStep({
        ...SEC_B3,
        file: 'graph.cpp',
        line: L.cpp.b3Cout,
        callStack: `cout << ${step.u} << " ";`,
        subtitle: `Cetak simpul ${step.u} ke Output Console!`,
        scene: makeG8Scene(b3St, step.u, [], 'queue', b3Q, b3Vis, ''),
        highlightConsoleId: 'bfs3',
        duration: 850
      });
    });

    // ==================== 4. DFS DENGAN STACK (GRAF 1-8, SLIDE 44) ====================
    const SEC_DFS = { sectionId: 'dfs', sectionLabel: '04. DFS dengan Stack (Slide 44)', badge: { icon: '🤿', label: 'DFS Stack', tone: 'violet' } };

    const dfsPlan = [
      { u: '1', push: ['3', '2'], edges: [['1', '2'], ['1', '3']], note: 'Push tetangga 3 lalu 2 → TOP Stack sekarang adalah 2.' },
      { u: '2', push: ['5', '4'], edges: [['2', '4'], ['2', '5']], note: 'Push tetangga 5 lalu 4 → DFS langsung menyelam dalam ke 4!' },
      { u: '4', push: ['8'],      edges: [['4', '8']],            note: 'Push tetangga 8 → DFS menukik tajam langsung ke simpul terdalam 8!' },
      { u: '8', push: ['7', '6', '5'], edges: [['8', '5'], ['8', '6'], ['8', '7']], note: 'Push tetangga belum visited: 7, 6, 5! Sekarang 5 di puncak Stack.' },
      { u: '5', push: [],         edges: [['8', '5']],            note: 'Semua tetangga 5 (2 dan 8) sudah visited, tidak ada yang di-push.' },
      { u: '6', push: ['3'],      edges: [['6', '3']],            note: 'Tetangga 3 belum visited → push 3 ke puncak Stack!' },
      { u: '3', push: ['7'],      edges: [['3', '7']],            note: 'Tetangga 7 belum visited → push 7 ke puncak Stack!' },
      { u: '7', push: [],         edges: [['3', '7']],            note: 'Semua tetangga 7 sudah visited. Sisa [3, 5, 7] di Stack akan dilewati!' }
    ];

    pushStep({
      ...SEC_DFS,
      file: 'main.cpp',
      line: L.main.dfs,
      callStack: 'main() → dfsStack(G8, 1)',
      subtitle: 'Sekarang jalankan DFS dengan Stack pada graf yang sama! Bedanya wadahnya sekarang STACK (LIFO — keluar dari kanan)!',
      scene: makeG8Scene({}, null, [], 'stack', [], []),
      duration: 1100
    });

    pushStep({
      ...SEC_DFS,
      file: 'graph.cpp',
      line: L.cpp.dfsSig,
      callStack: 'dfsStack(G8, s=1)',
      subtitle: 'Masuk ke fungsi dfsStack di graph.cpp dengan simpul awal s = 1.',
      scene: makeG8Scene({}, null, [], 'stack', [], []),
      duration: 850
    });

    pushStep({
      ...SEC_DFS,
      file: 'graph.cpp',
      line: L.cpp.dfsInit,
      callStack: 'init(G) → semua status = 0',
      subtitle: 'Baris 1: reset semua status simpul menjadi 0 (UNVISITED).',
      scene: makeG8Scene({}, null, [], 'stack', [], []),
      duration: 850
    });

    let dfsSt = {};
    let dfsS = ['1'];
    let dfsVis = [];
    pushStep({
      ...SEC_DFS,
      file: 'graph.cpp',
      line: L.cpp.dfsPushS,
      callStack: 'Stack S; createStack(S); push(S, 1);',
      subtitle: 'Baris 2: buat Stack S lalu push simpul awal 1 ke puncak Stack.',
      scene: makeG8Scene(dfsSt, '1', [], 'stack', dfsS, dfsVis),
      duration: 950
    });

    dfsPlan.forEach((step) => {
      pushStep({
        ...SEC_DFS,
        file: 'graph.cpp',
        line: L.cpp.dfsWhile,
        callStack: `while (!isEmptyStack(S)) → TOP = ${dfsS[dfsS.length - 1]}`,
        subtitle: `Cek while: Stack tidak kosong (puncak TOP = ${dfsS[dfsS.length - 1]}), lanjut masuk loop.`,
        scene: makeG8Scene(dfsSt, null, [], 'stack', dfsS, dfsVis),
        duration: 700
      });

      dfsS = dfsS.slice(0, -1);
      pushStep({
        ...SEC_DFS,
        file: 'graph.cpp',
        line: L.cpp.dfsPop,
        callStack: `u = pop(S) → u = ${step.u}`,
        subtitle: `Pop simpul puncak Stack (LIFO): u = ${step.u}.`,
        scene: makeG8Scene(dfsSt, step.u, [], 'stack', dfsS, dfsVis),
        duration: 800
      });

      pushStep({
        ...SEC_DFS,
        file: 'graph.cpp',
        line: L.cpp.dfsIfU,
        callStack: `if (G.V[${step.u}].status == 0) → TRUE`,
        subtitle: `Cek if: simpul ${step.u} belum dikunjungi (status == 0) → masuk blok if!`,
        scene: makeG8Scene(dfsSt, step.u, [], 'stack', dfsS, dfsVis),
        duration: 750
      });

      dfsSt = { ...dfsSt, [step.u]: 2 };
      dfsVis = [...dfsVis, step.u];
      pushStep({
        ...SEC_DFS,
        file: 'graph.cpp',
        line: L.cpp.dfsVisit,
        callStack: `G.V[${step.u}].status = 1 (VISITED)`,
        subtitle: `Tandai simpul ${step.u} menjadi VISITED (hijau)!`,
        scene: makeG8Scene(dfsSt, step.u, [], 'stack', dfsS, dfsVis),
        duration: 800
      });

      addConsole('dfs', 'DFS-Stk : ', step.u);
      pushStep({
        ...SEC_DFS,
        file: 'graph.cpp',
        line: L.cpp.dfsCout,
        callStack: `cout << ${step.u} << " ";`,
        subtitle: `Cetak simpul ${step.u} ke Output Console!`,
        scene: makeG8Scene(dfsSt, step.u, [], 'stack', dfsS, dfsVis),
        highlightConsoleId: 'dfs',
        duration: 800
      });

      if (step.push.length > 0) {
        pushStep({
          ...SEC_DFS,
          file: 'graph.cpp',
          line: L.cpp.dfsFor,
          callStack: `for (e = G.V[${step.u}].ptrN; e != Nil)`,
          subtitle: `Periksa tetangga simpul ${step.u} yang belum visited.`,
          scene: makeG8Scene(dfsSt, step.u, step.edges, 'stack', dfsS, dfsVis),
          duration: 750
        });

        dfsS = [...dfsS, ...step.push];
        pushStep({
          ...SEC_DFS,
          file: 'graph.cpp',
          line: L.cpp.dfsPushV,
          callStack: `push(S, ${step.push.join(', ')}) → TOP = ${dfsS[dfsS.length - 1]}`,
          subtitle: step.note,
          scene: makeG8Scene(dfsSt, step.u, step.edges, 'stack', dfsS, dfsVis),
          duration: 1000
        });
      }
    });

    // Sisa Stack yang sudah visited di-pop & dilewati
    while (dfsS.length > 0) {
      const skipped = dfsS[dfsS.length - 1];
      dfsS = dfsS.slice(0, -1);
      pushStep({
        ...SEC_DFS,
        file: 'graph.cpp',
        line: L.cpp.dfsPop,
        callStack: `Pop sisa Stack: u = ${skipped}`,
        subtitle: `Pop sisa simpul ${skipped} dari Stack (sisa Stack = [${dfsS.join(',') || 'kosong'}]).`,
        scene: makeG8Scene(dfsSt, skipped, [], 'stack', dfsS, dfsVis),
        duration: 650
      });
      pushStep({
        ...SEC_DFS,
        file: 'graph.cpp',
        line: L.cpp.dfsIfU,
        callStack: `if (G.V[${skipped}].status == 0) → FALSE (skip!)`,
        subtitle: `Simpul ${skipped} sudah VISITED → dilewati!`,
        scene: makeG8Scene(dfsSt, skipped, [], 'stack', dfsS, dfsVis),
        duration: 700
      });
    }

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
    let tsQ = [];

    pushStep({
      ...SEC_TS,
      file: 'main.cpp',
      line: L.main.ts,
      callStack: 'main() → topSortQueue(DAG7)',
      subtitle: 'Terakhir: Topological Sort dengan Queue pada DAG v1..v7 (Slide 08_4)! Lihat badge "in:..." di atas tiap simpul.',
      scene: makeDagScene(indeg, topnum, done, null, removed, [], tsQ, order),
      duration: 1100
    });

    pushStep({
      ...SEC_TS,
      file: 'graph.cpp',
      line: L.cpp.tsSig,
      callStack: 'topSortQueue(DAG7)',
      subtitle: 'Masuk ke prosedur topSortQueue di graph.cpp.',
      scene: makeDagScene(indeg, topnum, done, null, removed, [], tsQ, order),
      duration: 850
    });

    pushStep({
      ...SEC_TS,
      file: 'graph.cpp',
      line: L.cpp.tsDecl,
      callStack: 'Queue Q; createQueue(Q); int counter = 0;',
      subtitle: 'Siapkan Queue kosong Q (khusus simpul in-degree 0) dan counter = 0.',
      scene: makeDagScene(indeg, topnum, done, null, removed, [], tsQ, order),
      duration: 850
    });

    pushStep({
      ...SEC_TS,
      file: 'graph.cpp',
      line: L.cpp.tsInitFor,
      callStack: 'for (int v = 1; v <= 7; v++)',
      subtitle: 'Loop memeriksa indegree setiap simpul v1 sampai v7 untuk mencari yang belum punya prasyarat (in == 0).',
      scene: makeDagScene(indeg, topnum, done, 'v1', removed, [], tsQ, order),
      duration: 850
    });

    tsQ = ['v1'];
    pushStep({
      ...SEC_TS,
      file: 'graph.cpp',
      line: L.cpp.tsInitQ,
      callStack: 'if (G.V[v1].indegree == 0) enqueue(Q, v1);',
      subtitle: 'Hanya v1 yang memiliki indegree == 0! Masukkan v1 ke dalam Queue Q.',
      scene: makeDagScene(indeg, topnum, done, 'v1', removed, [], tsQ, order),
      duration: 1000
    });

    const tsSteps = [
      { v: 'v1', nbrs: ['v2', 'v3', 'v4'], newlyZero: ['v2'] },
      { v: 'v2', nbrs: ['v4', 'v5'],       newlyZero: ['v5'] },
      { v: 'v5', nbrs: ['v4', 'v7'],       newlyZero: ['v4'] },
      { v: 'v4', nbrs: ['v3', 'v6', 'v7'], newlyZero: ['v3', 'v7'] },
      { v: 'v3', nbrs: ['v6'],             newlyZero: [] },
      { v: 'v7', nbrs: ['v6'],             newlyZero: ['v6'] },
      { v: 'v6', nbrs: [],                 newlyZero: [] }
    ];

    tsSteps.forEach((st, idx) => {
      pushStep({
        ...SEC_TS,
        file: 'graph.cpp',
        line: L.cpp.tsWhile,
        callStack: `while (!isEmptyQueue(Q)) → Q=[${tsQ.join(',')}]`,
        subtitle: `Cek while: Queue masih berisi [${tsQ.join(', ')}], lanjut proses simpul terdepan.`,
        scene: makeDagScene(indeg, topnum, done, null, removed, [], tsQ, order),
        duration: 700
      });

      tsQ = tsQ.slice(1);
      pushStep({
        ...SEC_TS,
        file: 'graph.cpp',
        line: L.cpp.tsPop,
        callStack: `v = dequeue(Q) → v = ${st.v}`,
        subtitle: `Dequeue simpul ${st.v} dari Queue (indegree-nya 0, siap dikerjakan!).`,
        scene: makeDagScene(indeg, topnum, done, st.v, removed, [], tsQ, order),
        duration: 800
      });

      done.add(st.v);
      topnum[st.v] = idx + 1;
      order.push(st.v);
      pushStep({
        ...SEC_TS,
        file: 'graph.cpp',
        line: L.cpp.tsTopNum,
        callStack: `G.V[${st.v}].topnum = ++counter (${idx + 1})`,
        subtitle: `Beri nomor urut topologis: ${st.v}.topnum = ${idx + 1}!`,
        scene: makeDagScene(indeg, topnum, done, st.v, removed, [], tsQ, order),
        duration: 800
      });

      addConsole('ts', 'TopSort : ', st.v);
      pushStep({
        ...SEC_TS,
        file: 'graph.cpp',
        line: L.cpp.tsCout,
        callStack: `cout << "${st.v} ";`,
        subtitle: `Cetak ${st.v} ke Output Console!`,
        scene: makeDagScene(indeg, topnum, done, st.v, removed, [], tsQ, order),
        highlightConsoleId: 'ts',
        duration: 800
      });

      if (st.nbrs.length > 0) {
        const hlEdges = st.nbrs.map((w) => `${st.v}-${w}`);
        pushStep({
          ...SEC_TS,
          file: 'graph.cpp',
          line: L.cpp.tsForW,
          callStack: `for (e = G.V[${st.v}].ptrN; e != Nil) → [${st.nbrs.join(',')}]`,
          subtitle: `Telusuri semua panah keluar dari ${st.v} menuju [${st.nbrs.join(', ')}].`,
          scene: makeDagScene(indeg, topnum, done, st.v, removed, hlEdges, tsQ, order),
          duration: 750
        });

        st.nbrs.forEach((w) => {
          indeg[w]--;
          removed.add(`${st.v}-${w}`);
        });
        pushStep({
          ...SEC_TS,
          file: 'graph.cpp',
          line: L.cpp.tsDec,
          callStack: `indegree[${st.nbrs.join(',')}]--`,
          subtitle: `Hapus panah dari ${st.v} dan kurangi indegree tetangga: ${st.nbrs.map((w) => `${w}→${indeg[w]}`).join(', ')}.`,
          scene: makeDagScene(indeg, topnum, done, st.v, removed, hlEdges, tsQ, order),
          duration: 950
        });

        if (st.newlyZero.length > 0) {
          tsQ = [...tsQ, ...st.newlyZero];
        }
        pushStep({
          ...SEC_TS,
          file: 'graph.cpp',
          line: L.cpp.tsPushW,
          callStack: st.newlyZero.length
            ? `indegree == 0 → enqueue(Q, ${st.newlyZero.join(',')})`
            : 'Belum ada tetangga yang indegree-nya 0',
          subtitle: st.newlyZero.length
            ? `Cek if (indegree == 0): ${st.newlyZero.join(' & ')} sekarang bebas prasyarat (0) → masuk Queue!`
            : `Cek if (indegree == 0): belum ada yang mencapai 0, lanjut ke iterasi berikutnya.`,
          scene: makeDagScene(indeg, topnum, done, st.v, removed, [], tsQ, order),
          duration: 950
        });
      }
    });

    pushStep({
      ...SEC_TS,
      file: 'graph.cpp',
      line: L.cpp.tsCheck,
      callStack: 'if (counter != 7) → FALSE (7 == 7, NO CYCLE!)',
      subtitle: 'Cek akhir: apakah counter (7) != jumlah vertex (7)? Salah! Artinya DAG valid dan TIDAK ADA CYCLE!',
      scene: makeDagScene(indeg, topnum, done, null, removed, [], [], order),
      duration: 1200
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
