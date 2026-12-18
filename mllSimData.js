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
      subtitle: 'Header ADT MLL (Code::Blocks)',
      lines: [
        '// [FILE: mll.h] - Header ADT Multi-Linked List (Hanya #include <iostream>)',
        '#ifndef MLL_H_INCLUDED',
        '#define MLL_H_INCLUDED',
        '#include <iostream>',
        'using namespace std;',
        '#define Nil NULL',
        '',
        '// --- BAGIAN 1: Relasi 1-to-N (Student -> Class) ---',
        'typedef struct ElmClass *adrClass;',
        'struct ElmClass {',
        '    string className;',
        '    adrClass next;',
        '};',
        'struct ListClass { adrClass first; };',
        '',
        'typedef struct ElmStudent *adrStudent;',
        'struct ElmStudent {',
        '    string id;',
        '    adrClass nextClass;   // Pointer relasi 1-to-N',
        '    adrStudent next;',
        '};',
        'struct ListStudent { adrStudent first; };',
        '',
        '// --- BAGIAN 2: Relasi M-to-N (Student -> List Course) ---',
        'typedef struct ElmCourse *adrCourse;',
        'struct ElmCourse {',
        '    string courseId;',
        '    adrCourse next;',
        '};',
        'struct ListCourse { adrCourse first; };',
        '',
        'typedef struct ElmStudentMN *adrStudentMN;',
        'struct ElmStudentMN {',
        '    string id;',
        '    ListCourse course;    // Child List di dalam Parent!',
        '    adrStudentMN next;',
        '};',
        'struct ListStudentMN { adrStudentMN first; };',
        '',
        '// Prototipe Primitif MLL (Wajib di .h untuk Code::Blocks)',
        'adrStudent searchStudent(ListStudent L1, string id);',
        'adrClass searchClass(ListClass L2, string cls);',
        'void deleteClassNode(ListClass &L2, adrClass Q);',
        'void setClass(ListStudent &L1, ListClass L2, string id, string cls);',
        'void delClass(ListStudent &L1, ListClass &L2, string cls);',
        'adrStudentMN searchStudentMN(ListStudentMN L1, string id);',
        'adrCourse searchCourse(ListCourse L2, string cid);',
        'void insertLastCourse(ListCourse &LC, adrCourse R);',
        'void deleteCourseNode(ListCourse &LC, string cid);',
        'void emptyList(ListCourse &LC);',
        'void deleteStudentNode(ListStudentMN &L1, string id);',
        'void addCourse(ListStudentMN &L1, ListCourse L2, string id, string cid);',
        'void delCourseStudent(ListStudentMN &L1, string id, string cid);',
        'void delStudent(ListStudentMN &L1, string id);',
        'void delCourseGlobal(ListStudentMN &L1, ListCourse &L2, string cid);',
        '',
        '#endif // MLL_H_INCLUDED'
      ]
    },

    'mll.cpp': {
      id: 'mll.cpp',
      label: 'mll.cpp',
      subtitle: 'Realisasi Primitif MLL',
      lines: [
        '// [FILE: mll.cpp] - Realisasi Primitif MLL (Code::Blocks)',
        '#include "mll.h"',
        '',
        '// 1. [1-to-N] Hubungkan Student P ke Class Q',
        'void setClass(ListStudent &L1, ListClass L2, string id, string cls) {',
        '    adrStudent P = searchStudent(L1, id);',
        '    adrClass   Q = searchClass(L2, cls);',
        '    if (P != Nil && Q != Nil) {',
        '        P->nextClass = Q;',
        '    }',
        '}',
        '',
        '// 2. [1-to-N] Hapus Class Q (WAJIB putus relasi dulu!)',
        'void delClass(ListStudent &L1, ListClass &L2, string cls) {',
        '    adrClass Q = searchClass(L2, cls);',
        '    if (Q != Nil) {',
        '        adrStudent P = L1.first;',
        '        while (P != Nil) {',
        '            if (P->nextClass == Q) {',
        '                P->nextClass = Nil; // anti dangling!',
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
        '    if (P != Nil && Q != Nil) {',
        '        adrCourse R = new ElmCourse; // alokasi baru',
        '        R->courseId = Q->courseId;   // duplikat info Q',
        '        R->next = Nil;',
        '        insertLastCourse(P->course, R);',
        '    }',
        '}',
        '',
        '// 4. [M-to-N] Hapus 1 Course milik 1 Student saja',
        'void delCourseStudent(ListStudentMN &L1, string id, string cid) {',
        '    adrStudentMN P = searchStudentMN(L1, id);',
        '    if (P != Nil) {',
        '        deleteCourseNode(P->course, cid);',
        '    }',
        '}',
        '',
        '// 5. [M-to-N] Hapus Student (Kosongkan Child dulu!)',
        'void delStudent(ListStudentMN &L1, string id) {',
        '    adrStudentMN P = searchStudentMN(L1, id);',
        '    if (P != Nil) {',
        '        emptyList(P->course);      // anti memory leak!',
        '        deleteStudentNode(L1, id);',
        '    }',
        '}',
        '',
        '// 6. [M-to-N] Hapus Course dari SEMUA Student + Master L2',
        'void delCourseGlobal(ListStudentMN &L1, ListCourse &L2, string cid) {',
        '    adrStudentMN P = L1.first;',
        '    while (P != Nil) {',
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
      subtitle: 'Driver MLL (Code::Blocks)',
      lines: [
        '// [FILE: main.cpp] - Driver Demo Multi-Linked List (Code::Blocks)',
        '#include <iostream>',
        '#include "mll.h"',
        'using namespace std;',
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

  function findLine(fileId, needle, startLine) {
    const lines = FILES[fileId].lines;
    const from = Math.max(0, (startLine || 1) - 1);
    for (let i = from; i < lines.length; i++) {
      if (lines[i].includes(needle)) return i + 1;
    }
    throw new Error('Line not found in ' + fileId + ': ' + needle);
  }

  const L_SET_SIG = findLine('mll.cpp', 'void setClass(');
  const L_DELC_SIG = findLine('mll.cpp', 'void delClass(');
  const L_ADD_SIG = findLine('mll.cpp', 'void addCourse(');
  const L_DELCS_SIG = findLine('mll.cpp', 'void delCourseStudent(');
  const L_DELS_SIG = findLine('mll.cpp', 'void delStudent(');
  const L_DELCG_SIG = findLine('mll.cpp', 'void delCourseGlobal(');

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
      setSig: L_SET_SIG,
      setFindP: findLine('mll.cpp', 'adrStudent P = searchStudent', L_SET_SIG),
      setFindQ: findLine('mll.cpp', 'adrClass   Q = searchClass', L_SET_SIG),
      setIf: findLine('mll.cpp', 'if (P != Nil && Q != Nil)', L_SET_SIG),
      setLink: findLine('mll.cpp', 'P->nextClass = Q;', L_SET_SIG),

      delCSig: L_DELC_SIG,
      delCFindQ: findLine('mll.cpp', 'adrClass Q = searchClass(L2, cls);', L_DELC_SIG),
      delCIfQ: findLine('mll.cpp', 'if (Q != Nil)', L_DELC_SIG),
      delCInitP: findLine('mll.cpp', 'adrStudent P = L1.first;', L_DELC_SIG),
      delCWhile: findLine('mll.cpp', 'while (P != Nil)', L_DELC_SIG),
      delCIf: findLine('mll.cpp', 'if (P->nextClass == Q)', L_DELC_SIG),
      delCNull: findLine('mll.cpp', 'P->nextClass = Nil;', L_DELC_SIG),
      delCNext: findLine('mll.cpp', 'P = P->next;', L_DELC_SIG),
      delCDelNode: findLine('mll.cpp', 'deleteClassNode(L2, Q);', L_DELC_SIG),

      addSig: L_ADD_SIG,
      addFindP: findLine('mll.cpp', 'adrStudentMN P = searchStudentMN', L_ADD_SIG),
      addFindQ: findLine('mll.cpp', 'adrCourse    Q = searchCourse', L_ADD_SIG),
      addIf: findLine('mll.cpp', 'if (P != Nil && Q != Nil)', L_ADD_SIG),
      addAlloc: findLine('mll.cpp', 'adrCourse R = new ElmCourse;', L_ADD_SIG),
      addDup: findLine('mll.cpp', 'R->courseId = Q->courseId;', L_ADD_SIG),
      addNext: findLine('mll.cpp', 'R->next = Nil;', L_ADD_SIG),
      addIns: findLine('mll.cpp', 'insertLastCourse(P->course, R);', L_ADD_SIG),

      delCSSig: L_DELCS_SIG,
      delCSFindP: findLine('mll.cpp', 'adrStudentMN P = searchStudentMN', L_DELCS_SIG),
      delCSIf: findLine('mll.cpp', 'if (P != Nil)', L_DELCS_SIG),
      delCSBody: findLine('mll.cpp', 'deleteCourseNode(P->course, cid);', L_DELCS_SIG),

      delSSig: L_DELS_SIG,
      delSFindP: findLine('mll.cpp', 'adrStudentMN P = searchStudentMN', L_DELS_SIG),
      delSIf: findLine('mll.cpp', 'if (P != Nil)', L_DELS_SIG),
      delSEmpty: findLine('mll.cpp', 'emptyList(P->course);', L_DELS_SIG),
      delSDel: findLine('mll.cpp', 'deleteStudentNode(L1, id);', L_DELS_SIG),

      delCGSig: L_DELCG_SIG,
      delCGInitP: findLine('mll.cpp', 'adrStudentMN P = L1.first;', L_DELCG_SIG),
      delCGWhile: findLine('mll.cpp', 'while (P != Nil)', L_DELCG_SIG),
      delCGLoopDel: findLine('mll.cpp', 'deleteCourseNode(P->course, cid);', L_DELCG_SIG),
      delCGNext: findLine('mll.cpp', 'P = P->next;', L_DELCG_SIG),
      delCGMaster: findLine('mll.cpp', 'deleteCourseNode(L2, cid);', L_DELCG_SIG)
    },
    main: {
      setAX: findLine('main.cpp', 'setClass(L1, L2, "A", "X")'),
      setBZ: findLine('main.cpp', 'setClass(L1, L2, "B", "Z")'),
      setDZ: findLine('main.cpp', 'setClass(L1, L2, "D", "Z")'),
      cout1n: findLine('main.cpp', 'Relasi 1-to-N aktif'),
      delZ: findLine('main.cpp', 'delClass(L1, L2, "Z")'),
      coutDelZ: findLine('main.cpp', 'Kelas Z dihapus aman'),
      addAX: findLine('main.cpp', 'addCourse(M1, L2Course, "A", "X")'),
      addAY: findLine('main.cpp', 'addCourse(M1, L2Course, "A", "Y")'),
      addCY: findLine('main.cpp', 'addCourse(M1, L2Course, "C", "Y")'),
      addDX: findLine('main.cpp', 'addCourse(M1, L2Course, "D", "X")'),
      addDZ: findLine('main.cpp', 'addCourse(M1, L2Course, "D", "Z")'),
      delAY: findLine('main.cpp', 'delCourseStudent(M1, "A", "Y")'),
      delStuD: findLine('main.cpp', 'delStudent(M1, "D")'),
      delGlobalX: findLine('main.cpp', 'delCourseGlobal(M1, L2Course, "X")'),
      coutDone: findLine('main.cpp', 'Semua operasi MLL selesai'),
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

    function reset1nStates() {
      s1n.students.forEach((s) => (s.state = 'normal'));
      s1n.classes.forEach((c) => (c.state = 'normal'));
      s1n.ptrP = null;
      s1n.ptrQ = null;
      s1n.bubble = null;
    }

    function runSetClass(mainLine, stuId, clsId, bubbleX, introSub, finalSub) {
      reset1nStates();
      const stu = s1n.students.find((s) => s.id === stuId);
      const cls = s1n.classes.find((c) => c.id === clsId);

      pushStep({
        ...SEC_1N,
        file: 'main.cpp',
        line: mainLine,
        callStack: `main() → setClass(L1, L2, "${stuId}", "${clsId}")`,
        subtitle: introSub || `Panggil setClass(L1, L2, "${stuId}", "${clsId}") dari main.cpp untuk menghubungkan Mahasiswa ${stuId} ke Kelas ${clsId}.`,
        scene: s1n,
        hudCard: { title: 'Mode Relasi', value: '1-to-N', detail: '4 Mahasiswa • 3 Kelas', tone: 'indigo' },
        duration: 1100
      });

      pushStep({
        ...SEC_1N,
        file: 'mll.cpp',
        line: L.cpp.setSig,
        callStack: `setClass(L1, L2, id="${stuId}", cls="${clsId}")`,
        subtitle: `Masuk ke prosedur setClass di mll.cpp dengan parameter id="${stuId}" dan cls="${clsId}".`,
        scene: s1n,
        duration: 900
      });

      s1n.ptrP = stuId;
      stu.state = 'active';
      s1n.bubble = { x: bubbleX, y: 182, text: `P ketemu Mahasiswa ${stuId}!`, tone: 'info' };
      pushStep({
        ...SEC_1N,
        file: 'mll.cpp',
        line: L.cpp.setFindP,
        callStack: `setClass → P = searchStudent(L1, "${stuId}")`,
        subtitle: `Baris 1: cari Mahasiswa ${stuId} di List L1. Pointer P menunjuk ke kotak ${stuId}!`,
        scene: s1n,
        duration: 1050
      });

      s1n.ptrQ = clsId;
      cls.state = 'active';
      s1n.bubble = { x: bubbleX, y: 182, text: `P=${stuId} & Q=${clsId} ketemu!`, tone: 'info' };
      pushStep({
        ...SEC_1N,
        file: 'mll.cpp',
        line: L.cpp.setFindQ,
        callStack: `setClass → Q = searchClass(L2, "${clsId}")`,
        subtitle: `Baris 2: cari Kelas ${clsId} di List L2. Pointer Q sekarang menunjuk ke Kelas ${clsId}!`,
        scene: s1n,
        duration: 1050
      });

      pushStep({
        ...SEC_1N,
        file: 'mll.cpp',
        line: L.cpp.setIf,
        callStack: `if (P != Nil && Q != Nil) → TRUE`,
        subtitle: `Cek kondisi if: apakah P (${stuId}) dan Q (${clsId}) keduanya tidak Nil? Benar! Lanjut ke baris berikutnya.`,
        scene: s1n,
        duration: 950
      });

      stu.nextClass = clsId;
      stu.state = 'found';
      cls.state = 'found';
      s1n.bubble = { x: bubbleX, y: 182, text: `${stuId}->nextClass = ${clsId} tersambung!`, tone: 'success' };
      pushStep({
        ...SEC_1N,
        file: 'mll.cpp',
        line: L.cpp.setLink,
        callStack: `P->nextClass = Q (${stuId} → ${clsId})`,
        subtitle: finalSub || `Eksekusi P->nextClass = Q! Panah biru dari kotak ${stuId} langsung menunjuk ke Kelas ${clsId}!`,
        scene: s1n,
        duration: 1200
      });
    }

    runSetClass(
      L.main.setAX, 'A', 'X', 240,
      'Kita mulai dari Relasi 1-to-N! Di atas ada List Mahasiswa L1 (A, B, C, D) dan di bawah ada List Kelas L2 (X, Y, Z). Panggil setClass("A", "X").',
      'Eksekusi P->nextClass = Q! Panah biru dari kotak A langsung menembak turun menunjuk Kelas X!'
    );
    runSetClass(
      L.main.setBZ, 'B', 'Z', 430,
      'Berikutnya di main.cpp, panggil setClass(L1, L2, "B", "Z") untuk menghubungkan Mahasiswa B ke Kelas Z.',
      'Eksekusi P->nextClass = Q! Lihat panah biru miring dari Mahasiswa B menuju Kelas Z!'
    );
    runSetClass(
      L.main.setDZ, 'D', 'Z', 560,
      'Sekarang panggil setClass(L1, L2, "D", "Z") — Mahasiswa D juga akan masuk ke Kelas Z!',
      'Sekarang D juga menunjuk Kelas Z! Persis Slide 14: 1 kelas (Z) bisa ditunjuk banyak mahasiswa (B & D), sementara C masih NIL.'
    );

    reset1nStates();
    addConsole('c1n', '1-to-N : ', 'A->X, B->Z, C->NIL, D->Z');
    pushStep({
      ...SEC_1N,
      file: 'main.cpp',
      line: L.main.cout1n,
      callStack: 'main() → cout << "Relasi 1-to-N aktif..."',
      subtitle: 'Kembali ke main.cpp: cetak status relasi 1-to-N ke Output Console!',
      scene: s1n,
      highlightConsoleId: 'c1n',
      hudCard: { title: 'Kelas Z', value: '2 Mhs', detail: 'Ditunjuk B dan D', tone: 'emerald' },
      duration: 1100
    });

    // ==================== 3. 1-to-N: delClass("Z") ====================
    const SEC_DELC = { sectionId: 'delClass', sectionLabel: '03. [1-to-N] delClass("Z") Anti-Dangling', badge: { icon: '🛡️', label: '1-to-N delClass', tone: 'rose' } };

    reset1nStates();
    pushStep({
      ...SEC_DELC,
      file: 'main.cpp',
      line: L.main.delZ,
      callStack: 'main() → delClass(L1, L2, "Z")',
      subtitle: 'Momen penting UAS! Dari main.cpp kita panggil delClass(L1, L2, "Z") untuk menghapus Kelas Z dengan aman.',
      scene: s1n,
      duration: 1100
    });

    pushStep({
      ...SEC_DELC,
      file: 'mll.cpp',
      line: L.cpp.delCSig,
      callStack: 'delClass(L1, L2, cls="Z")',
      subtitle: 'Masuk ke prosedur delClass di mll.cpp. Kita harus memutus semua panah yang menunjuk Z dulu sebelum menghapus Z!',
      scene: s1n,
      duration: 950
    });

    s1n.ptrQ = 'Z';
    s1n.classes[2].state = 'targetDelete';
    s1n.bubble = { x: 520, y: 365, text: 'Target hapus: Kelas Z! Jangan langsung delete!', tone: 'danger' };
    pushStep({
      ...SEC_DELC,
      file: 'mll.cpp',
      line: L.cpp.delCFindQ,
      callStack: 'Q = searchClass(L2, "Z")',
      subtitle: 'Baris 1: cari Kelas Z di L2. Q ketemu menunjuk Z — B dan D masih menunjuk ke Z, jadi jangan langsung dihapus!',
      scene: s1n,
      hudCard: { title: 'Target Hapus', value: 'Kelas Z', detail: 'Putus relasi dulu!', tone: 'amber' },
      duration: 1200
    });

    pushStep({
      ...SEC_DELC,
      file: 'mll.cpp',
      line: L.cpp.delCIfQ,
      callStack: 'if (Q != Nil) → TRUE',
      subtitle: 'Cek if (Q != Nil): Kelas Z memang ada di L2, jadi kita masuk ke blok pembersihan relasi.',
      scene: s1n,
      duration: 900
    });

    s1n.ptrP = 'A';
    s1n.students[0].state = 'active';
    s1n.bubble = { x: 185, y: 175, text: 'P mulai dari L1.first (Mahasiswa A)', tone: 'info' };
    pushStep({
      ...SEC_DELC,
      file: 'mll.cpp',
      line: L.cpp.delCInitP,
      callStack: 'adrStudent P = L1.first; (P = A)',
      subtitle: 'Siapkan pointer penyapu P mulai dari elemen pertama L1 (Mahasiswa A).',
      scene: s1n,
      duration: 1000
    });

    const scanOrder = [
      { idx: 0, id: 'A', bx: 185, match: false, curCls: 'X' },
      { idx: 1, id: 'B', bx: 355, match: true,  curCls: 'Z' },
      { idx: 2, id: 'C', bx: 485, match: false, curCls: 'NIL' },
      { idx: 3, id: 'D', bx: 600, match: true,  curCls: 'Z' }
    ];

    scanOrder.forEach((sc, i) => {
      const stu = s1n.students[sc.idx];
      s1n.students.forEach((s) => (s.state = 'normal'));
      s1n.ptrP = sc.id;
      stu.state = 'compare';
      s1n.bubble = { x: sc.bx, y: 175, text: `while: P = ${sc.id} != Nil`, tone: 'info' };
      pushStep({
        ...SEC_DELC,
        file: 'mll.cpp',
        line: L.cpp.delCWhile,
        callStack: `while (P != Nil) → P = ${sc.id}`,
        subtitle: `Cek loop while: P saat ini di Mahasiswa ${sc.id} (bukan Nil), masuk ke dalam loop.`,
        scene: s1n,
        duration: 850
      });

      s1n.bubble = {
        x: sc.bx, y: 175,
        text: sc.match ? `${sc.id}->nextClass == Z! (COCOK)` : `${sc.id}->nextClass (${sc.curCls}) != Z → Aman`,
        tone: sc.match ? 'danger' : 'info'
      };
      pushStep({
        ...SEC_DELC,
        file: 'mll.cpp',
        line: L.cpp.delCIf,
        callStack: `if (${sc.id}->nextClass == Q) → ${sc.match ? 'TRUE' : 'FALSE'}`,
        subtitle: sc.match
          ? `Cek if: ${sc.id}->nextClass menunjuk Z (sama dengan Q)! Masuk ke blok if untuk memutus panah.`
          : `Cek if: ${sc.id}->nextClass adalah ${sc.curCls} (bukan Z), jadi dilewati saja.`,
        scene: s1n,
        duration: 950
      });

      if (sc.match) {
        stu.state = 'targetDelete';
        stu.nextClass = null;
        s1n.bubble = { x: sc.bx, y: 175, text: `${sc.id}->nextClass = Nil!`, tone: 'danger' };
        pushStep({
          ...SEC_DELC,
          file: 'mll.cpp',
          line: L.cpp.delCNull,
          callStack: `${sc.id}->nextClass = Nil;`,
          subtitle: `Putus panah relasi! ${sc.id}->nextClass langsung diisi Nil agar tidak jadi dangling pointer.`,
          scene: s1n,
          duration: 1100
        });
      }

      const nextStu = scanOrder[i + 1];
      stu.state = 'normal';
      s1n.ptrP = nextStu ? nextStu.id : null;
      if (nextStu) s1n.students[nextStu.idx].state = 'active';
      s1n.bubble = { x: sc.bx, y: 175, text: nextStu ? `P = P->next (geser ke ${nextStu.id})` : 'P = P->next → Nil (selesai loop!)', tone: 'info' };
      pushStep({
        ...SEC_DELC,
        file: 'mll.cpp',
        line: L.cpp.delCNext,
        callStack: nextStu ? `P = P->next → ${nextStu.id}` : 'P = P->next → Nil',
        subtitle: nextStu
          ? `Geser pointer P ke mahasiswa berikutnya: ${nextStu.id}.`
          : `P sekarang menjadi Nil — seluruh L1 sudah disapu bersih dan loop while selesai!`,
        scene: s1n,
        duration: 850
      });
    });

    // Delete Z from L2
    s1n.ptrP = null;
    s1n.ptrQ = null;
    s1n.classes = s1n.classes.filter((c) => c.id !== 'Z');
    s1n.bubble = { x: 460, y: 320, text: 'Kelas Z resmi dihapus! 0 Dangling Pointer!', tone: 'success' };
    pushStep({
      ...SEC_DELC,
      file: 'mll.cpp',
      line: L.cpp.delCDelNode,
      callStack: 'deleteClassNode(L2, Q) → Z dihapus!',
      subtitle: 'Setelah semua panah ke Z aman diputus, barulah node Z dihapus dari L2! L2 sekarang tersisa X → Y → NIL.',
      scene: s1n,
      hudCard: { title: 'delClass Selesai', value: 'Aman ✓', detail: 'B & D jadi NIL, Z terhapus', tone: 'emerald' },
      duration: 1250
    });

    addConsole('cdelc', 'delClass : ', 'Z dihapus aman! L2 sisa [X -> Y]');
    pushStep({
      ...SEC_DELC,
      file: 'main.cpp',
      line: L.main.coutDelZ,
      callStack: 'main() → cout << "Kelas Z dihapus aman..."',
      subtitle: 'Kembali ke main.cpp dan cetak pesan sukses ke Output Console!',
      scene: s1n,
      highlightConsoleId: 'cdelc',
      duration: 1000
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

    function resetMnStates() {
      smn.students.forEach((s) => {
        s.state = 'normal';
        s.courses.forEach((c) => (c.state = 'normal'));
      });
      smn.masterCourses.forEach((c) => (c.state = 'normal'));
      smn.ptrP = null;
      smn.ptrQ = null;
      smn.stagingR = null;
      smn.bubble = null;
    }

    function runAddCourse(mainLine, stuId, cid, stageX, bubbleX, introSub, finalSub) {
      resetMnStates();
      const stu = smn.students.find((s) => s.id === stuId);
      const crs = smn.masterCourses.find((c) => c.id === cid);

      pushStep({
        ...SEC_ADD,
        file: 'main.cpp',
        line: mainLine,
        callStack: `main() → addCourse(M1, L2Course, "${stuId}", "${cid}")`,
        subtitle: introSub || `Di main.cpp, panggil addCourse(M1, L2Course, "${stuId}", "${cid}") untuk mendaftarkan matkul ${cid} ke Mahasiswa ${stuId}.`,
        scene: smn,
        hudCard: { title: 'Mode Relasi', value: 'M-to-N', detail: 'Child List per Mahasiswa', tone: 'indigo' },
        duration: 1050
      });

      pushStep({
        ...SEC_ADD,
        file: 'mll.cpp',
        line: L.cpp.addSig,
        callStack: `addCourse(L1, L2, id="${stuId}", cid="${cid}")`,
        subtitle: `Masuk ke prosedur addCourse di mll.cpp untuk Mahasiswa ${stuId} dan matkul ${cid}.`,
        scene: smn,
        duration: 850
      });

      smn.ptrP = stuId;
      stu.state = 'active';
      smn.bubble = { x: bubbleX, y: 240, text: `P ketemu Mahasiswa ${stuId}!`, tone: 'info' };
      pushStep({
        ...SEC_ADD,
        file: 'mll.cpp',
        line: L.cpp.addFindP,
        callStack: `P = searchStudentMN(L1, "${stuId}")`,
        subtitle: `Baris 1: cari Mahasiswa ${stuId} di L1. Pointer P sekarang menunjuk ${stuId}.`,
        scene: smn,
        duration: 950
      });

      smn.ptrQ = cid;
      crs.state = 'active';
      smn.bubble = { x: bubbleX, y: 240, text: `Q ketemu Master Course ${cid} di L2!`, tone: 'info' };
      pushStep({
        ...SEC_ADD,
        file: 'mll.cpp',
        line: L.cpp.addFindQ,
        callStack: `Q = searchCourse(L2, "${cid}")`,
        subtitle: `Baris 2: cari matkul ${cid} di Master List L2. Pointer Q menunjuk ${cid}.`,
        scene: smn,
        duration: 950
      });

      pushStep({
        ...SEC_ADD,
        file: 'mll.cpp',
        line: L.cpp.addIf,
        callStack: 'if (P != Nil && Q != Nil) → TRUE',
        subtitle: `Cek kondisi if: P (${stuId}) dan Q (${cid}) keduanya ditemukan! Lanjut membuat node duplikat R.`,
        scene: smn,
        duration: 850
      });

      smn.stagingR = { id: '?', x: stageX, y: 270, label: 'R (baru)' };
      smn.bubble = { x: bubbleX, y: 270, text: 'new ElmCourse → pesan kotak kosong R!', tone: 'info' };
      pushStep({
        ...SEC_ADD,
        file: 'mll.cpp',
        line: L.cpp.addAlloc,
        callStack: 'adrCourse R = new ElmCourse;',
        subtitle: `INGAT ATURAN M-to-N! Kita tidak boleh langsung memakai Q dari L2 — pesan kotak node BARU R di memori!`,
        scene: smn,
        duration: 1050
      });

      smn.stagingR = { id: cid, x: stageX, y: 270, label: `R (duplikat ${cid})` };
      smn.bubble = { x: bubbleX, y: 270, text: `R->courseId = Q->courseId ("${cid}")!`, tone: 'info' };
      pushStep({
        ...SEC_ADD,
        file: 'mll.cpp',
        line: L.cpp.addDup,
        callStack: `R->courseId = "${cid}";`,
        subtitle: `Salin isi courseId dari Q ("${cid}") ke dalam node baru R!`,
        scene: smn,
        duration: 950
      });

      pushStep({
        ...SEC_ADD,
        file: 'mll.cpp',
        line: L.cpp.addNext,
        callStack: 'R->next = Nil;',
        subtitle: `Atur R->next = Nil karena R akan menjadi elemen paling belakang di child list ${stuId}.`,
        scene: smn,
        duration: 850
      });

      smn.stagingR = null;
      stu.courses.push({ id: cid, state: 'found' });
      stu.state = 'found';
      smn.bubble = { x: bubbleX, y: 215, text: `R ("${cid}") masuk ke ${stuId}->course!`, tone: 'success' };
      pushStep({
        ...SEC_ADD,
        file: 'mll.cpp',
        line: L.cpp.addIns,
        callStack: `insertLastCourse(${stuId}->course, R)`,
        subtitle: finalSub || `Node duplikat R ("${cid}") resmi masuk ke Child List milik Mahasiswa ${stuId}! Master List L2 tetap utuh.`,
        scene: smn,
        duration: 1150
      });
    }

    runAddCourse(
      L.main.addAX, 'A', 'X', 185, 340,
      'Masuk Fase 2: Relasi M-to-N (Student–Course)! Setiap mahasiswa punya slot Child List (pink), dan di bawah ada Master List L2 (X, Y, Z). Panggil addCourse("A", "X").'
    );
    runAddCourse(L.main.addAY, 'A', 'Y', 185, 340);
    runAddCourse(L.main.addCY, 'C', 'Y', 455, 455);
    runAddCourse(L.main.addDX, 'D', 'X', 585, 480);
    runAddCourse(
      L.main.addDZ, 'D', 'Z', 585, 480,
      null,
      'Node R ("Z") masuk ke Child List D! Sekarang kanvas 100% persis Slide 22: A[X,Y], B[], C[Y], D[X,Z]!'
    );

    resetMnStates();
    addConsole('cmn1', 'M-to-N : ', 'A[X,Y]  B[]  C[Y]  D[X,Z]');

    // ==================== 5. delCourseStudent("A", "Y") ====================
    const SEC_DCS = { sectionId: 'delCourseStudent', sectionLabel: '05. [M-to-N] delCourseStudent("A","Y")', badge: { icon: '✂️', label: 'Batal 1 Matkul', tone: 'sky' } };

    pushStep({
      ...SEC_DCS,
      file: 'main.cpp',
      line: L.main.delAY,
      callStack: 'main() → delCourseStudent(M1, "A", "Y")',
      subtitle: 'Mahasiswa A batal mengambil matkul Y. Dari main.cpp, panggil delCourseStudent(M1, "A", "Y")!',
      scene: smn,
      highlightConsoleId: 'cmn1',
      hudCard: { title: 'Total Relasi', value: '5 Child', detail: 'A(2) B(0) C(1) D(2)', tone: 'emerald' },
      duration: 1050
    });

    pushStep({
      ...SEC_DCS,
      file: 'mll.cpp',
      line: L.cpp.delCSSig,
      callStack: 'delCourseStudent(L1, id="A", cid="Y")',
      subtitle: 'Masuk ke prosedur delCourseStudent di mll.cpp. Kita hanya akan menghapus Y milik A (C dan Master L2 tetap aman).',
      scene: smn,
      duration: 900
    });

    smn.ptrP = 'A';
    smn.students[0].state = 'active';
    smn.students[0].courses[1].state = 'targetDelete';
    smn.bubble = { x: 260, y: 255, text: 'P ketemu Mahasiswa A! Target: child Y.', tone: 'danger' };
    pushStep({
      ...SEC_DCS,
      file: 'mll.cpp',
      line: L.cpp.delCSFindP,
      callStack: 'P = searchStudentMN(L1, "A")',
      subtitle: 'Baris 1: cari Mahasiswa A di L1. Pointer P sekarang menunjuk ke Mahasiswa A.',
      scene: smn,
      duration: 1000
    });

    pushStep({
      ...SEC_DCS,
      file: 'mll.cpp',
      line: L.cpp.delCSIf,
      callStack: 'if (P != Nil) → TRUE',
      subtitle: 'Cek if (P != Nil): Mahasiswa A ditemukan! Lanjut hapus node Y dari child list A.',
      scene: smn,
      duration: 850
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
      subtitle: 'Eksekusi deleteCourseNode(P->course, "Y")! Node Y di bawah A lenyap, sedangkan Y di C dan Master L2 tetap utuh.',
      scene: smn,
      highlightConsoleId: 'cmn2',
      duration: 1200
    });

    // ==================== 6. delStudent("D") Anti Memory Leak ====================
    const SEC_DELS = { sectionId: 'delStudent', sectionLabel: '06. [M-to-N] delStudent("D") Anti Leak', badge: { icon: '🧹', label: 'delStudent', tone: 'amber' } };

    resetMnStates();
    pushStep({
      ...SEC_DELS,
      file: 'main.cpp',
      line: L.main.delStuD,
      callStack: 'main() → delStudent(M1, "D")',
      subtitle: 'Mahasiswa D mau dihapus (Slide 27)! Panggil delStudent(M1, "D") dari main.cpp.',
      scene: smn,
      duration: 1050
    });

    pushStep({
      ...SEC_DELS,
      file: 'mll.cpp',
      line: L.cpp.delSSig,
      callStack: 'delStudent(L1, id="D")',
      subtitle: 'Masuk ke prosedur delStudent di mll.cpp. Ingat: wajib kosongkan child list dulu supaya tidak memory leak!',
      scene: smn,
      duration: 900
    });

    smn.ptrP = 'D';
    smn.students[3].state = 'targetDelete';
    smn.students[3].courses.forEach((c) => (c.state = 'targetDelete'));
    smn.bubble = { x: 560, y: 268, text: 'P ketemu D (punya 2 child: X & Z)!', tone: 'danger' };
    pushStep({
      ...SEC_DELS,
      file: 'mll.cpp',
      line: L.cpp.delSFindP,
      callStack: 'P = searchStudentMN(L1, "D")',
      subtitle: 'Baris 1: cari Mahasiswa D di L1. Pointer P menunjuk ke D yang masih memiliki 2 child (X dan Z).',
      scene: smn,
      hudCard: { title: 'Anti Memory Leak', value: '2 Child', detail: 'Kosongkan X & Z dulu!', tone: 'amber' },
      duration: 1050
    });

    pushStep({
      ...SEC_DELS,
      file: 'mll.cpp',
      line: L.cpp.delSIf,
      callStack: 'if (P != Nil) → TRUE',
      subtitle: 'Cek if (P != Nil): D ditemukan! Lanjut kosongkan seluruh child list-nya.',
      scene: smn,
      duration: 850
    });

    smn.students[3].courses = [];
    smn.bubble = { x: 585, y: 170, text: 'emptyList(D->course) selesai! Child D kosong!', tone: 'info' };
    pushStep({
      ...SEC_DELS,
      file: 'mll.cpp',
      line: L.cpp.delSEmpty,
      callStack: 'emptyList(D->course) → X & Z dibebaskan!',
      subtitle: 'Eksekusi emptyList(P->course)! Kedua child (X dan Z) dibebaskan dari memori (0 byte bocor).',
      scene: smn,
      duration: 1150
    });

    smn.students = smn.students.filter((s) => s.id !== 'D');
    smn.ptrP = null;
    smn.bubble = { x: 520, y: 150, text: 'Mahasiswa D terhapus bersih tanpa memory leak!', tone: 'success' };
    addConsole('cmn3', 'delMhs   : ', 'D & semua child-nya dihapus bersih!');
    pushStep({
      ...SEC_DELS,
      file: 'mll.cpp',
      line: L.cpp.delSDel,
      callStack: 'deleteStudentNode(M1, "D") → selesai!',
      subtitle: 'Sekarang aman menjalankan deleteStudentNode(L1, "D")! L1 kini tersisa A → B → C → NIL.',
      scene: smn,
      highlightConsoleId: 'cmn3',
      duration: 1200
    });

    // ==================== 7. delCourseGlobal("X") ====================
    const SEC_DCG = { sectionId: 'delCourseGlobal', sectionLabel: '07. [M-to-N] delCourseGlobal("X")', badge: { icon: '🔥', label: 'Hapus Matkul Global', tone: 'rose' } };

    resetMnStates();
    pushStep({
      ...SEC_DCG,
      file: 'main.cpp',
      line: L.main.delGlobalX,
      callStack: 'main() → delCourseGlobal(M1, L2Course, "X")',
      subtitle: 'Terakhir (Slide 28): Mata kuliah X dihapus dari kurikulum! Panggil delCourseGlobal(M1, L2Course, "X").',
      scene: smn,
      duration: 1050
    });

    pushStep({
      ...SEC_DCG,
      file: 'mll.cpp',
      line: L.cpp.delCGSig,
      callStack: 'delCourseGlobal(L1, L2, cid="X")',
      subtitle: 'Masuk ke prosedur delCourseGlobal di mll.cpp. Kita sapu semua mahasiswa di L1 dulu, baru hapus X dari Master L2.',
      scene: smn,
      duration: 900
    });

    smn.ptrP = 'A';
    smn.ptrQ = 'X';
    smn.students[0].state = 'active';
    smn.masterCourses[0].state = 'targetDelete';
    smn.bubble = { x: 280, y: 215, text: 'P mulai dari L1.first (Mahasiswa A)', tone: 'info' };
    pushStep({
      ...SEC_DCG,
      file: 'mll.cpp',
      line: L.cpp.delCGInitP,
      callStack: 'adrStudentMN P = L1.first; (P = A)',
      subtitle: 'Siapkan pointer P di awal daftar mahasiswa (A).',
      scene: smn,
      duration: 900
    });

    const cgOrder = ['A', 'B', 'C'];
    cgOrder.forEach((stuId, i) => {
      const stu = smn.students.find((s) => s.id === stuId);
      smn.students.forEach((s) => (s.state = 'normal'));
      smn.ptrP = stuId;
      stu.state = 'active';
      const hasX = stu.courses.some((c) => c.id === 'X');
      if (hasX) stu.courses.forEach((c) => { if (c.id === 'X') c.state = 'targetDelete'; });

      pushStep({
        ...SEC_DCG,
        file: 'mll.cpp',
        line: L.cpp.delCGWhile,
        callStack: `while (P != Nil) → P = ${stuId}`,
        subtitle: `Cek loop while: P di Mahasiswa ${stuId} (bukan Nil), periksa child list-nya.`,
        scene: smn,
        duration: 800
      });

      if (hasX) {
        stu.courses = stu.courses.filter((c) => c.id !== 'X');
        smn.bubble = { x: 280, y: 215, text: `Ketemu X di ${stuId}->course → Dihapus!`, tone: 'danger' };
      } else {
        smn.bubble = { x: 400, y: 215, text: `${stuId}->course tidak punya X → Aman!`, tone: 'info' };
      }
      pushStep({
        ...SEC_DCG,
        file: 'mll.cpp',
        line: L.cpp.delCGLoopDel,
        callStack: `deleteCourseNode(${stuId}->course, "X")`,
        subtitle: hasX
          ? `Hapus salinan X dari child list Mahasiswa ${stuId}!`
          : `Periksa child list Mahasiswa ${stuId}: tidak ada matkul X, tidak ada yang dihapus.`,
        scene: smn,
        duration: 950
      });

      const nextId = cgOrder[i + 1] || null;
      stu.state = 'normal';
      smn.ptrP = nextId;
      pushStep({
        ...SEC_DCG,
        file: 'mll.cpp',
        line: L.cpp.delCGNext,
        callStack: nextId ? `P = P->next → ${nextId}` : 'P = P->next → Nil (loop selesai)',
        subtitle: nextId
          ? `Geser pointer P ke mahasiswa berikutnya: ${nextId}.`
          : `P menjadi Nil — semua mahasiswa selesai diperiksa!`,
        scene: smn,
        duration: 800
      });
    });

    smn.masterCourses = smn.masterCourses.filter((c) => c.id !== 'X');
    smn.ptrQ = null;
    smn.bubble = { x: 350, y: 315, text: 'X terhapus dari semua mahasiswa & Master L2!', tone: 'success' };
    pushStep({
      ...SEC_DCG,
      file: 'mll.cpp',
      line: L.cpp.delCGMaster,
      callStack: 'deleteCourseNode(L2, "X") → selesai!',
      subtitle: 'Setelah semua salinan X di mahasiswa bersih, barulah X dihapus dari Master List L2! Master L2 sekarang tersisa Y → Z → NIL.',
      scene: smn,
      hudCard: { title: 'Demo MLL Selesai!', value: '6/6 ✓', detail: '1-to-N & M-to-N tuntas!', tone: 'emerald' },
      duration: 1250
    });

    addConsole('cmn4', 'delCrsAll: ', 'X dihapus dari L1 & L2! Master sisa [Y -> Z]');
    pushStep({
      ...SEC_DCG,
      file: 'main.cpp',
      line: L.main.coutDone,
      callStack: 'main() → cout << "Semua operasi MLL selesai..."',
      subtitle: 'Kembali ke main.cpp dan cetak pesan selesai ke Output Console!',
      scene: smn,
      highlightConsoleId: 'cmn4',
      duration: 1000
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
