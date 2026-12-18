/* ==========================================================================
   codeData.js — Kode Referensi C++ Verbatim (tree.h, tree.cpp, main.cpp)
   + Syntax Highlighter aman (tanpa innerHTML tak tersanitasi)
   ========================================================================== */

window.BSTApp = window.BSTApp || {};

(function (App) {
  'use strict';

  const FILES = {
    'tree.h': {
      id: 'tree.h',
      label: 'tree.h',
      subtitle: 'Header ADT BST (Code::Blocks)',
      lines: [
        '// [FILE: tree.h] - Header ADT BST (Hanya #include <iostream>)',
        '#ifndef TREE_H_INCLUDED',
        '#define TREE_H_INCLUDED',
        '#include <iostream>',
        'using namespace std;',
        '#define Nil NULL',
        '',
        'typedef int infotype;',
        'typedef struct Node *adrNode;',
        '',
        'struct Node {',
        '    infotype info;',
        '    adrNode left;',
        '    adrNode right;',
        '};',
        '',
        '// Prototipe 13 Primitif BST (Wajib di .h untuk Code::Blocks)',
        'void createTree(adrNode &root);',
        'adrNode createNode(infotype x);',
        'void insertNode(adrNode &root, adrNode p);',
        'adrNode searchNode(adrNode root, infotype x);',
        'void deleteNode(adrNode &root, infotype x);',
        'void printPreOrder(adrNode root);',
        'void printInOrder(adrNode root);',
        'void printPostOrder(adrNode root);',
        'int countNodes(adrNode root);',
        'int sumNodes(adrNode root);',
        'int getHeight(adrNode root);',
        'infotype getMinValue(adrNode root);',
        'infotype getMaxValue(adrNode root);',
        '',
        '#endif // TREE_H_INCLUDED'
      ]
    },

    'tree.cpp': {
      id: 'tree.cpp',
      label: 'tree.cpp',
      subtitle: 'Realisasi 13 Primitif BST',
      lines: [
        '// [FILE: tree.cpp] - Realisasi Primitif BST (Code::Blocks)',
        '#include "tree.h"',
        '',
        '// 1. Membuat pohon kosong',
        'void createTree(adrNode &root) {',
        '    root = Nil;',
        '}',
        '',
        '// 2. Membuat node baru (alokasi)',
        'adrNode createNode(infotype x) {',
        '    adrNode p = new Node;',
        '    p->info = x;',
        '    p->left = Nil;',
        '    p->right = Nil;',
        '    return p;',
        '}',
        '',
        '// 3. Menyisipkan node ke BST',
        'void insertNode(adrNode &root, adrNode p) {',
        '    if (root == Nil) {',
        '        root = p;',
        '    } else if (p->info < root->info) {',
        '        insertNode(root->left, p);',
        '    } else if (p->info > root->info) {',
        '        insertNode(root->right, p);',
        '    }',
        '}',
        '',
        '// 4. Mencari nilai x di BST',
        'adrNode searchNode(adrNode root, infotype x) {',
        '    if (root == Nil || root->info == x) {',
        '        return root;',
        '    } else if (x < root->info) {',
        '        return searchNode(root->left, x);',
        '    } else {',
        '        return searchNode(root->right, x);',
        '    }',
        '}',
        '',
        '// 5. Menghapus node bernilai x (3 Kasus)',
        'void deleteNode(adrNode &root, infotype x) {',
        '    if (root == Nil) return;',
        '    if (x < root->info) {',
        '        deleteNode(root->left, x);',
        '    } else if (x > root->info) {',
        '        deleteNode(root->right, x);',
        '    } else {',
        '        if (root->left == Nil && root->right == Nil) {',
        '            delete root;',
        '            root = Nil;',
        '        } else if (root->left == Nil) {',
        '            adrNode temp = root;',
        '            root = root->right;',
        '            delete temp;',
        '        } else if (root->right == Nil) {',
        '            adrNode temp = root;',
        '            root = root->left;',
        '            delete temp;',
        '        } else {',
        '            infotype minRight = getMinValue(root->right);',
        '            root->info = minRight;',
        '            deleteNode(root->right, minRight);',
        '        }',
        '    }',
        '}',
        '',
        '// 6. Cetak Pre-Order (Atas - Kiri - Kanan)',
        'void printPreOrder(adrNode root) {',
        '    if (root != Nil) {',
        '        cout << root->info << " ";',
        '        printPreOrder(root->left);',
        '        printPreOrder(root->right);',
        '    }',
        '}',
        '',
        '// 7. Cetak In-Order (Kiri - Atas - Kanan)',
        'void printInOrder(adrNode root) {',
        '    if (root != Nil) {',
        '        printInOrder(root->left);',
        '        cout << root->info << " ";',
        '        printInOrder(root->right);',
        '    }',
        '}',
        '',
        '// 8. Cetak Post-Order (Kiri - Kanan - Atas)',
        'void printPostOrder(adrNode root) {',
        '    if (root != Nil) {',
        '        printPostOrder(root->left);',
        '        printPostOrder(root->right);',
        '        cout << root->info << " ";',
        '    }',
        '}',
        '',
        '// 9. Menghitung jumlah semua node',
        'int countNodes(adrNode root) {',
        '    if (root == Nil) return 0;',
        '    return 1 + countNodes(root->left) + countNodes(root->right);',
        '}',
        '',
        '// 10. Menjumlahkan semua nilai info',
        'int sumNodes(adrNode root) {',
        '    if (root == Nil) return 0;',
        '    return root->info + sumNodes(root->left) + sumNodes(root->right);',
        '}',
        '',
        '// 11. Menghitung tinggi pohon',
        'int getHeight(adrNode root) {',
        '    if (root == Nil) return 0;',
        '    int leftHeight = getHeight(root->left);',
        '    int rightHeight = getHeight(root->right);',
        '    return 1 + (leftHeight > rightHeight ? leftHeight : rightHeight);',
        '}',
        '',
        '// 12. Mencari nilai terkecil (paling kiri)',
        'infotype getMinValue(adrNode root) {',
        '    if (root == Nil) return -1;',
        '    while (root->left != Nil) root = root->left;',
        '    return root->info;',
        '}',
        '',
        '// 13. Mencari nilai terbesar (paling kanan)',
        'infotype getMaxValue(adrNode root) {',
        '    if (root == Nil) return -1;',
        '    while (root->right != Nil) root = root->right;',
        '    return root->info;',
        '}'
      ]
    },

    'main.cpp': {
      id: 'main.cpp',
      label: 'main.cpp',
      subtitle: 'Driver Program (Code::Blocks)',
      lines: [
        '// [FILE: main.cpp] - Driver Demo BST (Code::Blocks)',
        '#include <iostream>',
        '#include "tree.h"',
        'using namespace std;',
        '',
        'int main() {',
        '    adrNode root;',
        '    createTree(root);',
        '',
        '    // Menyisipkan 7 angka ke dalam BST',
        '    int data[] = {50, 30, 70, 20, 40, 60, 80};',
        '    for (int i = 0; i < 7; i++) {',
        '        adrNode p = createNode(data[i]);',
        '        insertNode(root, p);',
        '    }',
        '',
        '    // Pencarian nilai (ketemu & tidak ketemu)',
        '    adrNode hasil1 = searchNode(root, 40);',
        '    adrNode hasil2 = searchNode(root, 99);',
        '',
        '    // Penelusuran 3 urutan (Traversal)',
        '    cout << "Pre-Order  : "; printPreOrder(root); cout << endl;',
        '    cout << "In-Order   : "; printInOrder(root);  cout << endl;',
        '    cout << "Post-Order : "; printPostOrder(root); cout << endl;',
        '',
        '    // Menghapus node (3 Kasus Lengkap)',
        '    deleteNode(root, 20); // Kasus 1: Daun (0 anak)',
        '    deleteNode(root, 30); // Kasus 2: Punya 1 anak',
        '    deleteNode(root, 50); // Kasus 3: Punya 2 anak',
        '',
        '    // Statistik & Nilai Ekstrem Pohon',
        '    cout << "Jumlah Node : " << countNodes(root) << endl;',
        '    cout << "Total Nilai : " << sumNodes(root) << endl;',
        '    cout << "Tinggi Pohon: " << getHeight(root) << endl;',
        '    cout << "Nilai Min   : " << getMinValue(root) << endl;',
        '    cout << "Nilai Max   : " << getMaxValue(root) << endl;',
        '',
        '    return 0;',
        '}'
      ]
    }
  };

  // Helper: cari nomor baris (1-indexed) berdasarkan potongan teks unik
  function findLine(fileId, needle, afterLine) {
    const lines = FILES[fileId].lines;
    const start = afterLine ? afterLine : 0;
    for (let i = start; i < lines.length; i++) {
      if (lines[i].includes(needle)) {
        return i + 1;
      }
    }
    throw new Error('Line not found in ' + fileId + ': ' + needle);
  }

  // Peta nomor baris otomatis agar tidak pernah meleset
  const LINES = {
    h: {
      header: findLine('tree.h', '// [FILE: tree.h]'),
      infotype: findLine('tree.h', 'typedef int infotype;'),
      adrNode: findLine('tree.h', 'typedef struct Node *adrNode;'),
      structOpen: findLine('tree.h', 'struct Node {'),
      info: findLine('tree.h', 'infotype info;'),
      left: findLine('tree.h', 'adrNode left;'),
      right: findLine('tree.h', 'adrNode right;'),
      structClose: findLine('tree.h', '};')
    },
    cpp: {
      createTreeSig: findLine('tree.cpp', 'void createTree('),
      createTreeBody: findLine('tree.cpp', 'root = Nil;', 3),

      createNodeSig: findLine('tree.cpp', 'adrNode createNode('),
      createNodeNew: findLine('tree.cpp', 'adrNode p = new Node;'),
      createNodeInfo: findLine('tree.cpp', 'p->info = x;'),
      createNodeLeft: findLine('tree.cpp', 'p->left = Nil;'),
      createNodeRight: findLine('tree.cpp', 'p->right = Nil;'),
      createNodeRet: findLine('tree.cpp', 'return p;'),

      insertSig: findLine('tree.cpp', 'void insertNode('),
      insertIfNull: findLine('tree.cpp', 'if (root == Nil) {', 17),
      insertSetRoot: findLine('tree.cpp', 'root = p;'),
      insertElseLt: findLine('tree.cpp', 'else if (p->info < root->info)'),
      insertGoLeft: findLine('tree.cpp', 'insertNode(root->left, p);'),
      insertElseGt: findLine('tree.cpp', 'else if (p->info > root->info)'),
      insertGoRight: findLine('tree.cpp', 'insertNode(root->right, p);'),

      searchSig: findLine('tree.cpp', 'adrNode searchNode('),
      searchIfFound: findLine('tree.cpp', 'if (root == Nil || root->info == x)'),
      searchRetRoot: findLine('tree.cpp', 'return root;'),
      searchElseLt: findLine('tree.cpp', 'else if (x < root->info)'),
      searchGoLeft: findLine('tree.cpp', 'return searchNode(root->left, x);'),
      searchElse: findLine('tree.cpp', '} else {', 30),
      searchGoRight: findLine('tree.cpp', 'return searchNode(root->right, x);'),

      deleteSig: findLine('tree.cpp', 'void deleteNode('),
      deleteIfNull: findLine('tree.cpp', 'if (root == Nil) return;', 39),
      deleteIfLt: findLine('tree.cpp', 'if (x < root->info)'),
      deleteGoLeft: findLine('tree.cpp', 'deleteNode(root->left, x);'),
      deleteIfGt: findLine('tree.cpp', 'else if (x > root->info)'),
      deleteGoRight: findLine('tree.cpp', 'deleteNode(root->right, x);'),
      deleteElseFound: findLine('tree.cpp', '} else {', 43),
      deleteCase1If: findLine('tree.cpp', 'if (root->left == Nil && root->right == Nil)'),
      deleteCase1Del: findLine('tree.cpp', 'delete root;'),
      deleteCase1Null: findLine('tree.cpp', 'root = Nil;', 46),
      deleteCase2LIf: findLine('tree.cpp', 'else if (root->left == Nil)'),
      deleteCase2LTemp: findLine('tree.cpp', 'adrNode temp = root;', 49),
      deleteCase2LMove: findLine('tree.cpp', 'root = root->right;'),
      deleteCase2LDel: findLine('tree.cpp', 'delete temp;', 51),
      deleteCase2RIf: findLine('tree.cpp', 'else if (root->right == Nil)'),
      deleteCase2RTemp: findLine('tree.cpp', 'adrNode temp = root;', 53),
      deleteCase2RMove: findLine('tree.cpp', 'root = root->left;'),
      deleteCase2RDel: findLine('tree.cpp', 'delete temp;', 55),
      deleteCase3Else: findLine('tree.cpp', '} else {', 56),
      deleteCase3Min: findLine('tree.cpp', 'infotype minRight = getMinValue(root->right);'),
      deleteCase3Copy: findLine('tree.cpp', 'root->info = minRight;'),
      deleteCase3Rec: findLine('tree.cpp', 'deleteNode(root->right, minRight);'),

      preSig: findLine('tree.cpp', 'void printPreOrder('),
      preIf: findLine('tree.cpp', 'if (root != Nil)', 66),
      preCout: findLine('tree.cpp', 'cout << root->info << " ";', 66),
      preLeft: findLine('tree.cpp', 'printPreOrder(root->left);'),
      preRight: findLine('tree.cpp', 'printPreOrder(root->right);'),

      inSig: findLine('tree.cpp', 'void printInOrder('),
      inIf: findLine('tree.cpp', 'if (root != Nil)', 75),
      inLeft: findLine('tree.cpp', 'printInOrder(root->left);'),
      inCout: findLine('tree.cpp', 'cout << root->info << " ";', 75),
      inRight: findLine('tree.cpp', 'printInOrder(root->right);'),

      postSig: findLine('tree.cpp', 'void printPostOrder('),
      postIf: findLine('tree.cpp', 'if (root != Nil)', 84),
      postLeft: findLine('tree.cpp', 'printPostOrder(root->left);'),
      postRight: findLine('tree.cpp', 'printPostOrder(root->right);'),
      postCout: findLine('tree.cpp', 'cout << root->info << " ";', 84),

      countSig: findLine('tree.cpp', 'int countNodes('),
      countIfNull: findLine('tree.cpp', 'if (root == Nil) return 0;', 93),
      countRet: findLine('tree.cpp', 'return 1 + countNodes(root->left) + countNodes(root->right);'),

      sumSig: findLine('tree.cpp', 'int sumNodes('),
      sumIfNull: findLine('tree.cpp', 'if (root == Nil) return 0;', 99),
      sumRet: findLine('tree.cpp', 'return root->info + sumNodes(root->left) + sumNodes(root->right);'),

      heightSig: findLine('tree.cpp', 'int getHeight('),
      heightIfNull: findLine('tree.cpp', 'if (root == Nil) return 0;', 105),
      heightLeft: findLine('tree.cpp', 'int leftHeight = getHeight(root->left);'),
      heightRight: findLine('tree.cpp', 'int rightHeight = getHeight(root->right);'),
      heightRet: findLine('tree.cpp', 'return 1 + (leftHeight > rightHeight ? leftHeight : rightHeight);'),

      minSig: findLine('tree.cpp', 'infotype getMinValue('),
      minIfNull: findLine('tree.cpp', 'if (root == Nil) return -1;', 112),
      minWhile: findLine('tree.cpp', 'while (root->left != Nil) root = root->left;'),
      minRet: findLine('tree.cpp', 'return root->info;', 112),

      maxSig: findLine('tree.cpp', 'infotype getMaxValue('),
      maxIfNull: findLine('tree.cpp', 'if (root == Nil) return -1;', 119),
      maxWhile: findLine('tree.cpp', 'while (root->right != Nil) root = root->right;'),
      maxRet: findLine('tree.cpp', 'return root->info;', 119)
    },
    main: {
      declRoot: findLine('main.cpp', 'adrNode root;'),
      createTree: findLine('main.cpp', 'createTree(root);'),
      dataArr: findLine('main.cpp', 'int data[] = {50, 30, 70, 20, 40, 60, 80};'),
      forLoop: findLine('main.cpp', 'for (int i = 0; i < 7; i++)'),
      createNode: findLine('main.cpp', 'adrNode p = createNode(data[i]);'),
      insertNode: findLine('main.cpp', 'insertNode(root, p);'),
      search40: findLine('main.cpp', 'adrNode hasil1 = searchNode(root, 40);'),
      search99: findLine('main.cpp', 'adrNode hasil2 = searchNode(root, 99);'),
      preOrder: findLine('main.cpp', 'printPreOrder(root);'),
      inOrder: findLine('main.cpp', 'printInOrder(root);'),
      postOrder: findLine('main.cpp', 'printPostOrder(root);'),
      delete20: findLine('main.cpp', 'deleteNode(root, 20);'),
      delete30: findLine('main.cpp', 'deleteNode(root, 30);'),
      delete50: findLine('main.cpp', 'deleteNode(root, 50);'),
      countNodes: findLine('main.cpp', 'countNodes(root)'),
      sumNodes: findLine('main.cpp', 'sumNodes(root)'),
      getHeight: findLine('main.cpp', 'getHeight(root)'),
      getMin: findLine('main.cpp', 'getMinValue(root)'),
      getMax: findLine('main.cpp', 'getMaxValue(root)'),
      returnZero: findLine('main.cpp', 'return 0;')
    }
  };

  // Tokenizer sederhana & akurat untuk syntax highlighting C++ (MLL, BST, Graph)
  const KEYWORDS = new Set([
    'typedef', 'struct', 'void', 'int', 'if', 'else', 'return',
    'new', 'delete', 'while', 'for', 'using', 'namespace', 'nullptr',
    'Nil', 'NULL', 'bool', 'true', 'false'
  ]);
  const TYPES = new Set([
    'infotype', 'adrNode', 'Node', 'std', 'string', 'Queue', 'Stack',
    'adrClass', 'ElmClass', 'adrStudent', 'ElmStudent', 'adrCourse', 'ElmCourse',
    'ListStudent', 'ListClass', 'ListCourse', 'ListStudentMN', 'ElmStudentMN', 'adrStudentMN',
    'Graph', 'Vertex', 'Neighbor'
  ]);
  const FUNCS = new Set([
    'createTree', 'createNode', 'insertNode', 'searchNode', 'deleteNode',
    'printPreOrder', 'printInOrder', 'printPostOrder',
    'countNodes', 'sumNodes', 'getHeight', 'getMinValue', 'getMaxValue', 'main',
    'setClass', 'delClass', 'searchStudent', 'searchClass', 'deleteClassNode',
    'addCourse', 'searchStudentMN', 'searchCourse', 'insertLastCourse',
    'delCourseStudent', 'deleteCourseNode', 'delStudent', 'emptyList',
    'deleteStudentNode', 'delCourseGlobal',
    'init', 'bfs2Status', 'bfs3Status', 'dfsStack', 'topSortQueue',
    'createQueue', 'isEmptyQueue', 'enqueue', 'dequeue',
    'createStack', 'isEmptyStack', 'push', 'pop'
  ]);

  function tokenizeCppLine(line) {
    const tokens = [];
    let i = 0;
    const len = line.length;

    while (i < len) {
      // Preprocessor (#include)
      if (i === 0 && line.trimStart().startsWith('#')) {
        tokens.push({ type: 'preproc', text: line });
        return tokens;
      }
      // Line comment //
      if (line[i] === '/' && line[i + 1] === '/') {
        tokens.push({ type: 'comment', text: line.slice(i) });
        return tokens;
      }
      // String literal "..."
      if (line[i] === '"') {
        let j = i + 1;
        while (j < len && line[j] !== '"') {
          if (line[j] === '\\') j++;
          j++;
        }
        tokens.push({ type: 'string', text: line.slice(i, j + 1) });
        i = j + 1;
        continue;
      }
      // Numbers
      if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z_]/.test(line[i - 1]))) {
        let j = i;
        while (j < len && /[0-9]/.test(line[j])) j++;
        tokens.push({ type: 'number', text: line.slice(i, j) });
        i = j;
        continue;
      }
      // Identifiers / keywords
      if (/[A-Za-z_]/.test(line[i])) {
        let j = i;
        while (j < len && /[A-Za-z0-9_]/.test(line[j])) j++;
        const word = line.slice(i, j);
        let type = 'ident';
        if (KEYWORDS.has(word)) type = 'keyword';
        else if (TYPES.has(word)) type = 'type';
        else if (FUNCS.has(word)) type = 'func';
        else if (word === 'cout' || word === 'endl') type = 'builtin';
        tokens.push({ type, text: word });
        i = j;
        continue;
      }
      // Operators & arrows
      if (line.slice(i, i + 2) === '->' || line.slice(i, i + 2) === '<<' ||
          line.slice(i, i + 2) === '==' || line.slice(i, i + 2) === '!=' ||
          line.slice(i, i + 2) === '&&' || line.slice(i, i + 2) === '||') {
        tokens.push({ type: 'op', text: line.slice(i, i + 2) });
        i += 2;
        continue;
      }
      // Single char
      tokens.push({ type: 'plain', text: line[i] });
      i++;
    }
    return tokens;
  }

  App.FILES = FILES;
  App.LINES = LINES;
  App.tokenizeCppLine = tokenizeCppLine;
})(window.BSTApp);
