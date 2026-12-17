/* ==========================================================================
   mllSimData.js — Kode C++ & Generator Timeline 60fps untuk MLL Studio
   Mencakup ADT Multi-Linked List Relasi 1-to-N (Student-Class) &
   Relasi M-to-N (Student-Course) sesuai Slide 06 CDK2AAB4
   ========================================================================== */

window.MLLSim = (function () {
  'use strict';

  const FILES = {
    'mll.h': {
      id: 'mll.h',
      label: 'mll.h',
      subtitle: 'ADT MLL 1-to-N & M-to-N',
      lines: [
        '// [FILE: mll.h] - ADT Multi-Linked List (Slide 06)',
        '#include <string>',
        'using namespace std;',
        '',
        '// --- BAGIAN 1: Relasi 1-to-N (Student -> Class) ---',
        'typedef struct ElmClass *adrClass;',
        'struct ElmClass {',
        '    string className;',
        '    adrClass next;',
        '};',
        '',
        'typedef struct ElmStudent *adrStudent;',
        'struct ElmStudent {',
        '    string id;',
        '    adrClass nextClass;   // Pointer relasi 1-to-N',
        '    adrStudent next;',
        '};',
        '',
        '// --- BAGIAN 2: Relasi M-to-N (Student -> List Course) ---',
        'typedef struct ElmCourse *adrCourse;',
        'struct ElmCourse {',
        '    string courseId;',
        '    adrCourse next;',
        '};',
        'struct ListCourse { adrCourse first; };',
        '',
        'struct ElmStudentMN {',
        '    string id;',
        '    ListCourse course;    // Child List di dalam Parent!',
        '    ElmStudentMN *next;',
        '};'
      ]
    },

    'mll.cpp': {
      id: 'mll.cpp',
      label: 'mll.cpp',
      subtitle: 'Operasi 1-to-N & M-to-N',
      lines: [
        '// [FILE: mll.cpp] - Prosedur Primitif MLL (Slide 17-28)',
        '#include <iostream>',
        '#include "mll.h"',
        '',
        '// 1. [1-to-N] Hubungkan Student P ke Class Q',
        'void setClass(ListStudent &L1, ListClass L2, string id, string cls) {',
        '    adrStudent P = searchStudent(L1, id);',
        '    adrClass   Q = searchClass(L2, cls);',
        '    if (P != nullptr && Q != nullptr) {',
        '        P->nextClass = Q;',
        '    }',
        '}',
        '',
        '// 2. [1-to-N] Hapus Class Q (WAJIB putus relasi dulu!)',
        'void delClass(ListStudent &L1, ListClass &L2, string cls) {',
        '    adrClass Q = searchClass(L2, cls);',
        '    if (Q != nullptr) {',
        '        adrStudent P = L1.first;',
        '        while (P != nullptr) {',
        '            if (P->nextClass == Q) {',
        '                P->nextClass = nullptr; // anti dangling!',
        '            }',
        '            P = P->next;',
        '        }',
        '        deleteClassNode(L2, Q);',
        '    }',
        '}',
        '',
        '// 3. [M-to-N] Tambah Course ke Student (Duplikasi Q -> R)',
        'void addCourse(ListStudentMN &L1, ListCourse L2, string id, string cid) {',
        '    adrStudentMN P = searchStudentMN(L1, id);',
        '    adrCourse    Q = searchCourse(L2, cid);',
        '    if (P != nullptr && Q != nullptr) {',
        '        adrCourse R = new ElmCourse; // alokasi baru',
        '        R->courseId = Q->courseId;   // duplikat info Q',
        '        R->next = nullptr;',
        '        insertLastCourse(P->course, R);',
        '    }',
        '}',
        '',
        '// 4. [M-to-N] Hapus 1 Course milik 1 Student saja',
        'void delCourseStudent(ListStudentMN &L1, string id, string cid) {',
        '    adrStudentMN P = searchStudentMN(L1, id);',
        '    if (P != nullptr) {',
        '        deleteCourseNode(P->course, cid);',
        '    }',
        '}',
        '',
        '// 5. [M-to-N] Hapus Student (Kosongkan Child dulu!)',
        'void delStudent(ListStudentMN &L1, string id) {',
        '    adrStudentMN P = searchStudentMN(L1, id);',
        '    if (P != nullptr) {',
        '        emptyList(P->course);      // anti memory leak!',
        '        deleteStudentNode(L1, id);',
        '    }',
        '}',
        '',
        '// 6. [M-to-N] Hapus Course dari SEMUA Student + Master L2',
        'void delCourseGlobal(ListStudentMN &L1, ListCourse &L2, string cid) {',
        '    adrStudentMN P = L1.first;',
        '    while (P != nullptr) {',
        '        deleteCourseNode(P->course, cid);',
        '        P = P->next;',
        '    }',
        '    deleteCourseNode(L2, cid);',
        '}'
      ]
    },

    'main.cpp': {
      id: 'main.cpp',
      label: 'main.cpp',
      subtitle: 'Demo MLL 1-to-N & M-to-N',
      lines: [
        '// [FILE: main.cpp] - Demo Lengkap Multi-Linked List',
        '#include <iostream>',
        '#include "mll.h"',
        '',
        'int main() {',
        '    // === FASE 1: Relasi 1-to-N (Student - Class) ===',
        '    setClass(L1, L2, "A", "X");',
        '    setClass(L1, L2, "B", "Z");',
        '    setClass(L1, L2, "D", "Z");',
        '    cout << "Relasi 1-to-N aktif: A->X, B->Z, D->Z" << endl;',
        '    delClass(L1, L2, "Z");',
        '    cout << "Kelas Z dihapus aman tanpa dangling!" << endl;',
        '',
        '    // === FASE 2: Relasi M-to-N (Student - Course) ===',
        '    addCourse(M1, L2Course, "A", "X");',
        '    addCourse(M1, L2Course, "A", "Y");',
        '    addCourse(M1, L2Course, "C", "Y");',
        '    addCourse(M1, L2Course, "D", "X");',
        '    addCourse(M1, L2Course, "D", "Z");',
        '    delCourseStudent(M1, "A", "Y");',
        '    delStudent(M1, "D");',
        '    delCourseGlobal(M1, L2Course, "X");',
        '    cout << "Semua operasi MLL selesai 100%!" << endl;',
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
      top: findLine('mll.h', '// [FILE: mll.h]'),
      elmClass: findLine('mll.h', 'struct ElmClass {'),
      elmStu: findLine('mll.h', 'struct ElmStudent {'),
      nextClass: findLine('mll.h', 'adrClass nextClass;'),
      elmCourse: findLine('mll.h', 'struct ElmCourse {'),
      elmStuMN: findLine('mll.h', 'struct ElmStudentMN {'),
      childList: findLine('mll.h', 'ListCourse course;')
    },
    cpp: {
      setSig: findLine('mll.cpp', 'void setClass('),
      setFindP: findLine('mll.cpp', 'adrStudent P = searchStudent'),
      setFindQ: findLine('mll.cpp', 'adrClass   Q = searchClass'),
      setLink: findLine('mll.cpp', 'P->nextClass = Q;'),

      delCSig: findLine('mll.cpp', 'void delClass('),
      delCFindQ: findLine('mll.cpp', 'adrClass Q = searchClass(L2, cls);'),
      delCInitP: findLine('mll.cpp', 'adrStudent P = L1.first;'),
      delCWhile: findLine('mll.cpp', 'while (P != nullptr)'),
      delCIf: findLine('mll.cpp', 'if (P->nextClass == Q)'),
      delCNull: findLine('mll.cpp', 'P->nextClass = nullptr;'),
      delCDelNode: findLine('mll.cpp', 'deleteClassNode(L2, Q);'),

      addSig: findLine('mll.cpp', 'void addCourse('),
      addFindPQ: findLine('mll.cpp', 'adrStudentMN P = searchStudentMN'),
      addAlloc: findLine('mll.cpp', 'adrCourse R = new ElmCourse;'),
      addDup: findLine('mll.cpp', 'R->courseId = Q->courseId;'),
      addIns: findLine('mll.cpp', 'insertLastCourse(P->course, R);'),

      delCSSig: findLine('mll.cpp', 'void delCourseStudent('),
      delCSBody: findLine('mll.cpp', 'deleteCourseNode(P->course, cid);'),

      delSSig: findLine('mll.cpp', 'void delStudent('),
      delSEmpty: findLine('mll.cpp', 'emptyList(P->course);'),
      delSDel: findLine('mll.cpp', 'deleteStudentNode(L1, id);'),

      delCGSig: findLine('mll.cpp', 'void delCourseGlobal('),
      delCGWhile: findLine('mll.cpp', 'adrStudentMN P = L1.first;'),
      delCGLoopDel: findLine('mll.cpp', 'deleteCourseNode(P->course, cid);'),
      delCGMaster: findLine('mll.cpp', 'deleteCourseNode(L2, cid);')
    },
    main: {
      setAX: findLine('main.cpp', 'setClass(L1, L2, "A", "X")'),
      setBZ: findLine('main.cpp', 'setClass(L1, L2, "B", "Z")'),
      setDZ: findLine('main.cpp', 'setClass(L1, L2, "D", "Z")'),
      delZ: findLine('main.cpp', 'delClass(L1, L2, "Z")'),
      addAX: findLine('main.cpp', 'addCourse(M1, L2Course, "A", "X")'),
      addAY: findLine('main.cpp', 'addCourse(M1, L2Course, "A", "Y")'),
      addCY: findLine('main.cpp', 'addCourse(M1, L2Course, "C", "Y")'),
      addDX: findLine('main.cpp', 'addCourse(M1, L2Course, "D", "X")'),
      addDZ: findLine('main.cpp', 'addCourse(M1, L2Course, "D", "Z")'),
      delAY: findLine('main.cpp', 'delCourseStudent(M1, "A", "Y")'),
      delStuD: findLine('main.cpp', 'delStudent(M1, "D")'),
      delGlobalX: findLine('main.cpp', 'delCourseGlobal(M1, L2Course, "X")'),
      ret0: findLine('main.cpp', 'return 0;')
    }
  };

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
        engine: 'mll',
        sectionId: opts.sectionId,
        sectionLabel: opts.sectionLabel,
        badge: opts.badge || { icon: '🔗', label: 'MLL', tone: 'violet' },
        file: opts.file,
        line: opts.line,
        callStack: opts.callStack || '',
        subtitle: opts.subtitle,
        duration: opts.duration || 1400,
        mode: opts.mode || 'canvas',
        blueprintHighlight: opts.blueprintHighlight || null,
        scene: clone(opts.scene || {}),
        hudCard: opts.hudCard || null,
        consoleLines: clone(consoleLines),
        highlightConsoleId: opts.highlightConsoleId || null
      });
    }

    // ==================== 1. BLUEPRINT ADT ====================
    const SEC_BP = { sectionId: 'bp', sectionLabel: '01. Cetak Biru ADT MLL (mll.h)', badge: { icon: '📐', label: 'Cetak Biru MLL', tone: 'violet' } };

    pushStep({
      ...SEC_BP,
      mode: 'blueprint',
      blueprintHighlight: 'all',
      file: 'mll.h',
      line: L.h.top,
      callStack: 'file: mll.h — Struktur 1-to-N & M-to-N',
      subtitle: 'Selamat datang di MLL Studio! Sebelum kode jalan, yuk kenali cetak biru 2 pola Multi-Linked List paling penting di UAS: 1-to-N dan M-to-N!',
      duration: 1800
    });

    pushStep({
      ...SEC_BP,
      mode: 'blueprint',
      blueprintHighlight: '1ton',
      file: 'mll.h',
      line: L.h.nextClass,
      callStack: 'struct ElmStudent → adrClass nextClass;',
      subtitle: 'Pola 1-to-N (Student–Class): Setiap mahasiswa cuma punya 1 kelas, jadi cukup tambah 1 pointer nextClass di dalam ElmStudent untuk menunjuk ke ElmClass di L2!',
      duration: 1850
    });

    pushStep({
      ...SEC_BP,
      mode: 'blueprint',
      blueprintHighlight: 'mton',
      file: 'mll.h',
      line: L.h.childList,
      callStack: 'struct ElmStudentMN → ListCourse course;',
      subtitle: 'Pola M-to-N (Student–Course): Satu mahasiswa bisa ambil BANYAK matkul! Jadi di dalam ElmStudentMN kita tanamkan ListCourse (Child List) yang memanjang ke bawah!',
      duration: 1900
    });

    // ==================== 2. 1-to-N: setClass ====================
    const SEC_1N = { sectionId: 'setClass', sectionLabel: '02. [1-to-N] setClass(L1, L2)', badge: { icon: '🏫', label: '1-to-N setClass', tone: 'sky' } };

    // State 1-to-N
    let s1n = {
      variant: '1ton',
      students: [
        { id: 'A', nextClass: null, state: 'normal' },
        { id: 'B', nextClass: null, state: 'normal' },
        { id: 'C', nextClass: null, state: 'normal' },
        { id: 'D', nextClass: null, state: 'normal' }
      ],
      classes: [
        { id: 'X', state: 'normal' },
        { id: 'Y', state: 'normal' },
        { id: 'Z', state: 'normal' }
      ],
      ptrP: null,
      ptrQ: null,
      bubble: null
    };

    pushStep({
      ...SEC_1N,
      file: 'main.cpp',
      line: L.main.setAX,
      callStack: 'main() → setClass(L1, L2, "A", "X")',
      subtitle: 'Kita mulai dari Relasi 1-to-N! Di atas ada List Mahasiswa L1 (A, B, C, D) dan di bawah ada List Kelas L2 (X, Y, Z). Belum ada satu pun yang terhubung.',
      scene: s1n,
      hudCard: { title: 'Mode Relasi', value: '1-to-N', detail: '4 Mahasiswa • 3 Kelas', tone: 'indigo' }
    });

    s1n.ptrP = 'A';
    s1n.ptrQ = 'X';
    s1n.students[0].state = 'active';
    s1n.classes[0].state = 'active';
    s1n.bubble = { x: 240, y: 182, text: 'P ketemu (A) & Q ketemu (X)!', tone: 'info' };
    pushStep({
      ...SEC_1N,
      file: 'mll.cpp',
      line: L.cpp.setFindQ,
      callStack: 'setClass → P = A, Q = X',
      subtitle: 'Pointer P menemukan Mahasiswa A di L1, dan pointer Q menemukan Kelas X di L2. Keduanya tidak nullptr!',
      scene: s1n
    });

    s1n.students[0].nextClass = 'X';
    s1n.students[0].state = 'found';
    s1n.classes[0].state = 'found';
    s1n.bubble = { x: 240, y: 182, text: 'A->nextClass = X tersambung!', tone: 'success' };
    pushStep({
      ...SEC_1N,
      file: 'mll.cpp',
      line: L.cpp.setLink,
      callStack: 'P->nextClass = Q (A → X)',
      subtitle: 'Eksekusi P->nextClass = Q! Panah biru dari kotak A langsung menembak turun menunjuk Kelas X!',
      scene: s1n
    });

    // B -> Z
    s1n.students.forEach((s) => (s.state = 'normal'));
    s1n.classes.forEach((c) => (c.state = 'normal'));
    s1n.ptrP = 'B';
    s1n.ptrQ = 'Z';
    s1n.students[1].nextClass = 'Z';
    s1n.students[1].state = 'found';
    s1n.classes[2].state = 'found';
    s1n.bubble = { x: 430, y: 182, text: 'B->nextClass = Z tersambung!', tone: 'success' };
    pushStep({
      ...SEC_1N,
      file: 'main.cpp',
      line: L.main.setBZ,
      callStack: 'setClass(L1, L2, "B", "Z") → B → Z',
      subtitle: 'Berikutnya setClass("B", "Z"): Mahasiswa B dihubungkan ke Kelas Z. Lihat panah biru miring dari B ke Z!',
      scene: s1n
    });

    // D -> Z
    s1n.students.forEach((s) => (s.state = 'normal'));
    s1n.classes.forEach((c) => (c.state = 'normal'));
    s1n.ptrP = 'D';
    s1n.ptrQ = 'Z';
    s1n.students[3].nextClass = 'Z';
    s1n.students[3].state = 'found';
    s1n.classes[2].state = 'found';
    s1n.bubble = { x: 560, y: 182, text: 'D->nextClass = Z (1 kelas banyak mhs!)', tone: 'success' };
    addConsole('c1n', '1-to-N : ', 'A->X, B->Z, C->NIL, D->Z');
    pushStep({
      ...SEC_1N,
      file: 'main.cpp',
      line: L.main.setDZ,
      callStack: 'setClass(L1, L2, "D", "Z") → D → Z',
      subtitle: 'Sekarang D juga masuk Kelas Z! Persis Slide 14: 1 kelas (Z) bisa ditunjuk banyak mahasiswa (B & D), sementara C masih NIL.',
      scene: s1n,
      highlightConsoleId: 'c1n',
      hudCard: { title: 'Kelas Z', value: '2 Mhs', detail: 'Ditunjuk B dan D', tone: 'emerald' }
    });

    // ==================== 3. 1-to-N: delClass("Z") ====================
    const SEC_DELC = { sectionId: 'delClass', sectionLabel: '03. [1-to-N] delClass("Z") Anti-Dangling', badge: { icon: '🛡️', label: '1-to-N delClass', tone: 'rose' } };

    s1n.students.forEach((s) => (s.state = 'normal'));
    s1n.classes.forEach((c) => (c.state = 'normal'));
    s1n.ptrP = null;
    s1n.ptrQ = 'Z';
    s1n.classes[2].state = 'targetDelete';
    s1n.bubble = { x: 520, y: 365, text: 'Target hapus: Kelas Z! Jangan langsung delete!', tone: 'danger' };
    pushStep({
      ...SEC_DELC,
      file: 'mll.cpp',
      line: L.cpp.delCFindQ,
      callStack: 'delClass(L1, L2, "Z") → Q = Z',
      subtitle: 'Momen penting UAS! Kita mau menghapus Kelas Z. Q ketemu di Z, tapi B dan D masih menunjuk ke Z — kalau langsung dihapus jadi dangling pointer!',
      scene: s1n,
      hudCard: { title: 'Target Hapus', value: 'Kelas Z', detail: 'Putus relasi dulu!', tone: 'amber' }
    });

    // Scan A
    s1n.ptrP = 'A';
    s1n.students[0].state = 'compare';
    s1n.bubble = { x: 185, y: 175, text: 'A->nextClass (X) != Z → Aman, lanjut!', tone: 'info' };
    pushStep({
      ...SEC_DELC,
      file: 'mll.cpp',
      line: L.cpp.delCIf,
      callStack: 'while P != nullptr → cek A',
      subtitle: 'Mulai sapu L1 dari depan (P = A). Cek A->nextClass: menunjuk X (bukan Z), jadi dibiarkan saja!',
      scene: s1n
    });

    // Scan B -> unlink!
    s1n.students[0].state = 'normal';
    s1n.ptrP = 'B';
    s1n.students[1].state = 'targetDelete';
    s1n.students[1].nextClass = null;
    s1n.bubble = { x: 355, y: 175, text: 'B->nextClass == Z! Putus jadi nullptr!', tone: 'danger' };
    pushStep({
      ...SEC_DELC,
      file: 'mll.cpp',
      line: L.cpp.delCNull,
      callStack: 'B->nextClass = nullptr;',
      subtitle: 'P geser ke B: ketemu B->nextClass == Q (Z)! Langsung kita putus panah B menjadi nullptr!',
      scene: s1n
    });

    // Scan C -> NIL, Scan D -> unlink!
    s1n.students[1].state = 'normal';
    s1n.ptrP = 'D';
    s1n.students[3].state = 'targetDelete';
    s1n.students[3].nextClass = null;
    s1n.bubble = { x: 600, y: 175, text: 'C sudah NIL. D->nextClass == Z → Putus!', tone: 'danger' };
    pushStep({
      ...SEC_DELC,
      file: 'mll.cpp',
      line: L.cpp.delCNull,
      callStack: 'D->nextClass = nullptr;',
      subtitle: 'P melewati C (sudah NIL), lalu sampai di D: D->nextClass == Z juga kita putus jadi nullptr! Sekarang tidak ada satu pun yang menunjuk Z!',
      scene: s1n
    });

    // Delete Z from L2
    s1n.students[3].state = 'normal';
    s1n.ptrP = null;
    s1n.ptrQ = null;
    s1n.classes = s1n.classes.filter((c) => c.id !== 'Z');
    s1n.bubble = { x: 460, y: 320, text: 'Kelas Z resmi dihapus! 0 Dangling Pointer!', tone: 'success' };
    addConsole('cdelc', 'delClass : ', 'Z dihapus aman! L2 sisa [X -> Y]');
    pushStep({
      ...SEC_DELC,
      file: 'mll.cpp',
      line: L.cpp.delCDelNode,
      callStack: 'deleteClassNode(L2, Q) → selesai!',
      subtitle: 'Setelah semua panah ke Z aman diputus, barulah node Z dihapus dari L2! L2 sekarang tersisa X → Y → NIL.',
      scene: s1n,
      highlightConsoleId: 'cdelc',
      hudCard: { title: 'delClass Selesai', value: 'Aman ✓', detail: 'B & D jadi NIL, Z terhapus', tone: 'emerald' }
    });

    // ==================== 4. M-to-N: addCourse (Duplikasi Q -> R) ====================
    const SEC_ADD = { sectionId: 'addCourse', sectionLabel: '04. [M-to-N] addCourse (Duplikasi Q→R)', badge: { icon: '📚', label: 'M-to-N addCourse', tone: 'violet' } };

    let smn = {
      variant: 'mton',
      students: [
        { id: 'A', courses: [], state: 'normal' },
        { id: 'B', courses: [], state: 'normal' },
        { id: 'C', courses: [], state: 'normal' },
        { id: 'D', courses: [], state: 'normal' }
      ],
      masterCourses: [
        { id: 'X', state: 'normal' },
        { id: 'Y', state: 'normal' },
        { id: 'Z', state: 'normal' }
      ],
      ptrP: null,
      ptrQ: null,
      stagingR: null,
      bubble: null
    };

    pushStep({
      ...SEC_ADD,
      file: 'main.cpp',
      line: L.main.addAX,
      callStack: 'main() → addCourse(M1, L2Course, "A", "X")',
      subtitle: 'Masuk Fase 2: Relasi M-to-N (Student–Course)! Setiap mahasiswa punya slot Child List (pink) di tengah, dan di bawah ada Master List L2 (X, Y, Z).',
      scene: smn,
      hudCard: { title: 'Mode Relasi', value: 'M-to-N', detail: 'Child List per Mahasiswa', tone: 'indigo' }
    });

    smn.ptrP = 'A';
    smn.ptrQ = 'X';
    smn.students[0].state = 'active';
    smn.masterCourses[0].state = 'active';
    smn.stagingR = { id: 'X', x: 185, y: 270, label: 'R (duplikat X)' };
    smn.bubble = { x: 350, y: 270, text: 'allocate(R) lalu R->courseId = Q->courseId!', tone: 'info' };
    pushStep({
      ...SEC_ADD,
      file: 'mll.cpp',
      line: L.cpp.addDup,
      callStack: 'addCourse → allocate(R); R->courseId = "X"',
      subtitle: 'INGAT ATURAN M-to-N (Slide 25)! Kita TIDAK boleh langsung pakai node Q dari L2 — kita wajib buat node BARU R dan salin info Q ke R!',
      scene: smn
    });

    smn.stagingR = null;
    smn.students[0].courses.push({ id: 'X', state: 'found' });
    smn.students[0].state = 'found';
    smn.bubble = { x: 260, y: 210, text: 'R ("X") masuk ke Child List A->course!', tone: 'success' };
    pushStep({
      ...SEC_ADD,
      file: 'mll.cpp',
      line: L.cpp.addIns,
      callStack: 'insertLastCourse(A->course, R)',
      subtitle: 'Node duplikat R ("X") resmi masuk ke Child List milik Mahasiswa A! Master List L2 tetap utuh tak terganggu.',
      scene: smn
    });

    // Tambah A->Y
    smn.students[0].courses[0].state = 'normal';
    smn.masterCourses[0].state = 'normal';
    smn.ptrQ = 'Y';
    smn.masterCourses[1].state = 'active';
    smn.students[0].courses.push({ id: 'Y', state: 'found' });
    smn.bubble = { x: 295, y: 255, text: 'Duplikat Y masuk ke belakang X di A->course!', tone: 'success' };
    pushStep({
      ...SEC_ADD,
      file: 'main.cpp',
      line: L.main.addAY,
      callStack: 'addCourse("A", "Y") → A: [X → Y]',
      subtitle: 'Tambahkan matkul Y ke Mahasiswa A! Child list A memanjang ke bawah: X → Y → NIL.',
      scene: smn
    });

    // Tambah C->Y, D->X, D->Z (persis Slide 22!)
    smn.students[0].state = 'normal';
    smn.students[0].courses.forEach((c) => (c.state = 'normal'));
    smn.masterCourses.forEach((c) => (c.state = 'normal'));
    smn.ptrP = 'D';
    smn.ptrQ = 'Z';
    smn.students[2].courses.push({ id: 'Y', state: 'found' });
    smn.students[3].courses.push({ id: 'X', state: 'found' }, { id: 'Z', state: 'found' });
    smn.bubble = { x: 520, y: 265, text: 'Persis Slide 22: A[X,Y], B[], C[Y], D[X,Z]!', tone: 'success' };
    addConsole('cmn1', 'M-to-N : ', 'A[X,Y]  B[]  C[Y]  D[X,Z]');
    pushStep({
      ...SEC_ADD,
      file: 'main.cpp',
      line: L.main.addDZ,
      callStack: 'addCourse selesai → struktur persis Slide 22!',
      subtitle: 'Kita isi juga C mengambil Y, serta D mengambil X dan Z! Sekarang kanvas 100% persis gambar Slide 22!',
      scene: smn,
      highlightConsoleId: 'cmn1',
      hudCard: { title: 'Total Relasi', value: '5 Child', detail: 'A(2) B(0) C(1) D(2)', tone: 'emerald' }
    });

    // ==================== 5. delCourseStudent("A", "Y") ====================
    const SEC_DCS = { sectionId: 'delCourseStudent', sectionLabel: '05. [M-to-N] delCourseStudent("A","Y")', badge: { icon: '✂️', label: 'Batal 1 Matkul', tone: 'sky' } };

    smn.students.forEach((s) => { s.state = 'normal'; s.courses.forEach((c) => (c.state = 'normal')); });
    smn.ptrP = 'A';
    smn.ptrQ = null;
    smn.students[0].state = 'active';
    smn.students[0].courses[1].state = 'targetDelete';
    smn.bubble = { x: 260, y: 255, text: 'Hapus Y hanya dari child list A! L2 tetap utuh!', tone: 'danger' };
    pushStep({
      ...SEC_DCS,
      file: 'mll.cpp',
      line: L.cpp.delCSSig,
      callStack: 'delCourseStudent(M1, "A", "Y")',
      subtitle: 'Mahasiswa A batal mengambil matkul Y. Kita cari P = A, lalu hapus node Y HANYA di dalam P->course (Master L2 & matkul Y milik C tidak tersentuh!).',
      scene: smn
    });

    smn.students[0].courses = smn.students[0].courses.filter((c) => c.id !== 'Y');
    smn.students[0].state = 'found';
    smn.bubble = { x: 260, y: 215, text: 'Y di A terhapus! Sisa A:[X]. Y di C & L2 aman!', tone: 'success' };
    addConsole('cmn2', 'delCrsMhs: ', 'A batal Y → A:[X]');
    pushStep({
      ...SEC_DCS,
      file: 'mll.cpp',
      line: L.cpp.delCSBody,
      callStack: 'deleteCourseNode(A->course, "Y")',
      subtitle: 'Beres! Node Y di bawah A lenyap, sedangkan Y di bawah C dan Y di Master List L2 tetap utuh.',
      scene: smn,
      highlightConsoleId: 'cmn2'
    });

    // ==================== 6. delStudent("D") Anti Memory Leak ====================
    const SEC_DELS = { sectionId: 'delStudent', sectionLabel: '06. [M-to-N] delStudent("D") Anti Leak', badge: { icon: '🧹', label: 'delStudent', tone: 'amber' } };

    smn.students[0].state = 'normal';
    smn.ptrP = 'D';
    smn.students[3].state = 'targetDelete';
    smn.students[3].courses.forEach((c) => (c.state = 'targetDelete'));
    smn.bubble = { x: 585, y: 268, text: 'WAJIB emptyList(D->course) dulu sebelum delete D!', tone: 'danger' };
    pushStep({
      ...SEC_DELS,
      file: 'mll.cpp',
      line: L.cpp.delSEmpty,
      callStack: 'delStudent(M1, "D") → emptyList(D->course)',
      subtitle: 'Mahasiswa D mau dihapus (Slide 27)! Langkah pertama yang WAJIB: kosongkan dulu semua child list-nya (X & Z) supaya tidak terjadi memory leak!',
      scene: smn,
      hudCard: { title: 'Anti Memory Leak', value: '2 Child', detail: 'Kosongkan X & Z dulu!', tone: 'amber' }
    });

    smn.students[3].courses = [];
    smn.bubble = { x: 615, y: 170, text: 'Child D kosong! Sekarang aman delete parent D!', tone: 'info' };
    pushStep({
      ...SEC_DELS,
      file: 'mll.cpp',
      line: L.cpp.delSDel,
      callStack: 'deleteStudentNode(M1, "D")',
      subtitle: 'Child list milik D sudah bersih (0 byte bocor). Sekarang kita hapus node induk D dari L1 dan set C->next = nullptr!',
      scene: smn
    });

    smn.students = smn.students.filter((s) => s.id !== 'D');
    smn.ptrP = null;
    smn.bubble = { x: 520, y: 150, text: 'Mahasiswa D terhapus bersih tanpa memory leak!', tone: 'success' };
    addConsole('cmn3', 'delMhs   : ', 'D & semua child-nya dihapus bersih!');
    pushStep({
      ...SEC_DELS,
      file: 'main.cpp',
      line: L.main.delStuD,
      callStack: 'delStudent("D") selesai!',
      subtitle: 'Mahasiswa D dan seluruh matkulnya telah dibersihkan sempurna. L1 sekarang berisi A → B → C → NIL.',
      scene: smn,
      highlightConsoleId: 'cmn3'
    });

    // ==================== 7. delCourseGlobal("X") ====================
    const SEC_DCG = { sectionId: 'delCourseGlobal', sectionLabel: '07. [M-to-N] delCourseGlobal("X")', badge: { icon: '🔥', label: 'Hapus Matkul Global', tone: 'rose' } };

    smn.ptrP = 'A';
    smn.ptrQ = 'X';
    smn.students[0].state = 'active';
    smn.students[0].courses[0].state = 'targetDelete';
    smn.masterCourses[0].state = 'targetDelete';
    smn.bubble = { x: 280, y: 215, text: 'Sapu semua L1: ketemu X di A->course → Hapus!', tone: 'danger' };
    pushStep({
      ...SEC_DCG,
      file: 'mll.cpp',
      line: L.cpp.delCGLoopDel,
      callStack: 'delCourseGlobal("X") → loop P = A..C',
      subtitle: 'Terakhir (Slide 28): Mata kuliah X dihapus dari kurikulum! Loop menyapu semua mahasiswa (A, B, C) dan menghapus X dari child list A!',
      scene: smn
    });

    smn.students[0].courses = [];
    smn.students[0].state = 'normal';
    smn.ptrP = null;
    smn.masterCourses = smn.masterCourses.filter((c) => c.id !== 'X');
    smn.ptrQ = null;
    smn.bubble = { x: 350, y: 315, text: 'X terhapus dari semua mahasiswa & Master L2!', tone: 'success' };
    addConsole('cmn4', 'delCrsAll: ', 'X dihapus dari L1 & L2! Master sisa [Y -> Z]');
    pushStep({
      ...SEC_DCG,
      file: 'mll.cpp',
      line: L.cpp.delCGMaster,
      callStack: 'deleteCourseNode(L2, "X") → selesai!',
      subtitle: 'Setelah semua salinan X di mahasiswa bersih, barulah X dihapus dari Master List L2! Master L2 sekarang tersisa Y → Z → NIL.',
      scene: smn,
      highlightConsoleId: 'cmn4',
      hudCard: { title: 'Demo MLL Selesai!', value: '6/6 ✓', detail: '1-to-N & M-to-N tuntas!', tone: 'emerald' }
    });

    pushStep({
      sectionId: 'finish',
      sectionLabel: 'Selesai — Ringkasan MLL',
      badge: { icon: '🎉', label: 'Selesai!', tone: 'emerald' },
      file: 'main.cpp',
      line: L.main.ret0,
      callStack: 'main() → return 0;',
      subtitle: 'Keren banget! Kamu baru saja melihat seluruh operasi inti Multi-Linked List (1-to-N & M-to-N) persis sesuai Slide 06 tanpa bug dangling pointer atau memory leak!',
      scene: smn,
      hudCard: { title: 'MLL Studio Tuntas', value: '100%', detail: 'Siap hadapi soal MLL UAS!', tone: 'emerald' },
      duration: 2200
    });

    return { steps, sections };
  }

  return {
    FILES,
    buildTimeline
  };
})();
