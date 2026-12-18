/* ==========================================================================
   timeline.js — Mesin Pembuat Langkah Deterministik (Line-by-Line C++ BST)
   Menghasilkan snapshot lengkap untuk setiap baris kode agar Play, Pause,
   Next, Prev, Reset, dan Lompat ke Fungsi selalu sinkron 100%.
   ========================================================================== */

window.BSTApp = window.BSTApp || {};

(function (App) {
  'use strict';

  const L = App.LINES;

  // Koordinat layout pohon BST pada SVG viewBox 800 x 450
  const LAYOUT = {
    staging: { x: 100, y: 78 },
    slots: {
      'root': { x: 400, y: 92 },
      'L':    { x: 215, y: 198 },
      'R':    { x: 585, y: 198 },
      'LL':   { x: 120, y: 312 },
      'LR':   { x: 310, y: 312 },
      'RL':   { x: 490, y: 312 },
      'RR':   { x: 680, y: 312 },
      'RRR':  { x: 735, y: 396 }
    }
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function buildTimeline() {
    const steps = [];
    const sections = [];
    const seenSections = new Set();

    // State hidup yang terus berevolusi saat kita menyusun timeline
    let nodes = []; // { uid, value, slot, x, y, parentUid, side, isStaging, showNullPtrs, state, dimmed, tag, tagTone }
    let rootUid = null;
    let consoleLines = []; // { id, prefix, tokens: [] }

    function findNode(uid) {
      return nodes.find(n => n.uid === uid);
    }

    function getSubtreeUids(uid) {
      if (!uid) return [];
      const res = [uid];
      const children = nodes.filter(n => n.parentUid === uid && !n.isStaging);
      for (const c of children) {
        res.push(...getSubtreeUids(c.uid));
      }
      return res;
    }

    function clearVisualStates() {
      for (const n of nodes) {
        n.state = 'normal';
        n.dimmed = false;
        n.tag = null;
        n.tagTone = null;
      }
    }

    function ensureConsoleLine(id, prefix) {
      let line = consoleLines.find(l => l.id === id);
      if (!line) {
        line = { id, prefix, tokens: [] };
        consoleLines.push(line);
      }
      return line;
    }

    function pushStep(opts) {
      if (opts.sectionId && !seenSections.has(opts.sectionId)) {
        seenSections.add(opts.sectionId);
        sections.push({
          id: opts.sectionId,
          label: opts.sectionLabel,
          stepIndex: steps.length
        });
      }

      const snapshotNodes = deepClone(nodes);
      // Terapkan override state per-node jika disediakan (tanpa merusak state permanen)
      if (opts.nodeStates) {
        for (const n of snapshotNodes) {
          if (opts.nodeStates[n.uid]) {
            Object.assign(n, opts.nodeStates[n.uid]);
          }
        }
      }
      if (opts.dimUids) {
        const dimSet = new Set(opts.dimUids);
        for (const n of snapshotNodes) {
          if (dimSet.has(n.uid)) n.dimmed = true;
        }
      }
      if (opts.edgeStates) {
        for (const n of snapshotNodes) {
          if (opts.edgeStates[n.uid]) {
            n.edgeState = opts.edgeStates[n.uid];
          }
        }
      }

      const step = {
        index: steps.length,
        sectionId: opts.sectionId,
        sectionLabel: opts.sectionLabel,
        badge: opts.badge || { icon: '💡', label: 'BST', tone: 'blue' },
        file: opts.file,
        line: opts.line,
        callStack: opts.callStack || '',
        subtitle: opts.subtitle,
        duration: opts.duration || 1150,
        mode: opts.mode || 'tree',
        blueprintHighlight: opts.blueprintHighlight || null,
        nodes: snapshotNodes,
        rootPointer: opts.rootPointer !== undefined ? opts.rootPointer : {
          visible: rootUid !== null,
          isNull: rootUid === null,
          targetUid: rootUid,
          label: rootUid === null ? 'root = nullptr' : 'root'
        },
        marker: opts.marker || null,
        bubble: opts.bubble || null,
        nullMiss: opts.nullMiss || null,
        traversalLegend: opts.traversalLegend || null,
        flyToken: opts.flyToken || null,
        flyCopy: opts.flyCopy || null,
        hudCard: opts.hudCard || null,
        heightRuler: opts.heightRuler || null,
        consoleLines: deepClone(consoleLines),
        highlightConsoleId: opts.highlightConsoleId || null
      };

      steps.push(step);
    }

    // =========================================================================
    // BAGIAN 0: INTRO STRUKTUR ADT (tree.h)
    // =========================================================================
    const SEC_ADT = { sectionId: 'adt', sectionLabel: '0. Struktur ADT Node (tree.h)', badge: { icon: '📐', label: 'Cetak Biru ADT', tone: 'indigo' } };

    pushStep({
      ...SEC_ADT,
      file: 'tree.h',
      line: L.h.header,
      callStack: 'file: tree.h',
      mode: 'blueprint',
      blueprintHighlight: 'all',
      subtitle: 'Halo! Sebelum membuat Pohon Pencarian Biner (BST), yuk kenalan dulu dengan "Cetak Biru Kotak Data (Node)" di file tree.h!',
      duration: 1900,
      rootPointer: { visible: false }
    });

    pushStep({
      ...SEC_ADT,
      file: 'tree.h',
      line: L.h.infotype,
      callStack: 'typedef int infotype',
      mode: 'blueprint',
      blueprintHighlight: 'infotype',
      subtitle: 'Baris ini membuat nama panggilan "infotype" untuk tipe angka bulat (int). Jadi setiap isi kotak kita nanti berupa angka!',
      duration: 1700,
      rootPointer: { visible: false }
    });

    pushStep({
      ...SEC_ADT,
      file: 'tree.h',
      line: L.h.adrNode,
      callStack: 'typedef struct Node *adrNode',
      mode: 'blueprint',
      blueprintHighlight: 'adrNode',
      subtitle: '"adrNode" adalah penunjuk alamat (pointer) seperti panah yang menunjuk ke sebuah kotak Node di memori komputer.',
      duration: 1700,
      rootPointer: { visible: false }
    });

    pushStep({
      ...SEC_ADT,
      file: 'tree.h',
      line: L.h.structOpen,
      callStack: 'struct Node { ... }',
      mode: 'blueprint',
      blueprintHighlight: 'struct',
      subtitle: 'Nah, ini dia cetak biru satu buah Node! Satu lingkaran Node selalu punya 3 bagian penting di dalamnya.',
      duration: 1600,
      rootPointer: { visible: false }
    });

    pushStep({
      ...SEC_ADT,
      file: 'tree.h',
      line: L.h.info,
      callStack: 'Node.info',
      mode: 'blueprint',
      blueprintHighlight: 'info',
      subtitle: 'Bagian 1 adalah "info": kotak di tengah untuk menyimpan angka data, misalnya angka 50.',
      duration: 1500,
      rootPointer: { visible: false }
    });

    pushStep({
      ...SEC_ADT,
      file: 'tree.h',
      line: L.h.left,
      callStack: 'Node.left',
      mode: 'blueprint',
      blueprintHighlight: 'left',
      subtitle: 'Bagian 2 adalah panah "left": cabang ke kiri untuk menyimpan angka yang LEBIH KECIL dari info.',
      duration: 1500,
      rootPointer: { visible: false }
    });

    pushStep({
      ...SEC_ADT,
      file: 'tree.h',
      line: L.h.right,
      callStack: 'Node.right',
      mode: 'blueprint',
      blueprintHighlight: 'right',
      subtitle: 'Bagian 3 adalah panah "right": cabang ke kanan untuk menyimpan angka yang LEBIH BESAR dari info. Simpel banget kan!',
      duration: 1700,
      rootPointer: { visible: false }
    });

    // =========================================================================
    // BAGIAN 1: createTree(root)
    // =========================================================================
    const SEC_CREATE = { sectionId: 'createTree', sectionLabel: '1. createTree(root)', badge: { icon: '🌱', label: 'Buat Pohon', tone: 'emerald' } };

    pushStep({
      ...SEC_CREATE,
      file: 'main.cpp',
      line: L.main.createTree,
      callStack: 'main() → createTree(root)',
      subtitle: 'Sekarang kita masuk ke main.cpp! Pertama, kita panggil createTree(root) untuk menyiapkan pohon kosong.',
      duration: 1300,
      rootPointer: { visible: false, isNull: true }
    });

    pushStep({
      ...SEC_CREATE,
      file: 'tree.cpp',
      line: L.cpp.createTreeSig,
      callStack: 'createTree(adrNode &root)',
      subtitle: 'Program melompat ke prosedur createTree di tree.cpp. Tanda "&" artinya perubahan pada root akan tersimpan langsung.',
      duration: 1200,
      rootPointer: { visible: false, isNull: true }
    });

    pushStep({
      ...SEC_CREATE,
      file: 'tree.cpp',
      line: L.cpp.createTreeBody,
      callStack: 'createTree(root) → root = nullptr',
      subtitle: 'root diisi nullptr! Artinya pohon masih kosong melompong dan belum ada satu pun node di kanvas.',
      duration: 1600,
      rootPointer: { visible: true, isNull: true, targetUid: null, label: 'root = nullptr' }
    });

    // =========================================================================
    // BAGIAN 2 & 3: createNode(x) & insertNode(root, p) — 7 angka
    // =========================================================================
    const SEC_INSERT = { sectionId: 'insertNode', sectionLabel: '2 & 3. createNode & insertNode (7 Angka)', badge: { icon: '✨', label: 'Sisipkan Node', tone: 'sky' } };

    pushStep({
      ...SEC_INSERT,
      file: 'main.cpp',
      line: L.main.dataArr,
      callStack: 'main() → data[7] = {50, 30, 70, 20, 40, 60, 80}',
      subtitle: 'Kita punya 7 angka: 50, 30, 70, 20, 40, 60, dan 80. Mari kita masukkan semuanya satu per satu ke BST!',
      duration: 1500
    });

    const insertSequence = [
      { val: 50, uid: 'n50', slot: 'root', path: [] },
      { val: 30, uid: 'n30', slot: 'L',    path: [{ uid: 'n50', dir: 'left' }] },
      { val: 70, uid: 'n70', slot: 'R',    path: [{ uid: 'n50', dir: 'right' }] },
      { val: 20, uid: 'n20', slot: 'LL',   path: [{ uid: 'n50', dir: 'left' }, { uid: 'n30', dir: 'left' }] },
      { val: 40, uid: 'n40', slot: 'LR',   path: [{ uid: 'n50', dir: 'left' }, { uid: 'n30', dir: 'right' }] },
      { val: 60, uid: 'n60', slot: 'RL',   path: [{ uid: 'n50', dir: 'right' }, { uid: 'n70', dir: 'left' }] },
      { val: 80, uid: 'n80', slot: 'RR',   path: [{ uid: 'n50', dir: 'right' }, { uid: 'n70', dir: 'right' }] }
    ];

    insertSequence.forEach((item, idx) => {
      const targetPos = LAYOUT.slots[item.slot];
      const parentStep = item.path.length > 0 ? item.path[item.path.length - 1] : null;
      const parentUid = parentStep ? parentStep.uid : null;
      const side = parentStep ? parentStep.dir : null;

      // 0) Loop for di main.cpp
      pushStep({
        ...SEC_INSERT,
        file: 'main.cpp',
        line: L.main.forLoop,
        callStack: `main() → for (i = ${idx}; i < 7; i++)`,
        subtitle: `Iterasi ke-${idx + 1} (i = ${idx}): data[${idx}] = ${item.val}. Karena ${idx} < 7, masuk ke dalam loop for!`,
        duration: 750
      });

      // 1) Panggil createNode dari main.cpp
      pushStep({
        ...SEC_INSERT,
        file: 'main.cpp',
        line: L.main.createNode,
        callStack: `main() [i=${idx}] → createNode(${item.val})`,
        subtitle: `Panggil createNode(${item.val}) untuk membuat kotak node baru di memori.`,
        duration: 800
      });

      // Buat node staging di pojok kiri atas
      const newNode = {
        uid: item.uid,
        value: item.val,
        slot: 'staging',
        x: LAYOUT.staging.x,
        y: LAYOUT.staging.y,
        parentUid: null,
        side: null,
        isStaging: true,
        showNullPtrs: true,
        state: 'creating',
        dimmed: false
      };

      // Jalankan createNode BARIS DEMI BARIS untuk setiap angka!
      pushStep({
        ...SEC_INSERT,
        file: 'tree.cpp',
        line: L.cpp.createNodeSig,
        callStack: `createNode(x = ${item.val})`,
        subtitle: `Masuk ke fungsi createNode di tree.cpp dengan parameter x = ${item.val}.`,
        duration: 700
      });

      nodes.push(newNode);
      pushStep({
        ...SEC_INSERT,
        file: 'tree.cpp',
        line: L.cpp.createNodeNew,
        callStack: `createNode(${item.val}) → adrNode p = new Node;`,
        subtitle: `Baris 1: pesan kotak Node kosong baru di memori (pojok kiri atas) dan simpan alamatnya di pointer p.`,
        nodeStates: { [item.uid]: { state: 'creating', value: '?', showNullPtrs: false } },
        duration: 850
      });

      pushStep({
        ...SEC_INSERT,
        file: 'tree.cpp',
        line: L.cpp.createNodeInfo,
        callStack: `createNode(${item.val}) → p->info = ${item.val};`,
        subtitle: `Baris 2: isi bagian info pada node baru p dengan angka ${item.val}!`,
        nodeStates: { [item.uid]: { state: 'creating', value: item.val, showNullPtrs: false } },
        duration: 850
      });

      pushStep({
        ...SEC_INSERT,
        file: 'tree.cpp',
        line: L.cpp.createNodeLeft,
        callStack: `createNode(${item.val}) → p->left = nullptr;`,
        subtitle: `Baris 3: atur cabang kiri (p->left) menjadi nullptr karena node baru belum punya anak kiri.`,
        nodeStates: { [item.uid]: { state: 'creating', showNullPtrs: 'left' } },
        duration: 800
      });

      pushStep({
        ...SEC_INSERT,
        file: 'tree.cpp',
        line: L.cpp.createNodeRight,
        callStack: `createNode(${item.val}) → p->right = nullptr;`,
        subtitle: `Baris 4: atur cabang kanan (p->right) menjadi nullptr.`,
        nodeStates: { [item.uid]: { state: 'creating', showNullPtrs: true } },
        duration: 800
      });

      pushStep({
        ...SEC_INSERT,
        file: 'tree.cpp',
        line: L.cpp.createNodeRet,
        callStack: `createNode(${item.val}) → return p;`,
        subtitle: `Baris 5: kembalikan alamat node p (${item.val}) kembali ke main.cpp!`,
        nodeStates: { [item.uid]: { state: 'creating', showNullPtrs: true } },
        duration: 750
      });

      // 2) Panggil insertNode(root, p)
      pushStep({
        ...SEC_INSERT,
        file: 'main.cpp',
        line: L.main.insertNode,
        callStack: `main() → insertNode(root, p=${item.val})`,
        subtitle: `Node ${item.val} sudah siap! Sekarang panggil insertNode(root, p) untuk memasukkannya ke posisi yang tepat di BST.`,
        nodeStates: { [item.uid]: { state: 'moving', showNullPtrs: true } },
        duration: 850
      });

      pushStep({
        ...SEC_INSERT,
        file: 'tree.cpp',
        line: L.cpp.insertSig,
        callStack: `insertNode(root, p=${item.val})`,
        subtitle: `Masuk ke prosedur insertNode di tree.cpp untuk mencari slot yang tepat bagi node ${item.val}.`,
        nodeStates: { [item.uid]: { state: 'moving', showNullPtrs: true } },
        duration: 700
      });

      // Telusuri jalur perbandingan dari root sampai tempat kosong
      for (const hop of item.path) {
        const cmpNode = findNode(hop.uid);
        const goLeft = hop.dir === 'left';
        // Pindahkan posisi melayang node baru tepat di dekat node pembanding
        newNode.x = cmpNode.x + (goLeft ? -62 : 62);
        newNode.y = cmpNode.y - 46;
        newNode.showNullPtrs = false;

        pushStep({
          ...SEC_INSERT,
          file: 'tree.cpp',
          line: L.cpp.insertIfNull,
          callStack: `if (root == nullptr) → FALSE (root = ${cmpNode.value})`,
          subtitle: `Cek if (root == nullptr): Salah! Saat ini root menunjuk node ${cmpNode.value}, jadi lanjut bandingkan nilainya.`,
          nodeStates: {
            [item.uid]: { state: 'moving' },
            [cmpNode.uid]: { state: 'compare' }
          },
          duration: 750
        });

        pushStep({
          ...SEC_INSERT,
          file: 'tree.cpp',
          line: goLeft ? L.cpp.insertElseLt : L.cpp.insertElseGt,
          callStack: `insertNode(root=${cmpNode.value}, p=${item.val})`,
          subtitle: goLeft
            ? `Bandingkan ${item.val} dengan ${cmpNode.value}: karena ${item.val} LEBIH KECIL dari ${cmpNode.value}, kita belok ke cabang KIRI!`
            : `Bandingkan ${item.val} dengan ${cmpNode.value}: karena ${item.val} LEBIH BESAR dari ${cmpNode.value}, kita belok ke cabang KANAN!`,
          nodeStates: {
            [item.uid]: { state: 'moving' },
            [cmpNode.uid]: { state: 'compare' }
          },
          bubble: {
            x: cmpNode.x,
            y: cmpNode.y,
            text: goLeft
              ? `${item.val} < ${cmpNode.value} → Belok Kiri`
              : `${item.val} > ${cmpNode.value} → Belok Kanan`,
            tone: goLeft ? 'left' : 'right'
          },
          duration: 1050
        });

        pushStep({
          ...SEC_INSERT,
          file: 'tree.cpp',
          line: goLeft ? L.cpp.insertGoLeft : L.cpp.insertGoRight,
          callStack: goLeft
            ? `insertNode(root->left, p=${item.val})`
            : `insertNode(root->right, p=${item.val})`,
          subtitle: goLeft
            ? `Panggil rekursif insertNode ke cabang kiri (root->left) milik ${cmpNode.value}.`
            : `Panggil rekursif insertNode ke cabang kanan (root->right) milik ${cmpNode.value}.`,
          nodeStates: {
            [item.uid]: { state: 'moving' },
            [cmpNode.uid]: { state: 'compare' }
          },
          duration: 750
        });
      }

      // Sampai di slot kosong (root == nullptr) -> pasang node & gambar garis penghubung!
      pushStep({
        ...SEC_INSERT,
        file: 'tree.cpp',
        line: L.cpp.insertIfNull,
        callStack: `insertNode(root=nullptr, p=${item.val})`,
        subtitle: item.slot === 'root'
          ? `Cek kondisi: apakah root == nullptr? Benar! Pohon masih kosong, jadi ${item.val} akan jadi Akar (Root)!`
          : `Cabang tujuan masih kosong (nullptr)! Ini tempat yang pas untuk meletakkan node ${item.val}.`,
        nodeStates: { [item.uid]: { state: 'moving' } },
        duration: 850
      });

      // Tempatkan secara permanen di pohon
      newNode.slot = item.slot;
      newNode.x = targetPos.x;
      newNode.y = targetPos.y;
      newNode.parentUid = parentUid;
      newNode.side = side;
      newNode.isStaging = false;
      newNode.showNullPtrs = false;
      newNode.state = 'normal';
      if (item.slot === 'root') {
        rootUid = item.uid;
      }

      pushStep({
        ...SEC_INSERT,
        file: 'tree.cpp',
        line: L.cpp.insertSetRoot,
        callStack: `root = p (${item.val})`,
        subtitle: item.slot === 'root'
          ? `Node ${item.val} meluncur mulus menjadi Root (akar utama) pohon BST kita!`
          : `Node ${item.val} meluncur mulus ke posisinya sebagai anak ${side === 'left' ? 'KIRI' : 'KANAN'} dari ${findNode(parentUid).value} sambil menggambar garis cabang!`,
        nodeStates: { [item.uid]: { state: 'inserted' } },
        edgeStates: parentUid ? { [item.uid]: 'drawing' } : null,
        duration: 1200
      });
    });

    // =========================================================================
    // BAGIAN 4: searchNode(root, 40) [KETEMU] & searchNode(root, 99) [TIDAK KETEMU]
    // =========================================================================
    const SEC_SEARCH = { sectionId: 'searchNode', sectionLabel: '4. searchNode (Cari 40 & 99)', badge: { icon: '🔍', label: 'Cari Nilai', tone: 'violet' } };

    // --- 4A: Cari 40 (Ketemu) ---
    pushStep({
      ...SEC_SEARCH,
      file: 'main.cpp',
      line: L.main.search40,
      callStack: 'main() → searchNode(root, 40)',
      subtitle: 'Pohon BST sudah berisi 7 angka rapi! Sekarang kita coba fitur pencarian: cari angka 40 dengan searchNode(root, 40).',
      duration: 1150
    });

    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchSig,
      callStack: 'searchNode(root=50, x=40)',
      subtitle: 'Masuk ke fungsi searchNode di tree.cpp mulai dari root (50) dengan target x = 40.',
      nodeStates: { n50: { state: 'compare' } },
      marker: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, color: '#8b5cf6', label: 'Cari 40' },
      duration: 800
    });

    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchIfFound,
      callStack: 'if (root == nullptr || 50 == 40) → FALSE',
      subtitle: 'Cek baris if pertama: root tidak kosong dan 50 != 40, jadi lanjut ke else if.',
      nodeStates: { n50: { state: 'compare' } },
      marker: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, color: '#8b5cf6', label: 'Cari 40' },
      duration: 800
    });

    // Cek di 50 -> 40 < 50 -> belok kiri (cabang kanan 70,60,80 memudar!)
    const dimRightOf50 = getSubtreeUids('n70');
    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchElseLt,
      callStack: 'else if (40 < 50) → TRUE',
      subtitle: 'Mulai dari root (50). Apakah 40 < 50? YA! Maka seluruh cabang kanan tidak perlu diperiksa lagi (memudar).',
      nodeStates: { n50: { state: 'compare' } },
      dimUids: dimRightOf50,
      marker: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, color: '#8b5cf6', label: 'Cari 40' },
      bubble: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, text: '40 < 50 → Belok Kiri', tone: 'left' },
      duration: 1150
    });

    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchGoLeft,
      callStack: 'return searchNode(root->left, 40) → 30',
      subtitle: 'Cincin penanda meluncur ke cabang kiri menuju node 30.',
      dimUids: dimRightOf50,
      marker: { x: LAYOUT.slots.L.x, y: LAYOUT.slots.L.y, color: '#8b5cf6', label: 'Cari 40' },
      edgeStates: { n30: 'active' },
      duration: 850
    });

    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchIfFound,
      callStack: 'if (root == nullptr || 30 == 40) → FALSE',
      subtitle: 'Di node 30: cek if pertama — 30 bukan 40, lanjut ke cabang berikutnya.',
      nodeStates: { n30: { state: 'compare' } },
      dimUids: dimRightOf50,
      marker: { x: LAYOUT.slots.L.x, y: LAYOUT.slots.L.y, color: '#8b5cf6', label: 'Cari 40' },
      edgeStates: { n30: 'active' },
      duration: 750
    });

    // Cek di 30 -> 40 > 30 -> belok kanan (cabang kiri 20 ikut memudar!)
    const dimSearch40Step2 = [...dimRightOf50, 'n20'];
    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchElse,
      callStack: 'else (40 > 30) → Belok Kanan',
      subtitle: 'Di node 30: angka 40 lebih besar dari 30, jadi kita masuk blok else dan belok ke kanan! Cabang kiri (20) memudar.',
      nodeStates: { n30: { state: 'compare' } },
      dimUids: dimSearch40Step2,
      marker: { x: LAYOUT.slots.L.x, y: LAYOUT.slots.L.y, color: '#8b5cf6', label: 'Cari 40' },
      bubble: { x: LAYOUT.slots.L.x, y: LAYOUT.slots.L.y, text: '40 > 30 → Belok Kanan', tone: 'right' },
      duration: 1100
    });

    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchGoRight,
      callStack: 'return searchNode(root->right, 40) → 40',
      subtitle: 'Penanda bergerak ke cabang kanan menuju node 40.',
      dimUids: dimSearch40Step2,
      marker: { x: LAYOUT.slots.LR.x, y: LAYOUT.slots.LR.y, color: '#8b5cf6', label: 'Cari 40' },
      edgeStates: { n30: 'active', n40: 'active' },
      duration: 850
    });

    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchIfFound,
      callStack: 'if (root->info == 40) → TRUE (KETEMU!)',
      subtitle: 'Cek kondisi: root->info == 40! Hore, angka 40 KETEMU!',
      nodeStates: { n40: { state: 'found' } },
      dimUids: dimSearch40Step2,
      marker: { x: LAYOUT.slots.LR.x, y: LAYOUT.slots.LR.y, color: '#10b981', label: 'Ketemu!', pulse: true },
      bubble: { x: LAYOUT.slots.LR.x, y: LAYOUT.slots.LR.y, text: '40 == 40 ✓ Ketemu!', tone: 'success' },
      edgeStates: { n30: 'active', n40: 'active' },
      duration: 1050
    });

    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchRetRoot,
      callStack: 'return root; (alamat node 40)',
      subtitle: 'Baris return root: fungsi mengembalikan alamat node 40 kembali ke main.cpp!',
      nodeStates: { n40: { state: 'found' } },
      dimUids: dimSearch40Step2,
      marker: { x: LAYOUT.slots.LR.x, y: LAYOUT.slots.LR.y, color: '#10b981', label: 'Ketemu!', pulse: true },
      edgeStates: { n30: 'active', n40: 'active' },
      duration: 1100
    });

    // --- 4B: Cari 99 (Tidak Ketemu) ---
    pushStep({
      ...SEC_SEARCH,
      file: 'main.cpp',
      line: L.main.search99,
      callStack: 'main() → searchNode(root, 99)',
      subtitle: 'Bagaimana kalau kita mencari angka yang TIDAK ada di pohon, misalnya 99? Yuk coba searchNode(root, 99)!',
      duration: 1200
    });

    const dimLeftOf50 = getSubtreeUids('n30');
    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchElse,
      callStack: 'searchNode(root=50, x=99)',
      subtitle: 'Di root (50): 99 lebih besar dari 50, jadi belok ke KANAN. Seluruh cabang kiri (30, 20, 40) langsung memudar!',
      nodeStates: { n50: { state: 'compare' } },
      dimUids: dimLeftOf50,
      marker: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, color: '#f59e0b', label: 'Cari 99' },
      bubble: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, text: '99 > 50 → Belok Kanan', tone: 'right' },
      duration: 1200
    });

    const dimSearch99Step2 = [...dimLeftOf50, 'n60'];
    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchGoRight,
      callStack: 'searchNode(root=70, x=99)',
      subtitle: 'Di node 70: 99 masih lebih besar dari 70! Belok kanan lagi menuju 80, sementara cabang 60 memudar.',
      nodeStates: { n70: { state: 'compare' } },
      dimUids: dimSearch99Step2,
      marker: { x: LAYOUT.slots.R.x, y: LAYOUT.slots.R.y, color: '#f59e0b', label: 'Cari 99' },
      bubble: { x: LAYOUT.slots.R.x, y: LAYOUT.slots.R.y, text: '99 > 70 → Belok Kanan', tone: 'right' },
      edgeStates: { n70: 'active' },
      duration: 1200
    });

    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchGoRight,
      callStack: 'searchNode(root=80, x=99)',
      subtitle: 'Di node 80: 99 juga lebih besar dari 80! Kita coba melangkah ke cabang kanan milik 80...',
      nodeStates: { n80: { state: 'compare' } },
      dimUids: dimSearch99Step2,
      marker: { x: LAYOUT.slots.RR.x, y: LAYOUT.slots.RR.y, color: '#f59e0b', label: 'Cari 99' },
      bubble: { x: LAYOUT.slots.RR.x, y: LAYOUT.slots.RR.y, text: '99 > 80 → Belok Kanan', tone: 'right' },
      edgeStates: { n70: 'active', n80: 'active' },
      duration: 1150
    });

    pushStep({
      ...SEC_SEARCH,
      file: 'tree.cpp',
      line: L.cpp.searchRetRoot,
      callStack: 'searchNode(root=nullptr, x=99) → return nullptr',
      subtitle: 'Ups, cabang kanan 80 kosong (root == nullptr)! Muncul tanda merah: angka 99 TIDAK DITEMUKAN di pohon.',
      dimUids: dimSearch99Step2,
      marker: { x: LAYOUT.slots.RRR.x, y: LAYOUT.slots.RRR.y, color: '#ef4444', label: 'nullptr' },
      nullMiss: { x: LAYOUT.slots.RRR.x, y: LAYOUT.slots.RRR.y, text: '99 Tidak Ketemu ✕' },
      edgeStates: { n70: 'active', n80: 'active' },
      duration: 1700
    });

    // =========================================================================
    // BAGIAN 5: TRAVERSAL — printPreOrder, printInOrder, printPostOrder
    // =========================================================================
    function addTraversalSteps(config) {
      const { sectionId, sectionLabel, badge, mainLine, mode, title, rule, sigLine, coutLine, leftLine, rightLine, orderUids, consoleId, consolePrefix, introText, outroText } = config;
      const SEC = { sectionId, sectionLabel, badge };
      const legend = { mode, title, rule };

      pushStep({
        ...SEC,
        file: 'main.cpp',
        line: mainLine,
        callStack: `main() → ${title}(root)`,
        subtitle: introText,
        traversalLegend: legend,
        duration: 1300
      });

      ensureConsoleLine(consoleId, consolePrefix);
      const visited = new Set();

      pushStep({
        ...SEC,
        file: 'tree.cpp',
        line: sigLine,
        callStack: `${title}(root=50)`,
        subtitle: `Kita mulai ${title} dari root (50). Ingat jurus urutannya: ${rule}!`,
        traversalLegend: legend,
        marker: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, color: '#0ea5e9', label: title },
        highlightConsoleId: consoleId,
        duration: 1100
      });

      orderUids.forEach((uid, idx) => {
        const node = findNode(uid);
        // Sebelum cetak, sorot kunjungan singkat ke node
        const prevStates = {};
        for (const v of visited) prevStates[v] = { state: 'visited' };
        prevStates[uid] = { state: 'visiting' };

        if (idx === 0 || idx === 3) {
          // Tunjukkan langkah rekursi left/right di beberapa titik kunci
          const stepLine = mode === 'pre' ? leftLine : (mode === 'in' ? leftLine : rightLine);
          pushStep({
            ...SEC,
            file: 'tree.cpp',
            line: stepLine,
            callStack: `${title}(root=${node.value})`,
            subtitle: mode === 'pre'
              ? `Penanda cahaya berpindah ke node ${node.value} (urutan Atas → Kiri → Kanan).`
              : mode === 'in'
                ? `Telusuri cabang kiri sampai mentok, kini giliran node ${node.value} dicetak!`
                : `Anak kiri dan kanan sudah beres, sekarang giliran node ${node.value} dicetak!`,
            traversalLegend: legend,
            nodeStates: prevStates,
            marker: { x: node.x, y: node.y, color: '#0ea5e9', label: `#${idx + 1}` },
            duration: 750
          });
        }

        // Baris cout << root->info << " "; -> node berdenyut & angka meluncur ke Output Console!
        const lineObj = ensureConsoleLine(consoleId, consolePrefix);
        lineObj.tokens.push(String(node.value));
        visited.add(uid);

        const coutStates = {};
        for (const v of visited) coutStates[v] = { state: 'visited' };
        coutStates[uid] = { state: 'printing' };

        pushStep({
          ...SEC,
          file: 'tree.cpp',
          line: coutLine,
          callStack: `${title}(root=${node.value}) → cout << ${node.value}`,
          subtitle: `cout << ${node.value}! Node ${node.value} berdenyut dan angkanya meluncur masuk ke Output Console (urutan ke-${idx + 1}).`,
          traversalLegend: legend,
          nodeStates: coutStates,
          marker: { x: node.x, y: node.y, color: '#f59e0b', label: `Cetak ${node.value}`, pulse: true },
          flyToken: { fromX: node.x, fromY: node.y, value: String(node.value) },
          highlightConsoleId: consoleId,
          duration: 1050
        });
      });

      const allVisited = {};
      for (const v of visited) allVisited[v] = { state: 'visited' };
      pushStep({
        ...SEC,
        file: 'main.cpp',
        line: mainLine,
        callStack: `${title}(root) selesai!`,
        subtitle: outroText,
        traversalLegend: legend,
        nodeStates: allVisited,
        highlightConsoleId: consoleId,
        duration: 1450
      });
    }

    // 6. Pre-Order: 50 30 20 40 70 60 80
    addTraversalSteps({
      sectionId: 'printPreOrder',
      sectionLabel: '6. printPreOrder (Atas-Kiri-Kanan)',
      badge: { icon: '🧭', label: 'Pre-Order', tone: 'sky' },
      mainLine: L.main.preOrder,
      mode: 'pre',
      title: 'printPreOrder',
      rule: 'Atas → Kiri → Kanan',
      sigLine: L.cpp.preSig,
      coutLine: L.cpp.preCout,
      leftLine: L.cpp.preLeft,
      rightLine: L.cpp.preRight,
      orderUids: ['n50', 'n30', 'n20', 'n40', 'n70', 'n60', 'n80'],
      consoleId: 'pre',
      consolePrefix: 'Pre-Order  : ',
      introText: 'Sekarang kita cetak isi pohon dengan 3 cara! Pertama: printPreOrder (cetak node ATAS dulu, baru KIRI, lalu KANAN).',
      outroText: 'Selesai! Hasil Pre-Order: 50 30 20 40 70 60 80. Root (50) selalu muncul paling pertama!'
    });

    // 7. In-Order: 20 30 40 50 60 70 80
    addTraversalSteps({
      sectionId: 'printInOrder',
      sectionLabel: '7. printInOrder (Kiri-Atas-Kanan)',
      badge: { icon: '📈', label: 'In-Order', tone: 'emerald' },
      mainLine: L.main.inOrder,
      mode: 'in',
      title: 'printInOrder',
      rule: 'Kiri → Atas → Kanan',
      sigLine: L.cpp.inSig,
      coutLine: L.cpp.inCout,
      leftLine: L.cpp.inLeft,
      rightLine: L.cpp.inRight,
      orderUids: ['n20', 'n30', 'n40', 'n50', 'n60', 'n70', 'n80'],
      consoleId: 'in',
      consolePrefix: 'In-Order   : ',
      introText: 'Kedua: printInOrder (KIRI dulu, baru ATAS, lalu KANAN). Perhatikan keajaibannya: angkanya keluar berurutan dari kecil ke besar!',
      outroText: 'Keren banget! Hasil In-Order: 20 30 40 50 60 70 80 — otomatis terurut rapi dari terkecil sampai terbesar!'
    });

    // 8. Post-Order: 20 40 30 60 80 70 50
    addTraversalSteps({
      sectionId: 'printPostOrder',
      sectionLabel: '8. printPostOrder (Kiri-Kanan-Atas)',
      badge: { icon: '🍂', label: 'Post-Order', tone: 'amber' },
      mainLine: L.main.postOrder,
      mode: 'post',
      title: 'printPostOrder',
      rule: 'Kiri → Kanan → Atas',
      sigLine: L.cpp.postSig,
      coutLine: L.cpp.postCout,
      leftLine: L.cpp.postLeft,
      rightLine: L.cpp.postRight,
      orderUids: ['n20', 'n40', 'n30', 'n60', 'n80', 'n70', 'n50'],
      consoleId: 'post',
      consolePrefix: 'Post-Order : ',
      introText: 'Ketiga: printPostOrder (KIRI dulu, lalu KANAN, baru ATAS paling terakhir). Semua anak dicetak dulu sebelum induknya!',
      outroText: 'Selesai! Hasil Post-Order: 20 40 30 60 80 70 50. Root (50) dicetak paling terakhir!'
    });

    // =========================================================================
    // BAGIAN 6: deleteNode(root, x) — SEMUA 3 KASUS PENGHAPUSAN!
    // =========================================================================

    // --- KASUS 1: Hapus 20 (Node Daun / 0 Anak) ---
    const SEC_DEL1 = { sectionId: 'deleteCase1', sectionLabel: '5a. deleteNode Kasus 1: Daun (20)', badge: { icon: '✂️', label: 'Hapus: Daun', tone: 'rose' } };

    pushStep({
      ...SEC_DEL1,
      file: 'main.cpp',
      line: L.main.delete20,
      callStack: 'main() → deleteNode(root, 20)',
      subtitle: 'Sekarang bagian seru: menghapus node dengan deleteNode! Kasus 1: hapus angka 20 yang merupakan node DAUN (tidak punya anak).',
      duration: 1300
    });

    pushStep({
      ...SEC_DEL1,
      file: 'tree.cpp',
      line: L.cpp.deleteGoLeft,
      callStack: 'deleteNode(root=50, x=20) → kiri ke 30',
      subtitle: 'Cari dulu posisi 20: karena 20 < 50 lalu 20 < 30, kita meluncur ke cabang kiri sampai menemukan node 20.',
      nodeStates: { n50: { state: 'compare' }, n30: { state: 'compare' } },
      marker: { x: LAYOUT.slots.L.x, y: LAYOUT.slots.L.y, color: '#f43f5e', label: 'Cari 20' },
      bubble: { x: LAYOUT.slots.L.x, y: LAYOUT.slots.L.y, text: '20 < 30 → Belok Kiri', tone: 'left' },
      duration: 1150
    });

    pushStep({
      ...SEC_DEL1,
      file: 'tree.cpp',
      line: L.cpp.deleteCase1If,
      callStack: 'deleteNode(root=20, x=20) → Kasus 1 (Daun)',
      subtitle: 'Ketemu node 20! Cek anaknya: left == nullptr dan right == nullptr. Benar, 20 adalah node daun tanpa anak!',
      nodeStates: { n20: { state: 'targetDelete' } },
      marker: { x: LAYOUT.slots.LL.x, y: LAYOUT.slots.LL.y, color: '#f43f5e', label: 'Daun (0 Anak)' },
      bubble: { x: LAYOUT.slots.LL.x, y: LAYOUT.slots.LL.y, text: 'Tidak punya anak → Hapus langsung!', tone: 'danger' },
      duration: 1300
    });

    pushStep({
      ...SEC_DEL1,
      file: 'tree.cpp',
      line: L.cpp.deleteCase1Del,
      callStack: 'delete root (20); root = nullptr;',
      subtitle: 'Node 20 memudar hilang (fade-out) dari memori dan garis cabang dari 30 langsung terhapus bersih!',
      nodeStates: { n20: { state: 'deleting' } },
      edgeStates: { n20: 'deleting' },
      duration: 1250
    });

    // Hapus permanen n20 dari array nodes
    nodes = nodes.filter(n => n.uid !== 'n20');

    pushStep({
      ...SEC_DEL1,
      file: 'tree.cpp',
      line: L.cpp.deleteCase1Null,
      callStack: 'deleteNode(root, 20) selesai',
      subtitle: 'Beres! Node 20 sudah terhapus, dan sekarang node 30 hanya punya 1 anak saja (yaitu 40 di sebelah kanan).',
      duration: 1150
    });

    // --- KASUS 2: Hapus 30 (Node Punya 1 Anak: 40) ---
    const SEC_DEL2 = { sectionId: 'deleteCase2', sectionLabel: '5b. deleteNode Kasus 2: 1 Anak (30)', badge: { icon: '🔄', label: 'Hapus: 1 Anak', tone: 'rose' } };

    pushStep({
      ...SEC_DEL2,
      file: 'main.cpp',
      line: L.main.delete30,
      callStack: 'main() → deleteNode(root, 30)',
      subtitle: 'Lanjut ke Kasus 2: hapus node 30 yang punya 1 anak (anak kanan = 40). Bagaimana nasib anak tunggalnya?',
      duration: 1300
    });

    pushStep({
      ...SEC_DEL2,
      file: 'tree.cpp',
      line: L.cpp.deleteGoLeft,
      callStack: 'deleteNode(root=50, x=30) → kiri ke 30',
      subtitle: 'Karena 30 < 50, kita bergerak ke cabang kiri menuju node 30.',
      nodeStates: { n50: { state: 'compare' }, n30: { state: 'targetDelete' } },
      marker: { x: LAYOUT.slots.L.x, y: LAYOUT.slots.L.y, color: '#f43f5e', label: 'Target 30' },
      bubble: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, text: '30 < 50 → Belok Kiri', tone: 'left' },
      duration: 1150
    });

    pushStep({
      ...SEC_DEL2,
      file: 'tree.cpp',
      line: L.cpp.deleteCase2LIf,
      callStack: 'deleteNode(root=30) → root->left == nullptr',
      subtitle: 'Ketemu 30! Cabang kirinya kosong (root->left == nullptr), tapi punya 1 anak di kanan yaitu 40.',
      nodeStates: { n30: { state: 'targetDelete' }, n40: { state: 'successor' } },
      marker: { x: LAYOUT.slots.L.x, y: LAYOUT.slots.L.y, color: '#f43f5e', label: '1 Anak (Kanan)' },
      bubble: { x: LAYOUT.slots.L.x, y: LAYOUT.slots.L.y, text: 'Punya 1 anak (40) → Naikkan 40!', tone: 'danger' },
      duration: 1350
    });

    pushStep({
      ...SEC_DEL2,
      file: 'tree.cpp',
      line: L.cpp.deleteCase2LTemp,
      callStack: 'adrNode temp = root (30);',
      subtitle: 'Simpan alamat node 30 sementara di variabel "temp" agar nanti bisa dihapus setelah 40 naik.',
      nodeStates: { n30: { state: 'deleting', tag: 'temp', tagTone: 'rose' }, n40: { state: 'successor' } },
      duration: 1100
    });

    // Hapus n30, naikkan n40 ke posisi slot 'L' (215, 198) dengan parentUid 'n50'!
    nodes = nodes.filter(n => n.uid !== 'n30');
    const n40 = findNode('n40');
    n40.slot = 'L';
    n40.x = LAYOUT.slots.L.x;
    n40.y = LAYOUT.slots.L.y;
    n40.parentUid = 'n50';
    n40.side = 'left';

    pushStep({
      ...SEC_DEL2,
      file: 'tree.cpp',
      line: L.cpp.deleteCase2LMove,
      callStack: 'root = root->right (40); delete temp;',
      subtitle: 'Wush! Node 30 dihapus, lalu anak tunggalnya (40) meluncur mulus naik menggantikan posisi induknya sebagai anak kiri dari 50!',
      nodeStates: { n40: { state: 'inserted' } },
      edgeStates: { n40: 'active' },
      duration: 1500
    });

    // --- KASUS 3: Hapus 50 (Node Punya 2 Anak: 40 dan 70) ---
    const SEC_DEL3 = { sectionId: 'deleteCase3', sectionLabel: '5c. deleteNode Kasus 3: 2 Anak (50)', badge: { icon: '👑', label: 'Hapus: 2 Anak', tone: 'rose' } };

    pushStep({
      ...SEC_DEL3,
      file: 'main.cpp',
      line: L.main.delete50,
      callStack: 'main() → deleteNode(root, 50)',
      subtitle: 'Sekarang Kasus 3 yang paling menantang: hapus Root (50) yang punya 2 ANAK lengkap (40 di kiri dan 70 di kanan)!',
      nodeStates: { n50: { state: 'targetDelete' } },
      marker: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, color: '#f43f5e', label: '2 Anak!' },
      duration: 1450
    });

    pushStep({
      ...SEC_DEL3,
      file: 'tree.cpp',
      line: L.cpp.deleteCase3Else,
      callStack: 'deleteNode(root=50) → Kasus 3 (2 Anak)',
      subtitle: 'Karena 50 punya dua anak, kita tidak boleh langsung menghapusnya. Kita harus mencari pengganti yang paling pas agar aturan BST tetap benar!',
      nodeStates: { n50: { state: 'targetDelete' } },
      bubble: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, text: '2 Anak → Cari nilai terkecil di kanan!', tone: 'info' },
      duration: 1450
    });

    pushStep({
      ...SEC_DEL3,
      file: 'tree.cpp',
      line: L.cpp.deleteCase3Min,
      callStack: 'minRight = getMinValue(root->right)',
      subtitle: 'Caranya: panggil getMinValue(root->right) untuk mencari angka PALING KECIL di cabang kanan (mulai dari 70).',
      nodeStates: { n50: { state: 'targetDelete' }, n70: { state: 'compare' } },
      marker: { x: LAYOUT.slots.R.x, y: LAYOUT.slots.R.y, color: '#0ea5e9', label: 'getMinValue' },
      edgeStates: { n70: 'active' },
      duration: 1200
    });

    // Loncat sejenak ke getMinValue di tree.cpp!
    pushStep({
      ...SEC_DEL3,
      file: 'tree.cpp',
      line: L.cpp.minWhile,
      callStack: 'getMinValue(70) → geser ke root->left (60)',
      subtitle: 'Di dalam getMinValue: kita terus meluncur ke cabang left dari 70 hingga mentok di angka 60!',
      nodeStates: { n50: { state: 'targetDelete' }, n60: { state: 'successor', tag: 'minRight=60', tagTone: 'emerald' } },
      marker: { x: LAYOUT.slots.RL.x, y: LAYOUT.slots.RL.y, color: '#10b981', label: 'Min = 60', pulse: true },
      edgeStates: { n70: 'active', n60: 'active' },
      duration: 1300
    });

    pushStep({
      ...SEC_DEL3,
      file: 'tree.cpp',
      line: L.cpp.minRet,
      callStack: 'getMinValue(root->right) → return 60',
      subtitle: 'Ketemu! Nilai terkecil di cabang kanan adalah 60. Angka 60 siap menjadi pengganti 50!',
      nodeStates: { n50: { state: 'targetDelete' }, n60: { state: 'successor', tag: 'minRight=60', tagTone: 'emerald' } },
      marker: { x: LAYOUT.slots.RL.x, y: LAYOUT.slots.RL.y, color: '#10b981', label: '60 ✓' },
      duration: 1150
    });

    // Salin nilai 60 naik ke node root (n50.value = 60)!
    const n50 = findNode('n50');
    n50.value = 60;

    pushStep({
      ...SEC_DEL3,
      file: 'tree.cpp',
      line: L.cpp.deleteCase3Copy,
      callStack: 'root->info = minRight (60);',
      subtitle: 'Nilai 60 disalin naik menggantikan angka 50 di posisi root! Lihat, 60 lebih besar dari 40 dan lebih kecil dari 70 — aturan BST tetap terjaga!',
      nodeStates: { n50: { state: 'found', tag: '50 → 60', tagTone: 'emerald' }, n60: { state: 'successor' } },
      flyCopy: { fromX: LAYOUT.slots.RL.x, fromY: LAYOUT.slots.RL.y, toX: LAYOUT.slots.root.x, toY: LAYOUT.slots.root.y, value: '60' },
      duration: 1500
    });

    pushStep({
      ...SEC_DEL3,
      file: 'tree.cpp',
      line: L.cpp.deleteCase3Rec,
      callStack: 'deleteNode(root->right, 60)',
      subtitle: 'Karena angka 60 sekarang ada dua, kita panggil deleteNode(root->right, 60) untuk menghapus node 60 lama yang di bawah!',
      nodeStates: { n60: { state: 'deleting' } },
      edgeStates: { n60: 'deleting' },
      marker: { x: LAYOUT.slots.RL.x, y: LAYOUT.slots.RL.y, color: '#f43f5e', label: 'Hapus duplikat' },
      duration: 1350
    });

    // Hapus permanen n60 lama di bawah 70
    nodes = nodes.filter(n => n.uid !== 'n60');

    pushStep({
      ...SEC_DEL3,
      file: 'main.cpp',
      line: L.main.delete50,
      callStack: 'deleteNode(root, 50) selesai!',
      subtitle: 'Sempurna! Node 60 lama menghilang mulus. Pohon kita kini punya 4 node super rapi: 60 (root), 40, 70, dan 80!',
      duration: 1350
    });

    // =========================================================================
    // BAGIAN 7: SEMUA FUNGSI STATISTIK (9. countNodes, 10. sumNodes,
    //           11. getHeight, 12. getMinValue, 13. getMaxValue)
    // =========================================================================

    // --- 9. countNodes(root) ---
    const SEC_COUNT = { sectionId: 'countNodes', sectionLabel: '9. countNodes(root)', badge: { icon: '🔢', label: 'Hitung Node', tone: 'indigo' } };

    pushStep({
      ...SEC_COUNT,
      file: 'main.cpp',
      line: L.main.countNodes,
      callStack: 'main() → countNodes(root)',
      subtitle: 'Terakhir, ayo jalankan semua fungsi statistik! Pertama: countNodes(root) untuk menghitung berapa total node yang tersisa.',
      hudCard: { title: 'Penghitung Node', value: '0', detail: 'Siap menghitung...', tone: 'indigo' },
      duration: 1150
    });

    const countOrder = ['n50', 'n40', 'n70', 'n80'];
    const countedUids = [];
    countOrder.forEach((uid, i) => {
      const node = findNode(uid);
      countedUids.push(uid);
      const states = {};
      countedUids.forEach((u, k) => {
        states[u] = {
          state: u === uid ? 'printing' : 'visited',
          tag: `#${k + 1}`,
          tagTone: 'indigo'
        };
      });
      pushStep({
        ...SEC_COUNT,
        file: 'tree.cpp',
        line: L.cpp.countRet,
        callStack: `countNodes(root=${node.value}) → +1`,
        subtitle: `Menghitung node ${node.value}: tambah 1 ke penghitung! Jumlah sementara = ${i + 1} node.`,
        nodeStates: states,
        marker: { x: node.x, y: node.y, color: '#6366f1', label: '+1', pulse: true },
        hudCard: { title: 'Jumlah Node', value: `${i + 1}`, detail: `Menghitung node ${node.value} (+1)`, tone: 'indigo' },
        duration: 1000
      });
    });

    ensureConsoleLine('count', 'Jumlah Node : ').tokens.push('4');
    pushStep({
      ...SEC_COUNT,
      file: 'main.cpp',
      line: L.main.countNodes,
      callStack: 'countNodes(root) → 4',
      subtitle: 'Semua node selesai dihitung! Total ada 4 node di pohon kita, hasilnya langsung tercetak di Output Console.',
      nodeStates: { n50: { state: 'found' }, n40: { state: 'found' }, n70: { state: 'found' }, n80: { state: 'found' } },
      hudCard: { title: 'Jumlah Node', value: '4', detail: '1 + 1 + 1 + 1 = 4 node', tone: 'emerald' },
      highlightConsoleId: 'count',
      duration: 1400
    });

    // --- 10. sumNodes(root) ---
    const SEC_SUM = { sectionId: 'sumNodes', sectionLabel: '10. sumNodes(root)', badge: { icon: '➕', label: 'Jumlahkan Nilai', tone: 'amber' } };

    pushStep({
      ...SEC_SUM,
      file: 'main.cpp',
      line: L.main.sumNodes,
      callStack: 'main() → sumNodes(root)',
      subtitle: 'Kedua: sumNodes(root) untuk menjumlahkan seluruh angka yang ada di dalam semua node pohon!',
      hudCard: { title: 'Total Nilai', value: '0', detail: 'Menyiapkan penjumlahan...', tone: 'amber' },
      duration: 1100
    });

    const sumSeq = [
      { uid: 'n50', val: 60, acc: 60, expr: '60' },
      { uid: 'n40', val: 40, acc: 100, expr: '60 + 40' },
      { uid: 'n70', val: 70, acc: 170, expr: '60 + 40 + 70' },
      { uid: 'n80', val: 80, acc: 250, expr: '60 + 40 + 70 + 80' }
    ];
    const summedUids = [];
    sumSeq.forEach((item) => {
      const node = findNode(item.uid);
      summedUids.push(item.uid);
      const states = {};
      summedUids.forEach((u) => {
        const nd = findNode(u);
        states[u] = {
          state: u === item.uid ? 'printing' : 'visited',
          tag: `+${nd.value}`,
          tagTone: 'amber'
        };
      });
      pushStep({
        ...SEC_SUM,
        file: 'tree.cpp',
        line: L.cpp.sumRet,
        callStack: `sumNodes(root=${item.val}) → total = ${item.acc}`,
        subtitle: `Tambahkan nilai node ${item.val}! Total sementara: ${item.expr} = ${item.acc}.`,
        nodeStates: states,
        marker: { x: node.x, y: node.y, color: '#f59e0b', label: `+${item.val}`, pulse: true },
        hudCard: { title: 'Total Nilai', value: String(item.acc), detail: `${item.expr} = ${item.acc}`, tone: 'amber' },
        duration: 1050
      });
    });

    ensureConsoleLine('sum', 'Total Nilai : ').tokens.push('250');
    pushStep({
      ...SEC_SUM,
      file: 'main.cpp',
      line: L.main.sumNodes,
      callStack: 'sumNodes(root) → 250',
      subtitle: 'Selesai! Total keseluruhan semua angka pada pohon BST adalah 250!',
      nodeStates: { n50: { state: 'found' }, n40: { state: 'found' }, n70: { state: 'found' }, n80: { state: 'found' } },
      hudCard: { title: 'Total Nilai', value: '250', detail: '60 + 40 + 70 + 80 = 250', tone: 'emerald' },
      highlightConsoleId: 'sum',
      duration: 1400
    });

    // --- 11. getHeight(root) ---
    const SEC_HEIGHT = { sectionId: 'getHeight', sectionLabel: '11. getHeight(root)', badge: { icon: '📏', label: 'Ukur Tinggi', tone: 'teal' } };

    pushStep({
      ...SEC_HEIGHT,
      file: 'main.cpp',
      line: L.main.getHeight,
      callStack: 'main() → getHeight(root)',
      subtitle: 'Ketiga: getHeight(root)! Yuk munculkan penggaris tingkat (level) untuk mengukur berapa tinggi pohon kita!',
      heightRuler: { visible: true, leftHeight: null, rightHeight: null, highlightSide: null, formula: 'Mengukur tinggi pohon...' },
      duration: 1200
    });

    pushStep({
      ...SEC_HEIGHT,
      file: 'tree.cpp',
      line: L.cpp.heightLeft,
      callStack: 'leftHeight = getHeight(root->left) → 1',
      subtitle: 'Ukur dulu cabang KIRI (node 40): hanya ada 1 tingkat, jadi leftHeight = 1.',
      nodeStates: { n40: { state: 'compare', tag: 'Tinggi = 1', tagTone: 'sky' } },
      heightRuler: { visible: true, leftHeight: 1, rightHeight: null, highlightSide: 'left', formula: 'Cabang Kiri = 1 tingkat' },
      duration: 1350
    });

    pushStep({
      ...SEC_HEIGHT,
      file: 'tree.cpp',
      line: L.cpp.heightRight,
      callStack: 'rightHeight = getHeight(root->right) → 2',
      subtitle: 'Sekarang ukur cabang KANAN (node 70 lalu turun ke 80): ada 2 tingkat, jadi rightHeight = 2!',
      nodeStates: {
        n40: { state: 'visited', tag: 'Kiri = 1', tagTone: 'sky' },
        n70: { state: 'printing', tag: 'Lv 2', tagTone: 'amber' },
        n80: { state: 'printing', tag: 'Lv 3', tagTone: 'amber' }
      },
      edgeStates: { n70: 'active', n80: 'active' },
      heightRuler: { visible: true, leftHeight: 1, rightHeight: 2, highlightSide: 'right', formula: 'Cabang Kiri (1) vs Cabang Kanan (2)' },
      duration: 1450
    });

    ensureConsoleLine('height', 'Tinggi Pohon: ').tokens.push('3');
    pushStep({
      ...SEC_HEIGHT,
      file: 'tree.cpp',
      line: L.cpp.heightRet,
      callStack: 'return 1 + max(1, 2) → 3',
      subtitle: 'Bandingkan kiri (1) vs kanan (2): ambil yang PALING TINGGI yaitu 2, lalu tambah 1 untuk root (60). Jadi Tinggi Pohon = 3!',
      nodeStates: {
        n50: { state: 'found', tag: 'Lv 1', tagTone: 'emerald' },
        n70: { state: 'found', tag: 'Lv 2', tagTone: 'emerald' },
        n80: { state: 'found', tag: 'Lv 3', tagTone: 'emerald' }
      },
      edgeStates: { n70: 'active', n80: 'active' },
      heightRuler: { visible: true, leftHeight: 1, rightHeight: 2, highlightSide: 'winner', formula: '1 + max(1, 2) = 3 Tingkat!' },
      highlightConsoleId: 'height',
      duration: 1700
    });

    // --- 12. getMinValue(root) ---
    const SEC_MIN = { sectionId: 'getMinValue', sectionLabel: '12. getMinValue(root)', badge: { icon: '⬅️', label: 'Nilai Terkecil', tone: 'sky' } };

    pushStep({
      ...SEC_MIN,
      file: 'main.cpp',
      line: L.main.getMin,
      callStack: 'main() → getMinValue(root)',
      subtitle: 'Keempat: getMinValue(root)! Karena di BST angka kecil selalu di KIRI, kita cukup meluncur terus ke kiri sampai mentok!',
      marker: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, color: '#0ea5e9', label: 'Start' },
      duration: 1200
    });

    pushStep({
      ...SEC_MIN,
      file: 'tree.cpp',
      line: L.cpp.minWhile,
      callStack: 'while (root->left != nullptr) → 60 → 40',
      subtitle: 'Cek root->left: ada node 40! Penanda meluncur menyusuri cabang kiri menuju 40.',
      nodeStates: { n50: { state: 'compare' }, n40: { state: 'compare' } },
      edgeStates: { n40: 'active' },
      marker: { x: LAYOUT.slots.L.x, y: LAYOUT.slots.L.y, color: '#0ea5e9', label: 'Belok Kiri' },
      duration: 1200
    });

    ensureConsoleLine('min', 'Nilai Min   : ').tokens.push('40');
    pushStep({
      ...SEC_MIN,
      file: 'tree.cpp',
      line: L.cpp.minRet,
      callStack: 'getMinValue(root) → return 40',
      subtitle: 'Cabang kiri 40 sudah nullptr (mentok paling kiri)! Jadi Nilai Terkecil di pohon BST adalah 40!',
      nodeStates: { n40: { state: 'found', tag: 'MIN = 40', tagTone: 'emerald' } },
      edgeStates: { n40: 'active' },
      marker: { x: LAYOUT.slots.L.x, y: LAYOUT.slots.L.y, color: '#10b981', label: 'Terkecil!', pulse: true },
      hudCard: { title: 'Nilai Terkecil (Min)', value: '40', detail: 'Paling ujung kiri!', tone: 'emerald' },
      highlightConsoleId: 'min',
      duration: 1500
    });

    // --- 13. getMaxValue(root) ---
    const SEC_MAX = { sectionId: 'getMaxValue', sectionLabel: '13. getMaxValue(root)', badge: { icon: '➡️', label: 'Nilai Terbesar', tone: 'amber' } };

    pushStep({
      ...SEC_MAX,
      file: 'main.cpp',
      line: L.main.getMax,
      callStack: 'main() → getMaxValue(root)',
      subtitle: 'Kelima (terakhir): getMaxValue(root)! Kebalikannya, angka besar selalu di KANAN — kita meluncur terus ke kanan sampai mentok!',
      marker: { x: LAYOUT.slots.root.x, y: LAYOUT.slots.root.y, color: '#f59e0b', label: 'Start' },
      duration: 1200
    });

    pushStep({
      ...SEC_MAX,
      file: 'tree.cpp',
      line: L.cpp.maxWhile,
      callStack: 'while (root->right != nullptr) → 60 → 70',
      subtitle: 'Dari 60, cabang kanan ada 70! Penanda meluncur ke kanan menuju node 70.',
      nodeStates: { n50: { state: 'compare' }, n70: { state: 'compare' } },
      edgeStates: { n70: 'active' },
      marker: { x: LAYOUT.slots.R.x, y: LAYOUT.slots.R.y, color: '#f59e0b', label: 'Kanan → 70' },
      duration: 1050
    });

    pushStep({
      ...SEC_MAX,
      file: 'tree.cpp',
      line: L.cpp.maxWhile,
      callStack: 'while (root->right != nullptr) → 70 → 80',
      subtitle: 'Dari 70, cabang kanan masih ada lagi yaitu 80! Lanjut meluncur ke kanan menuju 80.',
      nodeStates: { n70: { state: 'compare' }, n80: { state: 'compare' } },
      edgeStates: { n70: 'active', n80: 'active' },
      marker: { x: LAYOUT.slots.RR.x, y: LAYOUT.slots.RR.y, color: '#f59e0b', label: 'Kanan → 80' },
      duration: 1050
    });

    ensureConsoleLine('max', 'Nilai Max   : ').tokens.push('80');
    pushStep({
      ...SEC_MAX,
      file: 'tree.cpp',
      line: L.cpp.maxRet,
      callStack: 'getMaxValue(root) → return 80',
      subtitle: 'Cabang kanan 80 sudah nullptr (mentok paling kanan)! Jadi Nilai Terbesar di pohon BST adalah 80!',
      nodeStates: { n80: { state: 'found', tag: 'MAX = 80', tagTone: 'amber' } },
      edgeStates: { n70: 'active', n80: 'active' },
      marker: { x: LAYOUT.slots.RR.x, y: LAYOUT.slots.RR.y, color: '#f59e0b', label: 'Terbesar!', pulse: true },
      hudCard: { title: 'Nilai Terbesar (Max)', value: '80', detail: 'Paling ujung kanan!', tone: 'amber' },
      highlightConsoleId: 'max',
      duration: 1550
    });

    // Penutup
    pushStep({
      sectionId: 'finish',
      sectionLabel: 'Selesai — Ringkasan',
      badge: { icon: '🎉', label: 'Selesai!', tone: 'emerald' },
      file: 'main.cpp',
      line: L.main.returnZero,
      callStack: 'main() → return 0;',
      subtitle: 'Yeay! Semua 13 fungsi & prosedur ADT Binary Search Tree (BST) berhasil dijalankan lengkap! Terima kasih sudah belajar bersama!',
      nodeStates: { n50: { state: 'found' }, n40: { state: 'found' }, n70: { state: 'found' }, n80: { state: 'found' } },
      hudCard: { title: 'Demo BST Selesai!', value: '13/13', detail: 'Semua fungsi & ADT berhasil!', tone: 'emerald' },
      duration: 2400
    });

    return { steps, sections };
  }

  App.buildTimeline = buildTimeline;
  App.LAYOUT = LAYOUT;
})(window.BSTApp);
