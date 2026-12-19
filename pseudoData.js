/* ==========================================================================
   pseudoData.js — Bank Pseudocode & Penjelasan Baris-per-Baris (MLL, Tree, Graph)
   Diselaraskan dengan Notasi Algoritma Modul Praktikum Struktur Data Telkom University
   ========================================================================== */

window.PseudoData = {
  mll: {
    topicId: 'mll',
    tone: 'violet',
    heroBadge: '📝 PSEUDOCODE & BEDAH LOGIKA • BAB 1',
    heroTitle: 'Pseudocode Multi-Linked List (MLL)',
    heroDesc:
      'Kumpulan lengkap notasi algoritma (pseudocode) untuk Relasi 1-to-N (Student–Class) dan Relasi M-to-N (Student–Course). Klik baris mana saja pada pseudocode untuk membaca bedah logika baris-per-barisnya!',
    items: [
      {
        id: 'mll-adt',
        badge: '01 • ADT TYPE',
        title: 'Deklarasi Tipe Data ADT MLL (1-to-N & M-to-N)',
        complexity: 'Memori: O(|Parent| + |Child|)',
        summary:
          'Mendefinisikan struktur simpul dan pointer untuk dua pola relasi MLL. Pada pola 1-to-N, Student cukup menyimpan 1 pointer nextClass yang menunjuk langsung ke simpul Class di L2. Pada pola M-to-N, Student menyimpan sebuah ListCourse utuh di dalam struct-nya (child list di dalam parent).',
        tip:
          'Tips Code::Blocks: Deklarasikan semua Type/struct, #define Nil NULL, dan prototipe prosedur/fungsi di file mll.h dengan include guard #ifndef MLL_H_INCLUDED.',
        lines: [
          {
            code: 'Type adrClass : pointer to ElmClass',
            explain: 'Mendefinisikan tipe pointer adrClass yang menyimpan alamat memori sebuah simpul kelas (ElmClass).'
          },
          {
            code: 'Type ElmClass < className : string, next : adrClass >',
            explain: 'Simpul Class berisi nama kelas (className) dan pointer next ke kelas berikutnya di list master L2.'
          },
          {
            code: 'Type ListClass < first : adrClass >',
            explain: 'List L2 menyimpan pointer first yang menunjuk ke simpul kelas pertama (bernilai NIL jika kosong).'
          },
          {
            code: 'Type adrStudent : pointer to ElmStudent',
            explain: 'Tipe pointer untuk menunjuk alamat memori simpul mahasiswa pada relasi 1-to-N.'
          },
          {
            code: 'Type ElmStudent < id : string, nextClass : adrClass, next : adrStudent >',
            explain: 'Kunci Relasi 1-to-N! Field nextClass menunjuk tepat ke 1 simpul ElmClass di L2, sementara next menunjuk ke mahasiswa berikutnya.'
          },
          {
            code: 'Type adrCourse : pointer to ElmCourse',
            explain: 'Tipe pointer untuk simpul mata kuliah (ElmCourse) yang dipakai baik di master list L2 maupun di child list tiap mahasiswa.'
          },
          {
            code: 'Type ElmCourse < courseId : string, next : adrCourse >',
            explain: 'Simpul mata kuliah menyimpan kode/ID mata kuliah dan pointer next ke mata kuliah berikutnya.'
          },
          {
            code: 'Type ListCourse < first : adrCourse >',
            explain: 'Struktur list untuk daftar mata kuliah (digunakan sebagai L2 master dan sebagai field child list di dalam ElmStudentMN).'
          },
          {
            code: 'Type ElmStudentMN < id : string, course : ListCourse, next : adrStudentMN >',
            explain: 'Kunci Relasi M-to-N! Setiap mahasiswa memiliki field course bertipe ListCourse, sehingga 1 mahasiswa bisa mengambil banyak mata kuliah secara independen.'
          }
        ]
      },
      {
        id: 'mll-setclass',
        badge: '02 • 1-TO-N INSERT RELASI',
        title: 'procedure setClass — Menghubungkan Student ke Class',
        complexity: 'Waktu: O(N + M)',
        summary:
          'Menghubungkan seorang mahasiswa (id) di L1 ke sebuah kelas (cls) di L2 dengan cara mencari alamat keduanya terlebih dahulu, lalu mengarahkan pointer P->nextClass ke Q.',
        tip:
          'Wajib cek (P != NIL) AND (Q != NIL) sebelum mengakses P->nextClass! Jika salah satu tidak ditemukan lalu tetap diakses, program akan crash (segmentation fault).',
        lines: [
          {
            code: 'procedure setClass(input/output L1 : ListStudent, input L2 : ListClass, input id, cls : string)',
            explain: 'L1 bersifat input/output karena pointer nextClass pada elemen di L1 akan diubah. L2 cukup input karena hanya dibaca untuk mencari alamat kelas.'
          },
          {
            code: 'kamus',
            explain: 'Bagian deklarasi variabel lokal yang dibutuhkan selama prosedur berjalan.'
          },
          {
            code: '    P : adrStudent',
            explain: 'Pointer penampung hasil pencarian mahasiswa dengan ID tertentu di L1.'
          },
          {
            code: '    Q : adrClass',
            explain: 'Pointer penampung hasil pencarian kelas dengan nama tertentu di L2.'
          },
          {
            code: 'algoritma',
            explain: 'Mulai langkah eksekusi prosedur setClass.'
          },
          {
            code: '    P ← searchStudent(L1, id)',
            explain: 'Telusuri L1 untuk menemukan alamat simpul mahasiswa yang memiliki info id. Jika tidak ketemu, P bernilai NIL.'
          },
          {
            code: '    Q ← searchClass(L2, cls)',
            explain: 'Telusuri L2 untuk menemukan alamat simpul kelas dengan nama cls. Jika tidak ketemu, Q bernilai NIL.'
          },
          {
            code: '    if (P ≠ NIL) and (Q ≠ NIL) then',
            explain: 'Validasi keamanan: pastikan mahasiswa P dan kelas Q keduanya benar-benar ada di memori.'
          },
          {
            code: '        P→nextClass ← Q',
            explain: 'Hubungkan relasi 1-to-N! Sekarang pointer nextClass milik mahasiswa P menunjuk langsung ke alamat simpul kelas Q.'
          },
          {
            code: '    endif',
            explain: 'Akhir percabangan validasi.'
          },
          {
            code: 'endprocedure',
            explain: 'Prosedur selesai. Banyak mahasiswa di L1 boleh menunjuk ke simpul Q yang sama.'
          }
        ]
      },
      {
        id: 'mll-delclass',
        badge: '03 • 1-TO-N DELETE AMAN',
        title: 'procedure delClass — Hapus Class Tanpa Dangling Pointer',
        complexity: 'Waktu: O(N + M)',
        summary:
          'Menghapus simpul kelas Q dari L2 secara aman. Sebelum Q di-dealokasi dari memori, SELURUH mahasiswa di L1 yang pointer nextClass-nya menunjuk ke Q WAJIB diputus menjadi NIL terlebih dahulu agar tidak terjadi dangling pointer.',
        tip:
          'Jebakan klasik UAS! Jika kamu langsung memanggil deleteClassNode(L2, Q) tanpa loop pemutusan di L1, maka mahasiswa yang dulunya di kelas Q akan menunjuk ke alamat memori yang sudah dihapus (dangling pointer).',
        lines: [
          {
            code: 'procedure delClass(input/output L1 : ListStudent, input/output L2 : ListClass, input cls : string)',
            explain: 'Baik L1 maupun L2 bersifat input/output karena relasi di L1 akan diputus dan simpul di L2 akan dihapus.'
          },
          {
            code: 'kamus',
            explain: 'Deklarasi variabel lokal untuk pencarian kelas dan iterasi mahasiswa.'
          },
          {
            code: '    P : adrStudent',
            explain: 'Pointer iterator untuk menyisir seluruh mahasiswa di L1 dari awal sampai akhir.'
          },
          {
            code: '    Q : adrClass',
            explain: 'Pointer alamat simpul kelas yang akan dihapus dari L2.'
          },
          {
            code: 'algoritma',
            explain: 'Mulai eksekusi penghapusan kelas yang aman.'
          },
          {
            code: '    Q ← searchClass(L2, cls)',
            explain: 'Cari alamat simpul kelas cls di L2 terlebih dahulu.'
          },
          {
            code: '    if Q ≠ NIL then',
            explain: 'Hanya jalankan proses penghapusan jika kelas yang dicari memang ada di L2.'
          },
          {
            code: '        P ← L1.first',
            explain: 'Mulai penyisiran mahasiswa dari elemen paling depan list L1.'
          },
          {
            code: '        while P ≠ NIL do',
            explain: 'Ulangi selama masih ada simpul mahasiswa yang belum diperiksa.'
          },
          {
            code: '            if P→nextClass = Q then',
            explain: 'Cek apakah mahasiswa P saat ini sedang terdaftar di kelas Q yang akan dihapus.'
          },
          {
            code: '                P→nextClass ← NIL',
            explain: 'Putus relasi dengan mengeset nextClass menjadi NIL! Ini mencegah dangling pointer.'
          },
          {
            code: '            endif',
            explain: 'Akhir pengecekan untuk mahasiswa P.'
          },
          {
            code: '            P ← P→next',
            explain: 'Geser pointer P ke simpul mahasiswa berikutnya di L1.'
          },
          {
            code: '        endwhile',
            explain: 'Setelah loop selesai, dipastikan tidak ada lagi satupun mahasiswa yang menunjuk ke Q.'
          },
          {
            code: '        deleteClassNode(L2, Q)',
            explain: 'Sekarang aman untuk melepas simpul Q dari list L2 dan men-dealokasi memorinya!'
          },
          {
            code: '    endif',
            explain: 'Akhir pengecekan keberadaan Q.'
          },
          {
            code: 'endprocedure',
            explain: 'Kelas berhasil dihapus bersih tanpa meninggalkan pointer menggantung.'
          }
        ]
      },
      {
        id: 'mll-addcourse',
        badge: '04 • M-TO-N TAMBAH CHILD',
        title: 'procedure addCourse — Duplikasi Node Q → R ke Child List',
        complexity: 'Waktu: O(N + M + K)',
        summary:
          'Menambahkan mata kuliah (cid) ke dalam child list milik mahasiswa (id) pada relasi M-to-N. Wajib mengalokasikan simpul baru R yang menyalin info dari Q (duplikasi), BUKAN menyambungkan Q secara langsung!',
        tip:
          'Kenapa wajib duplikasi (alokasi R baru)? Karena jika Q dari L2 langsung disambungkan ke child list mahasiswa A, maka pointer Q->next akan merusak rantai master list L2 dan bentrok dengan mahasiswa lain!',
        lines: [
          {
            code: 'procedure addCourse(input/output L1 : ListStudentMN, input L2 : ListCourse, input id, cid : string)',
            explain: 'L1 berubah karena child list salah satu mahasiswa bertambah 1 simpul; L2 hanya dibaca sebagai referensi master.'
          },
          {
            code: 'kamus',
            explain: 'Deklarasi pointer untuk mahasiswa P, master course Q, dan simpul duplikat baru R.'
          },
          {
            code: '    P : adrStudentMN',
            explain: 'Menunjuk ke simpul mahasiswa tujuan di L1.'
          },
          {
            code: '    Q, R : adrCourse',
            explain: 'Q menunjuk master course di L2; R adalah simpul baru hasil alokasi untuk disimpan di child list P.'
          },
          {
            code: 'algoritma',
            explain: 'Mulai eksekusi penambahan mata kuliah ke mahasiswa.'
          },
          {
            code: '    P ← searchStudentMN(L1, id)',
            explain: 'Cari alamat mahasiswa dengan ID id di L1.'
          },
          {
            code: '    Q ← searchCourse(L2, cid)',
            explain: 'Validasi bahwa mata kuliah cid benar-benar terdaftar di master list L2.'
          },
          {
            code: '    if (P ≠ NIL) and (Q ≠ NIL) then',
            explain: 'Pastikan baik mahasiswa maupun mata kuliahnya valid.'
          },
          {
            code: '        R ← alokasiCourse(Q→courseId)',
            explain: 'KRUSIAL! Alokasikan simpul baru R di heap dan salin info courseId milik Q (R->next = NIL).'
          },
          {
            code: '        insertLastCourse(P→course, R)',
            explain: 'Sisipkan simpul duplikat R ke bagian akhir child list (P->course) milik mahasiswa P.'
          },
          {
            code: '    endif',
            explain: 'Akhir validasi.'
          },
          {
            code: 'endprocedure',
            explain: 'Relasi M-to-N berhasil dibuat secara independen tanpa mengganggu list master L2.'
          }
        ]
      },
      {
        id: 'mll-delstudent',
        badge: '05 • M-TO-N DELETE PARENT',
        title: 'procedure delStudent — Hapus Parent Tanpa Memory Leak',
        complexity: 'Waktu: O(N + K)',
        summary:
          'Menghapus seorang mahasiswa dari L1 pada relasi M-to-N. Sebelum simpul mahasiswa P dihapus, seluruh isi child list P->course WAJIB dikosongkan/di-dealokasi terlebih dahulu agar tidak terjadi memory leak.',
        tip:
          'Beda bahaya 1-to-N vs M-to-N: di 1-to-N musuhnya adalah Dangling Pointer (saat hapus Class), sedangkan di M-to-N musuhnya adalah Memory Leak (saat hapus Student tanpa emptyList child-nya)!',
        lines: [
          {
            code: 'procedure delStudent(input/output L1 : ListStudentMN, input id : string)',
            explain: 'Menghapus simpul mahasiswa beserta seluruh daftar mata kuliah yang melekat padanya.'
          },
          {
            code: 'kamus',
            explain: 'Deklarasi variabel lokal.'
          },
          {
            code: '    P : adrStudentMN',
            explain: 'Pointer ke simpul mahasiswa yang ingin dihapus.'
          },
          {
            code: 'algoritma',
            explain: 'Mulai eksekusi penghapusan mahasiswa.'
          },
          {
            code: '    P ← searchStudentMN(L1, id)',
            explain: 'Cari simpul mahasiswa dengan ID id di L1.'
          },
          {
            code: '    if P ≠ NIL then',
            explain: 'Jika mahasiswa ditemukan, lanjutkan pembersihan child list lalu hapus parent.'
          },
          {
            code: '        emptyList(P→course)',
            explain: 'WAJIB DULUAN! Hapus dan dealokasi semua simpul ElmCourse di dalam P->course agar tidak jadi memory leak.'
          },
          {
            code: '        deleteStudentNode(L1, id)',
            explain: 'Setelah child list kosong (P->course.first == NIL), barulah lepas dan dealokasi simpul mahasiswa P dari L1.'
          },
          {
            code: '    endif',
            explain: 'Akhir pengecekan.'
          },
          {
            code: 'endprocedure',
            explain: 'Mahasiswa dan seluruh child-nya bersih sempurna dari memori.'
          }
        ]
      },
      {
        id: 'mll-delcourse-global',
        badge: '06 • M-TO-N DELETE GLOBAL',
        title: 'procedure delCourseGlobal — Hapus Course di Semua Student + Master L2',
        complexity: 'Waktu: O(N × K + M)',
        summary:
          'Menghapus sebuah mata kuliah secara global dari sistem: menyisir setiap mahasiswa di L1 untuk menghapus cid dari child list masing-masing, lalu terakhir menghapus cid dari master list L2.',
        tip:
          'Bandingkan dengan delCourseStudent: kalau hanya 1 mahasiswa drop matkul, cukup panggil deleteCourseNode(P->course, cid) tanpa menyentuh mahasiswa lain atau L2.',
        lines: [
          {
            code: 'procedure delCourseGlobal(input/output L1 : ListStudentMN, input/output L2 : ListCourse, input cid : string)',
            explain: 'Menghapus mata kuliah cid secara menyeluruh dari seluruh child list di L1 dan dari master list L2.'
          },
          {
            code: 'kamus',
            explain: 'Deklarasi pointer iterator.'
          },
          {
            code: '    P : adrStudentMN',
            explain: 'Pointer untuk menyisir seluruh mahasiswa di L1.'
          },
          {
            code: 'algoritma',
            explain: 'Mulai eksekusi penghapusan global.'
          },
          {
            code: '    P ← L1.first',
            explain: 'Mulai dari simpul mahasiswa pertama di L1.'
          },
          {
            code: '    while P ≠ NIL do',
            explain: 'Ulangi untuk setiap mahasiswa yang ada di L1.'
          },
          {
            code: '        deleteCourseNode(P→course, cid)',
            explain: 'Jika mahasiswa P mengambil matkul cid, hapus dan dealokasi simpulnya dari child list P->course.'
          },
          {
            code: '        P ← P→next',
            explain: 'Lanjut ke mahasiswa berikutnya di L1.'
          },
          {
            code: '    endwhile',
            explain: 'Semua child list mahasiswa kini sudah bersih dari cid.'
          },
          {
            code: '    deleteCourseNode(L2, cid)',
            explain: 'Terakhir, hapus simpul master mata kuliah cid dari list L2.'
          },
          {
            code: 'endprocedure',
            explain: 'Mata kuliah cid telah terhapus tuntas dari seluruh sistem.'
          }
        ]
      }
    ]
  },

  tree: {
    topicId: 'tree',
    tone: 'indigo',
    heroBadge: '📝 PSEUDOCODE & BEDAH LOGIKA • BAB 2',
    heroTitle: 'Pseudocode Tree & Binary Search Tree (BST)',
    heroDesc:
      'Notasi algoritma lengkap untuk ADT BST sesuai Modul 12 (Tree): pembuatan node, insertNode, searchNode, 3 kasus deleteNode, traversal Pre/In/Post-Order, serta fungsi statistik rekursif.',
    items: [
      {
        id: 'bst-adt',
        badge: '01 • ADT & ALOKASI',
        title: 'ADT Node BST, createTree & createNode',
        complexity: 'Waktu: O(1)',
        summary:
          'Setiap simpul BST menyimpan nilai info serta dua pointer anak: left (untuk nilai lebih kecil) dan right (untuk nilai lebih besar). createTree menginisialisasi root menjadi NIL, sedangkan createNode mengalokasikan simpul baru di memori.',
        tip:
          'Tips Code::Blocks: Di tree.h, gunakan #ifndef TREE_H_INCLUDED, #include <iostream>, #define Nil NULL, dan deklarasikan seluruh prototipe fungsi sebelum #endif.',
        lines: [
          {
            code: 'Type infotype : integer',
            explain: 'Menentukan tipe data nilai yang disimpan di setiap simpul BST (bisa diubah sesuai kasus soal).'
          },
          {
            code: 'Type adrNode : pointer to Node',
            explain: 'Tipe pointer yang menyimpan alamat memori sebuah simpul Node.'
          },
          {
            code: 'Type Node < info : infotype, left : adrNode, right : adrNode >',
            explain: 'Struktur 1 simpul BST: 1 nilai data (info) dan 2 cabang pointer (left dan right).'
          },
          {
            code: 'procedure createTree(output root : adrNode)',
            explain: 'Prosedur untuk membentuk pohon kosong baru.'
          },
          {
            code: '    root ← NIL',
            explain: 'Menandakan pohon belum memiliki simpul sama sekali (empty tree).'
          },
          {
            code: 'function createNode(input x : infotype) → adrNode',
            explain: 'Fungsi alokasi untuk membuat 1 simpul baru berisi nilai x dan mengembalikan alamatnya.'
          },
          {
            code: '    p ← new Node; p→info ← x; p→left ← NIL; p→right ← NIL',
            explain: 'Pesan memori baru, isi data x, lalu pastikan kedua cabang anak masih kosong (NIL).'
          },
          {
            code: '    return p',
            explain: 'Kembalikan alamat simpul baru p agar siap disisipkan ke dalam BST.'
          }
        ]
      },
      {
        id: 'bst-insert',
        badge: '02 • INSERT REKURSIF',
        title: 'procedure insertNode — Menyisipkan Node Sesuai Aturan BST',
        complexity: 'Rata-rata: O(log N) | Terburuk (skewed): O(N)',
        summary:
          'Menyisipkan simpul baru p ke posisi yang tepat secara rekursif: jika nilai p lebih kecil dari root turun ke kiri, jika lebih besar turun ke kanan, dan jika bertemu posisi kosong (NIL) langsung ditempatkan di situ.',
        tip:
          'Perhatikan parameter root HARUS pass-by-reference (input/output atau adrNode &root di C++)! Tanpa tanda &, perubahan root ← p tidak akan tersambung ke parent-nya!',
        lines: [
          {
            code: 'procedure insertNode(input/output root : adrNode, input p : adrNode)',
            explain: 'Parameter root memakai input/output (reference) agar saat menemukan posisi NIL, pointer parent langsung berubah menunjuk ke p.'
          },
          {
            code: 'algoritma',
            explain: 'Mulai proses penyisipan rekursif.'
          },
          {
            code: '    if root = NIL then',
            explain: 'Base Case (kondisi berhenti): kita sudah sampai di slot kosong yang tepat!'
          },
          {
            code: '        root ← p',
            explain: 'Pasang simpul p langsung di slot kosong ini (menjadi root jika pohon kosong, atau anak kiri/kanan dari parent).'
          },
          {
            code: '    else if p→info < root→info then',
            explain: 'Aturan BST: nilai baru lebih kecil dari simpul saat ini, maka posisinya pasti berada di subtree kiri.'
          },
          {
            code: '        insertNode(root→left, p)',
            explain: 'Panggil rekursif ke cabang kiri (root->left).'
          },
          {
            code: '    else if p→info > root→info then',
            explain: 'Aturan BST: nilai baru lebih besar dari simpul saat ini, maka posisinya pasti di subtree kanan.'
          },
          {
            code: '        insertNode(root→right, p)',
            explain: 'Panggil rekursif ke cabang kanan (root->right). Jika nilainya sama (duplikat), tidak disisipkan.'
          },
          {
            code: '    endif',
            explain: 'Akhir percabangan BST.'
          },
          {
            code: 'endprocedure',
            explain: 'Simpul p telah terpasang dengan menjaga properti keterurutan BST.'
          }
        ]
      },
      {
        id: 'bst-search',
        badge: '03 • BINARY SEARCH',
        title: 'function searchNode — Mencari Nilai x di BST',
        complexity: 'Rata-rata: O(log N) | Terburuk: O(N)',
        summary:
          'Mencari simpul bernilai x dengan memangkas separuh ruang pencarian di setiap langkah. Berhenti seketika jika bertemu NIL (tidak ketemu) atau root->info == x (ketemu).',
        tip:
          'Urutan pengecekan (root = NIL) HARUS ditulis lebih dulu sebelum (root->info = x)! Karena jika root bernilai NIL lalu kita akses root->info, program akan langsung crash.',
        lines: [
          {
            code: 'function searchNode(input root : adrNode, input x : infotype) → adrNode',
            explain: 'Mengembalikan alamat simpul jika nilai x ditemukan, atau NIL jika x tidak ada di dalam pohon.'
          },
          {
            code: 'algoritma',
            explain: 'Mulai penelusuran binary search.'
          },
          {
            code: '    if (root = NIL) or (root→info = x) then',
            explain: 'Base Case ganda: berhenti jika mentok cabang kosong (NIL = tidak ketemu) ATAU nilainya cocok (ketemu!).'
          },
          {
            code: '        return root',
            explain: 'Kembalikan NIL (bila gagal) atau alamat simpul root (bila ketemu).'
          },
          {
            code: '    else if x < root→info then',
            explain: 'Nilai yang dicari lebih kecil → mustahil ada di kanan, cukup cari di subtree kiri.'
          },
          {
            code: '        return searchNode(root→left, x)',
            explain: 'Lanjutkan pencarian secara rekursif ke anak kiri.'
          },
          {
            code: '    else',
            explain: 'Nilai yang dicari lebih besar → cukup cari di subtree kanan.'
          },
          {
            code: '        return searchNode(root→right, x)',
            explain: 'Lanjutkan pencarian secara rekursif ke anak kanan.'
          },
          {
            code: '    endif',
            explain: 'Akhir percabangan.'
          },
          {
            code: 'endfunction',
            explain: 'Pencarian selesai.'
          }
        ]
      },
      {
        id: 'bst-delete',
        badge: '04 • 3 KASUS DELETE',
        title: 'procedure deleteNode — Menghapus Node (0, 1, atau 2 Anak)',
        complexity: 'Rata-rata: O(log N) | Terburuk: O(N)',
        summary:
          'Operasi paling menantang di BST! Pertama cari simpul x secara rekursif. Saat ketemu, tangani 3 kasus: (1) Daun (0 anak) → langsung hapus; (2) 1 Anak → naikkan anaknya menggantikan posisi simpul; (3) 2 Anak → salin Inorder Successor (nilai terkecil di subtree kanan), lalu hapus duplikatnya di kanan.',
        tip:
          'Di Kasus 3 (2 anak), kamu juga boleh memakai Inorder Predecessor (nilai terbesar di subtree kiri: getMaxValue(root->left)) sebagai pengganti. Keduanya sah secara teori UAS!',
        lines: [
          {
            code: 'procedure deleteNode(input/output root : adrNode, input x : infotype)',
            explain: 'Parameter root wajib input/output (reference) agar perubahan pointer saat penghapusan langsung memperbarui parent.'
          },
          {
            code: '    if root = NIL then return',
            explain: 'Jika pohon kosong atau nilai x tidak ditemukan sampai ujung, langsung keluar tanpa melakukan apa-apa.'
          },
          {
            code: '    if x < root→info then deleteNode(root→left, x)',
            explain: 'Nilai target lebih kecil → cari dan hapus di subtree kiri.'
          },
          {
            code: '    else if x > root→info then deleteNode(root→right, x)',
            explain: 'Nilai target lebih besar → cari dan hapus di subtree kanan.'
          },
          {
            code: '    else { Simpul yang akan dihapus KETEMU! }',
            explain: 'Masuk ke blok penghapusan karena root->info == x.'
          },
          {
            code: '        if (root→left = NIL) and (root→right = NIL) then',
            explain: 'KASUS 1 (Daun / 0 anak): tidak punya anak kiri maupun anak kanan.'
          },
          {
            code: '            dealokasi(root); root ← NIL',
            explain: 'Langsung bebaskan memori simpul dan ubah pointer parent menjadi NIL.'
          },
          {
            code: '        else if root→left = NIL then',
            explain: 'KASUS 2A (Hanya punya anak kanan): anak kiri kosong.'
          },
          {
            code: '            temp ← root; root ← root→right; dealokasi(temp)',
            explain: 'Simpan alamat lama di temp, naikkan anak kanan menggantikan root, lalu hapus temp.'
          },
          {
            code: '        else if root→right = NIL then',
            explain: 'KASUS 2B (Hanya punya anak kiri): anak kanan kosong.'
          },
          {
            code: '            temp ← root; root ← root→left; dealokasi(temp)',
            explain: 'Simpan alamat lama di temp, naikkan anak kiri menggantikan root, lalu hapus temp.'
          },
          {
            code: '        else { KASUS 3: Punya 2 Anak Lengkap! }',
            explain: 'Tidak boleh langsung dihapus karena ada 2 subtree yang harus tetap terurut.'
          },
          {
            code: '            minRight ← getMinValue(root→right)',
            explain: 'Cari Inorder Successor: nilai paling kecil (paling kiri) di subtree kanan.'
          },
          {
            code: '            root→info ← minRight',
            explain: 'Timpa nilai simpul saat ini dengan nilai pengganti minRight.'
          },
          {
            code: '            deleteNode(root→right, minRight)',
            explain: 'Hapus simpul asli minRight di subtree kanan (pasti jatuh ke Kasus 1 atau Kasus 2 yang mudah!).'
          },
          {
            code: '        endif',
            explain: 'Akhir pengecekan 3 kasus penghapusan.'
          },
          {
            code: '    endif',
            explain: 'Akhir percabangan pencarian target.'
          }
        ]
      },
      {
        id: 'bst-traversal',
        badge: '05 • TRAVERSAL DFS',
        title: 'Pre-Order, In-Order & Post-Order (Rekursif)',
        complexity: 'Waktu: O(N) | Ruang Call Stack: O(h)',
        summary:
          'Ketiga traversal DFS mengunjungi semua simpul tepat 1 kali. Bedanya hanya di KAPAN perintah output(root->info) dipanggil: Pre = di awal (Atas-Kiri-Kanan), In = di tengah (Kiri-Atas-Kanan, menghasilkan urutan ASCENDING pada BST!), Post = di akhir (Kiri-Kanan-Atas).',
        tip:
          'Ingat rumus cepat UAS: In-Order pada BST SELALU menghasilkan angka terurut naik (ascending)! Pre-Order selalu diawali Root, dan Post-Order selalu diakhiri Root.',
        lines: [
          {
            code: 'procedure printPreOrder(input root : adrNode)',
            explain: 'Traversal Pre-Order (N-L-R): cetak simpul sekarang dulu sebelum turun ke anak-anaknya.'
          },
          {
            code: '    if root ≠ NIL then',
            explain: 'Base case implisit: berhenti otomatis jika mencapai NIL.'
          },
          {
            code: '        output(root→info); printPreOrder(root→left); printPreOrder(root→right)',
            explain: 'Urutan: CETAK (Atas) → selam Kiri → selam Kanan.'
          },
          {
            code: 'procedure printInOrder(input root : adrNode)',
            explain: 'Traversal In-Order (L-N-R): cetak di tengah-tengah antara kiri dan kanan.'
          },
          {
            code: '    if root ≠ NIL then',
            explain: 'Hanya proses jika simpul tidak kosong.'
          },
          {
            code: '        printInOrder(root→left); output(root→info); printInOrder(root→right)',
            explain: 'Urutan: selam Kiri → CETAK (Atas) → selam Kanan. Pada BST, hasilnya pasti terurut menaik!'
          },
          {
            code: 'procedure printPostOrder(input root : adrNode)',
            explain: 'Traversal Post-Order (L-R-N): selesaikan semua anak dulu baru cetak induknya.'
          },
          {
            code: '    if root ≠ NIL then',
            explain: 'Hanya proses jika simpul tidak kosong.'
          },
          {
            code: '        printPostOrder(root→left); printPostOrder(root→right); output(root→info)',
            explain: 'Urutan: selam Kiri → selam Kanan → CETAK (Atas). Cocok untuk menghapus seluruh pohon dari bawah ke atas.'
          }
        ]
      },
      {
        id: 'bst-stats',
        badge: '06 • STATISTIK & EKSTREM',
        title: 'countNodes, sumNodes, getHeight, getMinValue & getMaxValue',
        complexity: 'Stats: O(N) | Min/Max: O(h)',
        summary:
          'Fungsi-fungsi pembantu yang sering muncul di soal praktikum & UAS (Modul 12 hal. 99): menghitung banyak node, total nilai info, tinggi pohon (rekursif divide & conquer), serta mencari nilai terkecil (mentok kiri) dan terbesar (mentok kanan).',
        tip:
          'Pada BST, mencari Min dan Max TIDAK perlu menyisir seluruh pohon (O(N))! Cukup jalan terus ke kiri untuk Min, atau terus ke kanan untuk Max dengan kompleksitas O(h).',
        lines: [
          {
            code: 'function countNodes(input root : adrNode) → integer',
            explain: 'Menghitung total jumlah simpul yang ada di dalam BST.'
          },
          {
            code: '    if root = NIL then return 0',
            explain: 'Base case: pohon kosong memiliki 0 simpul.'
          },
          {
            code: '    return 1 + countNodes(root→left) + countNodes(root→right)',
            explain: 'Hitung 1 (diri sendiri) + jumlah simpul di subtree kiri + jumlah simpul di subtree kanan.'
          },
          {
            code: 'function sumNodes(input root : adrNode) → integer',
            explain: 'Menjumlahkan seluruh nilai info di dalam BST.'
          },
          {
            code: '    if root = NIL then return 0',
            explain: 'Base case: simpul kosong menyumbang 0 pada penjumlahan.'
          },
          {
            code: '    return root→info + sumNodes(root→left) + sumNodes(root→right)',
            explain: 'Tambahkan nilai diri sendiri dengan total subtree kiri dan total subtree kanan.'
          },
          {
            code: 'function getHeight(input root : adrNode) → integer',
            explain: 'Menghitung tinggi/kedalaman maksimal pohon (versi jumlah level node).'
          },
          {
            code: '    if root = NIL then return 0',
            explain: 'Base case: cabang kosong memiliki tinggi 0.'
          },
          {
            code: '    return 1 + max(getHeight(root→left), getHeight(root→right))',
            explain: 'Tinggi pohon = 1 (level saat ini) + tinggi cabang yang paling dalam antara kiri dan kanan.'
          },
          {
            code: 'function getMinValue(input root : adrNode) → infotype',
            explain: 'Mencari nilai terkecil di BST secara iteratif.'
          },
          {
            code: '    while root→left ≠ NIL do root ← root→left endwhile; return root→info',
            explain: 'Karena semua nilai lebih kecil selalu di kiri, cukup melangkah ke left sampai mentok NIL!'
          },
          {
            code: 'function getMaxValue(input root : adrNode) → infotype',
            explain: 'Mencari nilai terbesar di BST secara iteratif.'
          },
          {
            code: '    while root→right ≠ NIL do root ← root→right endwhile; return root→info',
            explain: 'Karena semua nilai lebih besar selalu di kanan, cukup melangkah ke right sampai mentok NIL!'
          }
        ]
      }
    ]
  },

  graph: {
    topicId: 'graph',
    tone: 'teal',
    heroBadge: '📝 PSEUDOCODE & BEDAH LOGIKA • BAB 3',
    heroTitle: 'Pseudocode Graph, BFS, DFS & Topological Sort',
    heroDesc:
      'Notasi algoritma lengkap untuk ADT Graph dengan Queue & Stack manual (hanya #include <iostream>, tanpa STL), perbedaan krusial BFS 2-Status vs 3-Status, DFS Stack, dan Kahn Topological Sort.',
    items: [
      {
        id: 'graph-adt',
        badge: '01 • ADT GRAPH & QUEUE/STACK',
        title: 'ADT Graph (Adjacency List) + Queue & Stack Manual',
        complexity: 'Memori: O(|V| + |E|)',
        summary:
          'Merepresentasikan Graph dengan daftar simpul Vertex V[1..numV] di mana setiap Vertex menyimpan linked list tetangga (Neighbor). Karena praktikum hanya memperbolehkan #include <iostream>, Queue (FIFO) dan Stack (LIFO) dibangun manual memakai array sesuai Modul 7 & Modul 8.',
        tip:
          'Tips Code::Blocks: Letakkan struct Neighbor, Vertex, Graph, Queue, Stack, dan seluruh prototipe di graph.h dengan #ifndef GRAPH_H_INCLUDED dan #define Nil NULL.',
        lines: [
          {
            code: 'Type Neighbor < ptrV : pointer to Vertex, ptrN : pointer to Neighbor >',
            explain: 'Simpul edge/tetangga: ptrV menunjuk ke Vertex tujuan, dan ptrN menunjuk ke tetangga berikutnya.'
          },
          {
            code: 'Type Vertex < id, status, indegree, topnum : integer, ptrN : pointer to Neighbor >',
            explain: 'Simpul Graph menyimpan status kunjungan (0/1/2), indegree (untuk TopSort), urutan topnum, dan head daftar tetangga ptrN.'
          },
          {
            code: 'Type Graph < V : array[20] of Vertex, numV : integer >',
            explain: 'Wadah utama Graph berisi daftar semua vertex dan jumlah total vertex (numV).'
          },
          {
            code: 'Type Queue < info : array[50] of integer, head, tail : integer >',
            explain: 'ADT Queue manual (FIFO — Modul 8) untuk BFS dan Topological Sort tanpa #include <queue>.'
          },
          {
            code: 'Type Stack < info : array[50] of integer, top : integer >',
            explain: 'ADT Stack manual (LIFO — Modul 7) untuk DFS tanpa #include <stack>.'
          },
          {
            code: 'Primitif: createQueue, isEmptyQueue, enqueue, dequeue | createStack, isEmptyStack, push, pop',
            explain: 'Operasi dasar Queue & Stack yang diimplementasikan langsung di graph.cpp.'
          }
        ]
      },
      {
        id: 'graph-bfs2',
        badge: '02 • BFS 2-STATUS',
        title: 'procedure bfs2Status — BFS Klasik (Rentan Duplikat di Queue)',
        complexity: 'Waktu: O(|V| + |E|)',
        summary:
          'Menelusuri graf melebar per level menggunakan Queue (FIFO). Karena status simpul baru diubah menjadi VISITED (1) SAAT KELUAR (dequeue) dari Queue, simpul yang sama bisa masuk ke Queue berkali-kali jika punya banyak jalur masuk!',
        tip:
          'Perhatikan kelemahan versi 2-Status: pada graf 1–8 di Slide 37, simpul 8 masuk ke Queue sampai 4 kali (dari 4, 5, 6, 7)! Ini sebabnya muncul optimasi BFS 3-Status.',
        lines: [
          {
            code: 'procedure bfs2Status(input/output G : Graph, input s : integer)',
            explain: 'Menelusuri graf G secara melebar (Breadth-First) dimulai dari simpul awal s.'
          },
          {
            code: 'kamus: Q : Queue; u, v : integer; e : pointer to Neighbor',
            explain: 'Siapkan Queue manual Q, variabel simpul u & tetangga v, serta pointer e untuk menyisir daftar tetangga.'
          },
          {
            code: '    init(G) { semua G.V[i].status ← 0 (UNVISITED) }',
            explain: 'Reset seluruh status simpul menjadi 0 (belum dikunjungi).'
          },
          {
            code: '    createQueue(Q); enqueue(Q, s)',
            explain: 'Buat antrean kosong lalu masukkan simpul awal s ke belakang Queue.'
          },
          {
            code: '    while not isEmptyQueue(Q) do',
            explain: 'Ulangi selama masih ada simpul yang menunggu giliran di dalam Queue.'
          },
          {
            code: '        u ← dequeue(Q)',
            explain: 'Ambil simpul paling depan (FIFO) dari Queue untuk diproses.'
          },
          {
            code: '        if G.V[u].status = 0 then',
            explain: 'Cek apakah u belum pernah dikunjungi (penting karena u mungkin masuk Queue lebih dari sekali!).'
          },
          {
            code: '            G.V[u].status ← 1 { VISITED }; output(u)',
            explain: 'Tandai u sudah dikunjungi dan cetak u ke layar.'
          },
          {
            code: '            e ← G.V[u].ptrN',
            explain: 'Mulai menyisir linked list tetangga dari simpul u.'
          },
          {
            code: '            while e ≠ NIL do',
            explain: 'Periksa setiap tetangga v yang terhubung langsung dengan u.'
          },
          {
            code: '                v ← e→ptrV→id',
            explain: 'Ambil ID simpul tetangga yang ditunjuk oleh edge e.'
          },
          {
            code: '                if G.V[v].status = 0 then enqueue(Q, v) endif',
            explain: 'Jika tetangga v masih berstatus 0, masukkan ke Queue (tapi statusnya belum diubah, sehingga bisa diduplikasi!).'
          },
          {
            code: '                e ← e→ptrN',
            explain: 'Pindah ke simpul tetangga berikutnya.'
          },
          {
            code: '            endwhile',
            explain: 'Semua tetangga u telah diperiksa.'
          },
          {
            code: '        endif',
            explain: 'Akhir pengecekan status u.'
          },
          {
            code: '    endwhile',
            explain: 'BFS 2-Status selesai saat Queue kosong.'
          }
        ]
      },
      {
        id: 'graph-bfs3',
        badge: '03 • BFS 3-STATUS (OPTIMASI)',
        title: 'procedure bfs3Status — Optimasi 3 Status (0 Duplikat!)',
        complexity: 'Waktu: O(|V| + |E|) — Queue Maks |V|',
        summary:
          'Solusi cerdas dari Slide 55–56! Menggunakan 3 status: 0 = UNPROCESSED (belum tersentuh), 1 = INPROCESS (sudah masuk Queue), 2 = PROCESSED (selesai). Dengan menandai status = 1 TEPAT SAAT ENQUEUE, tidak akan pernah ada simpul duplikat di dalam Queue!',
        tip:
          'Kunci hafalan UAS: Perbedaan 2-Status vs 3-Status adalah WAKTU PENANDAAN! Di 3-Status, tandai status = 1 SAAT ENQUEUE (bukan saat dequeue), lalu tandai status = 2 setelah semua tetangganya selesai diperiksa.',
        lines: [
          {
            code: 'procedure bfs3Status(input/output G : Graph, input s : integer)',
            explain: 'Versi optimal BFS dengan jaminan 0 duplikat di dalam Queue.'
          },
          {
            code: '    init(G); G.V[s].status ← 1 { INPROCESS }',
            explain: 'Reset semua simpul ke 0, lalu LANGSUNG tandai simpul awal s sebagai 1 (INPROCESS) sebelum masuk Queue.'
          },
          {
            code: '    createQueue(Q); enqueue(Q, s)',
            explain: 'Buat Queue kosong dan masukkan simpul awal s.'
          },
          {
            code: '    while not isEmptyQueue(Q) do',
            explain: 'Proses terus selama Queue masih memiliki simpul INPROCESS.'
          },
          {
            code: '        u ← dequeue(Q)',
            explain: 'Keluarkan simpul paling depan u. Tidak perlu cek if status == 0 lagi karena dijamin unik!'
          },
          {
            code: '        e ← G.V[u].ptrN',
            explain: 'Siapkan pointer e untuk menyisir seluruh tetangga u.'
          },
          {
            code: '        while e ≠ NIL do',
            explain: 'Loop untuk setiap tetangga v dari simpul u.'
          },
          {
            code: '            v ← e→ptrV→id',
            explain: 'Ambil ID tetangga v.'
          },
          {
            code: '            if G.V[v].status = 0 then',
            explain: 'Hanya proses tetangga yang benar-benar masih UNPROCESSED (0).'
          },
          {
            code: '                G.V[v].status ← 1 { Tandai INPROCESS sekarang! }',
            explain: 'INILAH KUNCI OPTIMASINYA! Langsung ubah ke 1 saat masuk Queue agar simpul lain tidak memasukkan v lagi.'
          },
          {
            code: '                enqueue(Q, v)',
            explain: 'Masukkan v ke belakang Queue.'
          },
          {
            code: '            endif',
            explain: 'Akhir pengecekan tetangga v.'
          },
          {
            code: '            e ← e→ptrN',
            explain: 'Lanjut ke tetangga berikutnya.'
          },
          {
            code: '        endwhile',
            explain: 'Semua tetangga u telah dicek dan di-enqueue bila perlu.'
          },
          {
            code: '        G.V[u].status ← 2 { PROCESSED }; output(u)',
            explain: 'Simpul u telah selesai diproses sepenuhnya (status = 2) dan dicetak ke layar.'
          },
          {
            code: '    endwhile',
            explain: 'BFS 3-Status selesai dengan efisiensi memori Queue maksimal!'
          }
        ]
      },
      {
        id: 'graph-dfs',
        badge: '04 • DFS STACK (LIFO)',
        title: 'procedure dfsStack — Depth-First Search dengan Stack',
        complexity: 'Waktu: O(|V| + |E|)',
        summary:
          'Struktur kodenya 99% identik dengan BFS 2-Status! Cukup ganti wadah Queue (FIFO) menjadi Stack (LIFO). Karena yang terakhir masuk (push) akan keluar pertama kali (pop), penelusuran langsung menyelam sedalam mungkin ke satu cabang sebelum mundur (backtrack).',
        tip:
          'Soal favorit UAS: "Apa bedanya pseudocode BFS dan DFS iteratif?" Jawabannya: HANYA struktur data wadahnya! Queue (FIFO) → BFS (melebar per level); Stack (LIFO) → DFS (menyelam dalam).',
        lines: [
          {
            code: 'procedure dfsStack(input/output G : Graph, input s : integer)',
            explain: 'Menelusuri graf G secara mendalam (Depth-First) menggunakan ADT Stack manual.'
          },
          {
            code: '    init(G) { semua G.V[i].status ← 0 }',
            explain: 'Reset seluruh status simpul menjadi 0 (UNVISITED).'
          },
          {
            code: '    createStack(S); push(S, s)',
            explain: 'Buat Stack kosong dan dorong simpul awal s ke puncak Stack (TOP).'
          },
          {
            code: '    while not isEmptyStack(S) do',
            explain: 'Ulangi selama Stack belum kosong.'
          },
          {
            code: '        u ← pop(S)',
            explain: 'Ambil simpul paling atas (LIFO) dari Stack — inilah yang membuat DFS menyelam ke cabang terbaru!'
          },
          {
            code: '        if G.V[u].status = 0 then',
            explain: 'Pastikan u belum pernah dikunjungi sebelumnya.'
          },
          {
            code: '            G.V[u].status ← 1 { VISITED }; output(u)',
            explain: 'Tandai u sudah dikunjungi dan cetak u.'
          },
          {
            code: '            e ← G.V[u].ptrN',
            explain: 'Telusuri daftar tetangga milik simpul u.'
          },
          {
            code: '            while e ≠ NIL do',
            explain: 'Ulangi untuk setiap tetangga v dari u.'
          },
          {
            code: '                v ← e→ptrV→id',
            explain: 'Ambil ID tetangga v.'
          },
          {
            code: '                if G.V[v].status = 0 then push(S, v) endif',
            explain: 'Dorong tetangga yang belum dikunjungi ke puncak Stack.'
          },
          {
            code: '                e ← e→ptrN',
            explain: 'Geser ke tetangga berikutnya.'
          },
          {
            code: '            endwhile',
            explain: 'Semua tetangga u selesai didorong ke Stack.'
          },
          {
            code: '        endif',
            explain: 'Akhir pengecekan status u.'
          },
          {
            code: '    endwhile',
            explain: 'DFS selesai saat Stack kosong.'
          }
        ]
      },
      {
        id: 'graph-topsort',
        badge: '05 • TOPOLOGICAL SORT (KAHN)',
        title: 'procedure topSortQueue — Pengurutan DAG & Deteksi Cycle',
        complexity: 'Waktu: O(|V| + |E|)',
        summary:
          'Mengurutkan simpul-simpul pada Directed Acyclic Graph (DAG) sehingga setiap prasyarat selalu muncul sebelum simpul tujuannya. Memanfaatkan indegree (jumlah panah masuk) dan Queue. Jika di akhir counter ≠ numV, artinya graf mengandung siklus (Cycle) dan tidak dapat diurutkan!',
        tip:
          'Poin wajib hafal untuk UAS: Bagaimana algoritma Kahn mendeteksi Cycle? Cek if (counter ≠ G.numV) setelah Queue kosong! Jika masih ada simpul yang tak pernah mencapai indegree 0, pasti ada Cycle.',
        lines: [
          {
            code: 'procedure topSortQueue(input/output G : Graph)',
            explain: 'Algoritma Kahn untuk menghasilkan urutan linear (topnum) pada Directed Acyclic Graph.'
          },
          {
            code: 'kamus: Q : Queue; counter, v, w : integer; e : pointer to Neighbor',
            explain: 'Siapkan Queue untuk menampung simpul ber-indegree 0 dan counter penghitung urutan.'
          },
          {
            code: '    createQueue(Q); counter ← 0',
            explain: 'Inisialisasi Queue kosong dan penghitung simpul selesai = 0.'
          },
          {
            code: '    for v ← 1 to G.numV do',
            explain: 'Fase inisialisasi: periksa indegree semua simpul di dalam graf.'
          },
          {
            code: '        if G.V[v].indegree = 0 then enqueue(Q, v) endif',
            explain: 'Masukkan semua simpul yang tidak punya prasyarat (indegree == 0) ke dalam Queue.'
          },
          {
            code: '    endfor',
            explain: 'Semua simpul awal yang bebas prasyarat kini siap diproses.'
          },
          {
            code: '    while not isEmptyQueue(Q) do',
            explain: 'Ulangi selama masih ada simpul dengan indegree 0 di Queue.'
          },
          {
            code: '        v ← dequeue(Q)',
            explain: 'Ambil simpul v dari depan Queue.'
          },
          {
            code: '        counter ← counter + 1; G.V[v].topnum ← counter; output("v", v)',
            explain: 'Tetapkan nomor urut topologis untuk v dan cetak sebagai hasil urutan.'
          },
          {
            code: '        e ← G.V[v].ptrN',
            explain: 'Telusuri semua simpul w yang bergantung pada v (panah keluar dari v).'
          },
          {
            code: '        while e ≠ NIL do',
            explain: 'Kurangi ketergantungan setiap tetangga w karena v sudah selesai dikerjakan.'
          },
          {
            code: '            w ← e→ptrV→id',
            explain: 'Ambil ID tetangga tujuan w.'
          },
          {
            code: '            G.V[w].indegree ← G.V[w].indegree - 1',
            explain: 'Hapus panah (v → w) secara logis dengan mengurangi indegree w sebanyak 1.'
          },
          {
            code: '            if G.V[w].indegree = 0 then enqueue(Q, w) endif',
            explain: 'Jika seluruh prasyarat w sudah terpenuhi (indegree == 0), langsung masukkan w ke Queue!'
          },
          {
            code: '            e ← e→ptrN',
            explain: 'Lanjut ke tetangga keluar berikutnya.'
          },
          {
            code: '        endwhile',
            explain: 'Semua tetangga keluar dari v telah diperbarui indegree-nya.'
          },
          {
            code: '    endwhile',
            explain: 'Loop berhenti saat tidak ada lagi simpul ber-indegree 0.'
          },
          {
            code: '    if counter ≠ G.numV then output("Cycle found.") endif',
            explain: 'Deteksi Cycle! Jika jumlah simpul yang berhasil keluar kurang dari total simpul |V|, berarti ada siklus di graf.'
          }
        ]
      }
    ]
  }
};
