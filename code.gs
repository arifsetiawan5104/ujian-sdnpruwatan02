const SUPERADMIN_PIN_DEFAULT = '21212';
const KODE_KELUAR_DEFAULT = '80808';

const SISWA_KELAS_6_INIT = [
  { absen: 1, nama: 'Adrian Alvaro' },
  { absen: 2, nama: 'Aisyah Ayudia Inara' },
  { absen: 3, nama: 'Ameera Ainun Tazha' },
  { absen: 4, nama: 'Ar Raja Hibban Ghazwani' },
  { absen: 5, nama: 'Ayu Nur Aeni' },
  { absen: 6, nama: 'Azmi Khoerun Nizam' },
  { absen: 7, nama: 'Bilqis Khumairotul Fitri' },
  { absen: 8, nama: 'Faroqlit Darril Giffari' },
  { absen: 9, nama: 'Maulana Adam Al Khalipi' },
  { absen: 10, nama: 'Naila Rafa Adelia' },
  { absen: 11, nama: 'Nasyatul Adzkia' },
  { absen: 12, nama: 'Nur Mala Maulida' },
  { absen: 13, nama: 'Zikri Tatmainul Qolbi' }
];

const SOAL_MUSIK6_INIT = [
  {
    q: "Kelompok alat musik yang berfungsi mengatur irama dan tempo lagu tanpa memiliki tinggi rendah nada tetap disebut alat musik ritmis. Manakah kelompok alat musik yang seluruhnya termasuk jenis ritmis?",
    opts: ["Kendang, tifa, dan rebana", "Pianika, gitar, dan sasando", "Angklung, kolintang, dan saron", "Seruling, terompet, dan biola"],
    ans: 0
  },
  {
    q: "Alat musik yang berfungsi membawakan melodi utama sebuah lagu karena memiliki susunan nada adalah...",
    opts: ["Triangle", "Pianika", "Kastanyet", "Tamborin"],
    ans: 1
  },
  {
    q: "Alat musik harmonis berperan penting dalam pertunjukan musik karena berfungsi untuk...",
    opts: ["Mengatur cepat lambatnya ketukan lagu", "Memberi efek suara tepuk tangan di akhir lagu", "Mengiringi melodi utama dengan paduan nada atau akor", "Menentukan tinggi rendahnya suara penyanyi"],
    ans: 2
  },
  {
    q: "Berdasarkan sumber bunyinya, alat musik yang suaranya berasal dari getaran udara yang ditiup ke dalam tabung disebut...",
    opts: ["Kordofon", "Membranofon", "Idiofon", "Aerofon"],
    ans: 3
  },
  {
    q: "Tifa dan bedug dikelompokkan ke dalam jenis alat musik membranofon karena sumber bunyinya berasal dari...",
    opts: ["Selaput kulit yang direntangkan dan dipukul", "Dawai atau senar yang dipetik", "Aliran listrik dari pengeras suara", "Getaran seluruh badan alat musik"],
    ans: 0
  },
  {
    q: "Pasangan alat musik berikut yang sama-sama tergolong jenis kordofon adalah...",
    opts: ["Angklung dan calung", "Kecapi dan sasando", "Saluang dan seruling", "Kendang dan ketipung"],
    ans: 1
  },
  {
    q: "Kolintang dan gong termasuk alat musik idiofon karena...",
    opts: ["Menggunakan udara sebagai penggetar utama", "Memiliki senar logam yang direntangkan", "Sumber bunyinya berasal dari getaran badan alat musik itu sendiri", "Dilapisi kulit hewan pada bagian atasnya"],
    ans: 2
  },
  {
    q: "Alat musik tradisional angklung menghasilkan nada yang merdu apabila dimainkan dengan cara...",
    opts: ["Ditiup bagian ujung bambunya", "Digoyangkan atau digetarkan", "Dipetik menggunakan jari telunjuk", "Digesek dengan alat khusus"],
    ans: 1
  },
  {
    q: "Sasando dan sampek adalah alat musik tradisional Indonesia yang dimainkan dengan cara...",
    opts: ["Dipukul", "Ditiup", "Dipetik", "Digesek"],
    ans: 2
  },
  {
    q: "Rebab dan tehyan merupakan alat musik tradisional yang menghasilkan bunyi dengan cara...",
    opts: ["Digesek", "Dipetik", "Digoyangkan", "Ditekan"],
    ans: 0
  },
  {
    q: "Saluang merupakan alat musik tradisional yang terbuat dari bambu tipis dan dimainkan dengan cara...",
    opts: ["Dipukul", "Digesek", "Dipetik", "Ditiup"],
    ans: 3
  },
  {
    q: "Alat musik kolintang terdiri atas deretan bilah kayu khusus yang disusun di atas kotak resonator dan dimainkan dengan cara...",
    opts: ["Ditekan seperti tuts piano", "Dipukul menggunakan stik pemukul", "Digetarkan dengan kedua tangan", "Dipetik menggunakan kuku jari"],
    ans: 1
  },
  {
    q: "Akordeon menghasilkan bunyi dari udara yang mengalir melalui lidah-lidah logam di dalamnya saat pemain menggerakkan lipatan udara sekaligus...",
    opts: ["Meniup pipa di bagian samping", "Memukul bagian kotak kayunya", "Menekan tombol dan tuts nadanya", "Menggesek bagian tali pengikatnya"],
    ans: 2
  },
  {
    q: "Alat musik sasando yang memiliki wadah resonansi terbuat dari anyaman daun lontar berasal dari provinsi...",
    opts: ["Nusa Tenggara Barat", "Nusa Tenggara Timur", "Sulawesi Selatan", "Maluku Utara"],
    ans: 1
  },
  {
    q: "Angklung yang telah diakui UNESCO sebagai warisan budaya dunia berasal dari daerah...",
    opts: ["Jawa Tengah", "Jawa Timur", "Jawa Barat", "DI Yogyakarta"],
    ans: 2
  },
  {
    q: "Perhatikan gambar alat musik tradisional berikut! Alat musik berbilah kayu yang dimainkan dengan stik pemukul tersebut berasal dari provinsi...",
    img: "https://www.djkn.kemenkeu.go.id/files/images/2021/09/Manado_-_Kolintang_IE1.jpeg",
    opts: ["Sumatera Barat", "Kalimantan Timur", "Sulawesi Utara", "Nusa Tenggara Timur"],
    ans: 2
  },
  {
    q: "Perhatikan gambar alat musik rebana di atas! Alat musik tersebut dimainkan dengan cara...",
    img: "https://upload.wikimedia.org/wikipedia/commons/a/ad/COLLECTIE_TROPENMUSEUM_Enkelvellige_lijsttrom_met_rinkelschijven_TMnr_1032-2.jpg",
    opts: ["Ditiup", "Digesek", "Dipukul dengan telapak tangan", "Dipetik"],
    ans: 2
  },
  {
    q: "Perhatikan gambar pertunjukan musik tradisional di atas! Seperangkat alat musik gamelan tersebut berasal dari pulau...",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/29/Gamelan_Player_1.JPG",
    opts: ["Papua", "Jawa", "Sulawesi", "Sumatera"],
    ans: 1
  },
  {
    q: "Perhatikan gambar alat musik tradisional di atas! Bagian wadah resonansi alat musik tersebut terbuat dari anyaman...",
    img: "https://indonesiakaya.com/wp-content/uploads/2020/10/5__IMG_9341_Sejak_tahun_1960-an_alat_musik_ini_telah_dimodifikasi_menjadi_sasando_elektrik.jpg",
    opts: ["Kulit kerbau", "Bambu petung", "Rotan hutan", "Daun lontar"],
    ans: 3
  },
  {
    q: "Alat musik tradisional tifa yang berbentuk tabung kayu dan dimainkan dengan cara dipukul berasal dari wilayah...",
    opts: ["Jawa Barat dan Banten", "Papua dan Maluku", "Bali dan Lombok", "Riau dan Jambi"],
    ans: 1
  },
  {
    q: "Saluang adalah alat musik tiup tradisional berbahan bambu tipis yang berasal dari provinsi...",
    opts: ["Sumatera Barat", "Jawa Tengah", "Sulawesi Utara", "Kalimantan Selatan"],
    ans: 0
  },
  {
    q: "Lagu kebangsaan \"Indonesia Raya\" ciptaan W.R. Supratman memiliki makna utama untuk mengajak seluruh rakyat Indonesia agar...",
    opts: ["Bersedih mengenang masa penjajahan", "Berlomba menjadi negara paling kaya", "Bersatu membangun bangsa dan menjaga tanah air", "Bepergian ke luar negeri untuk belajar"],
    ans: 2
  },
  {
    q: "Saat upacara bendera di sekolah, lagu \"Mengheningkan Cipta\" dinyanyikan dengan penuh khidmat karena berisi makna...",
    opts: ["Kegembiraan menyambut hari libur sekolah", "Penghormatan dan doa untuk mengenang jasa para pahlawan", "Semangat berolahraga di pagi hari", "Keindahan pemandangan alam pegunungan"],
    ans: 1
  },
  {
    q: "Pesan utama yang terkandung dalam lagu nasional \"Bagimu Negeri\" ciptaan Kusbini adalah...",
    opts: ["Ajakan untuk berwisata ke berbagai pulau", "Cerita tentang keindahan bunga di taman", "Nasihat untuk rajin menabung sejak kecil", "Kesediaan rakyat untuk berbakti dan mengabdi kepada tanah air"],
    ans: 3
  },
  {
    q: "Lagu nasional \"Tanah Airku\" ciptaan Ibu Sud menceritakan perasaan seseorang yang...",
    opts: ["Melupakan kampung halamannya setelah sukses", "Tetap mencintai dan merindukan Indonesia meski pergi jauh ke negeri orang", "Takut bepergian jauh dari rumah", "Ingin tinggal selamanya di luar negeri"],
    ans: 1
  },
  {
    q: "Lagu perjuangan \"Maju Tak Gentar\" dinyanyikan dengan tempo cepat dan bersemangat karena menggambarkan sikap...",
    opts: ["Keberanian membela kebenaran tanpa rasa takut", "Kesedihan saat berpisah dengan teman", "Ketenangan saat beristirahat di malam hari", "Keraguan dalam mengambil keputusan"],
    ans: 0
  },
  {
    q: "Lagu daerah \"Gundul-Gundul Pacul\" dari Jawa Tengah mengandung nasihat agar seorang pemimpin bersikap...",
    opts: ["Sombong dan suka pamer kekuasaan", "Terburu-buru saat bekerja", "Rendah hati serta bertanggung jawab menjaga amanah rakyat", "Acuh tak acuh terhadap lingkungan sekitar"],
    ans: 2
  },
  {
    q: "Lagu daerah \"Apuse\" yang berasal dari Papua menceritakan kisah tentang...",
    opts: ["Perpisahan seorang cucu dengan kakek dan neneknya saat hendak merantau", "Pesta panen padi di tengah sawah", "Perlombaan perahu dayung di sungai", "Suasana pasar tradisional di pagi hari"],
    ans: 0
  },
  {
    q: "Lagu daerah \"Ampar-Ampar Pisang\" dari Kalimantan Selatan menggambarkan suasana ceria masyarakat saat...",
    opts: ["Menangkap ikan di laut lepas", "Menanam padi di ladang", "Menenun kain tradisional", "Mengolah buah pisang menjadi makanan tradisional"],
    ans: 3
  },
  {
    q: "Lagu nasional \"Satu Nusa Satu Bangsa\" ciptaan Liberty Manik memiliki pesan penting bagi seluruh pelajar Indonesia, yaitu...",
    opts: ["Menjaga persatuan meskipun berbeda suku, bahasa, dan daerah", "Memilih satu daerah saja untuk ditinggali bersama", "Berlomba-lomba mencari kekayaan di pulau lain", "Melupakan bahasa daerah agar sama semua"],
    ans: 0
  }
];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Ujian Digital Kelas 1-6 • SDN Pruwatan 02')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getOrCreateDB() {
  var props = PropertiesService.getScriptProperties();
  var sheetId = props.getProperty('DB_UJIAN_SDN_PRUWATAN_02_V3');
  var ss = null;

  if (sheetId) {
    try {
      ss = SpreadsheetApp.openById(sheetId);
    } catch (e) {
      ss = null;
    }
  }

  if (!ss) {
    ss = SpreadsheetApp.create('Database Ujian Digital - SDN Pruwatan 02');
    props.setProperty('DB_UJIAN_SDN_PRUWATAN_02_V3', ss.getId());

    // 1. Tab Pengaturan (Kode Keluar Global)
    var shSet = ss.getActiveSheet();
    shSet.setName('Pengaturan');
    shSet.appendRow(['Kunci', 'Nilai']);
    shSet.getRange('A1:B1').setFontWeight('bold').setBackground('#fee2e2');
    shSet.appendRow(['KODE_KELUAR', KODE_KELUAR_DEFAULT]);

    // 2. Tab Akun_Guru (Superadmin 21212 + Guru Kelas 1-6: 111111..666666)
    var shAkun = ss.insertSheet('Akun_Guru');
    shAkun.appendRow(['Role', 'Tingkat', 'Nama_Guru', 'PIN']);
    shAkun.getRange('A1:D1').setFontWeight('bold').setBackground('#e0e7ff');
    shAkun.appendRow(['SUPERADMIN', 'ALL', 'Arif Setiawan, M.Pd.', SUPERADMIN_PIN_DEFAULT]);
    shAkun.appendRow(['GURU', '1', 'Guru Kelas 1', '111111']);
    shAkun.appendRow(['GURU', '2', 'Guru Kelas 2', '222222']);
    shAkun.appendRow(['GURU', '3', 'Guru Kelas 3', '333333']);
    shAkun.appendRow(['GURU', '4', 'Guru Kelas 4', '444444']);
    shAkun.appendRow(['GURU', '5', 'Guru Kelas 5', '555555']);
    shAkun.appendRow(['GURU', '6', 'Arif Setiawan, M.Pd.', '666666']);

    // 3. Tab Data_Rombel (Hanya Rombel Kelas 6 dibuat awal; Kelas 1-5 dibuat oleh guru kelas masing-masing)
    var shRombel = ss.insertSheet('Data_Rombel');
    shRombel.appendRow(['ID_Rombel', 'Tingkat', 'Nama_Rombel']);
    shRombel.getRange('A1:C1').setFontWeight('bold').setBackground('#dbeafe');
    shRombel.appendRow(['RMB6', '6', 'Kelas 6']);

    // 4. Tab Data_Siswa (13 Siswa masuk ke Rombel Kelas 6)
    var shSiswa = ss.insertSheet('Data_Siswa');
    shSiswa.appendRow(['ID_Rombel', 'Tingkat', 'Absen', 'Nama_Siswa']);
    shSiswa.getRange('A1:D1').setFontWeight('bold').setBackground('#fce7f3');
    SISWA_KELAS_6_INIT.forEach(function(s) {
      shSiswa.appendRow(['RMB6', '6', s.absen, s.nama]);
    });

    // 5. Tab Paket_Soal
    var shPaket = ss.insertSheet('Paket_Soal');
    shPaket.appendRow(['Token', 'Tingkat', 'ID_Rombel', 'Nama_Paket', 'Mapel', 'Status', 'Acak_Soal', 'Tampil_Nilai', 'Daftar_Soal_JSON']);
    shPaket.getRange('A1:I1').setFontWeight('bold').setBackground('#dcfce7');
    shPaket.appendRow([
      'MUSIK6',
      '6',
      'RMB6',
      'Ujian Seni Musik Kelas 6 SD',
      'Seni Musik',
      'AKTIF',
      'TIDAK',
      'YA',
      JSON.stringify(SOAL_MUSIK6_INIT)
    ]);

    // 6. Tab Progres_Live
    var shProgres = ss.insertSheet('Progres_Live');
    shProgres.appendRow(['ID_Rombel', 'Tingkat', 'Nama_Rombel', 'Absen', 'Nama_Siswa', 'Token', 'Nama_Paket', 'Status', 'Terjawab', 'Total_Soal', 'Pelanggaran', 'Waktu_Update']);
    shProgres.getRange('A1:L1').setFontWeight('bold').setBackground('#fef3c7');

    // 7. Tab Rekap_Nilai
    var shNilai = ss.insertSheet('Rekap_Nilai');
    shNilai.appendRow(['Waktu_Selesai', 'ID_Rombel', 'Tingkat', 'Nama_Rombel', 'Token', 'Nama_Paket', 'Absen', 'Nama_Siswa', 'Benar', 'Salah', 'Nilai_Akhir', 'Pelanggaran']);
    shNilai.getRange('A1:L1').setFontWeight('bold').setBackground('#d1fae5');
  }

  return ss;
}

function getKodeKeluar(ss) {
  var shSet = ss.getSheetByName('Pengaturan');
  if (!shSet) return KODE_KELUAR_DEFAULT;
  var val = String(shSet.getRange('B2').getValue() || '').trim();
  return val || KODE_KELUAR_DEFAULT;
}

// Ambil daftar rombel & siswa langsung dari Google Sheets (tanpa siswa default di HTML)
function getPublicInitData() {
  var ss = getOrCreateDB();
  var shRombel = ss.getSheetByName('Data_Rombel').getDataRange().getValues();
  var shSiswa = ss.getSheetByName('Data_Siswa').getDataRange().getValues();

  var rombelList = [];
  var siswaByRombel = {};

  for (var i = 1; i < shRombel.length; i++) {
    var idR = String(shRombel[i][0] || '').trim();
    if (!idR) continue;
    siswaByRombel[idR] = [];
    rombelList.push({
      idRombel: idR,
      tingkat: String(shRombel[i][1] || '').trim(),
      namaRombel: String(shRombel[i][2] || '').trim()
    });
  }

  rombelList.sort(function(a, b) {
    if (a.tingkat !== b.tingkat) return Number(a.tingkat) - Number(b.tingkat);
    return a.namaRombel.localeCompare(b.namaRombel);
  });

  for (var j = 1; j < shSiswa.length; j++) {
    var rId = String(shSiswa[j][0] || '').trim();
    if (!rId || !siswaByRombel[rId]) continue;
    siswaByRombel[rId].push({
      absen: Number(shSiswa[j][2]),
      nama: String(shSiswa[j][3]).trim()
    });
  }

  Object.keys(siswaByRombel).forEach(function(k) {
    siswaByRombel[k].sort(function(a, b) { return a.absen - b.absen; });
  });

  return {
    rombelList: rombelList,
    siswaByRombel: siswaByRombel
  };
}

// Validasi Token & Mulai Ujian Siswa
function mulaiUjianSiswa(idRombel, tingkat, namaRombel, absen, nama, tokenInput) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = getOrCreateDB();
    var shPaket = ss.getSheetByName('Paket_Soal').getDataRange().getValues();
    var shAkun = ss.getSheetByName('Akun_Guru').getDataRange().getValues();

    var tokenCari = String(tokenInput || '').trim().toUpperCase();
    var rCari = String(idRombel || '').trim();
    var tCari = String(tingkat || '').trim();
    var paketDitemukan = null;

    for (var i = 1; i < shPaket.length; i++) {
      var rowToken = String(shPaket[i][0] || '').trim().toUpperCase();
      var rowTingkat = String(shPaket[i][1] || '').trim();
      var rowRombel = String(shPaket[i][2] || '').trim();
      var rowStatus = String(shPaket[i][5] || '').trim().toUpperCase();

      if (rowToken === tokenCari) {
        if (rowTingkat !== tCari && rowTingkat !== 'ALL') {
          return { ok: false, pesan: 'Token "' + tokenCari + '" bukan untuk Kelas ' + tCari + '.' };
        }
        if (rowRombel !== 'ALL' && rowRombel !== rCari) {
          return { ok: false, pesan: 'Token "' + tokenCari + '" tidak berlaku untuk rombel ' + namaRombel + '.' };
        }
        if (rowStatus !== 'AKTIF') {
          return { ok: false, pesan: 'Token "' + tokenCari + '" sedang dinonaktifkan oleh guru.' };
        }
        paketDitemukan = {
          token: rowToken,
          tingkat: rowTingkat,
          idRombel: rowRombel,
          namaPaket: String(shPaket[i][3]),
          mapel: String(shPaket[i][4]),
          acakSoal: String(shPaket[i][6] || 'TIDAK').toUpperCase(),
          tampilNilai: String(shPaket[i][7] || 'YA').toUpperCase(),
          soal: JSON.parse(shPaket[i][8])
        };
        break;
      }
    }

    if (!paketDitemukan) {
      return { ok: false, pesan: 'Token "' + tokenCari + '" tidak ditemukan. Periksa kembali token dari guru.' };
    }

    // Daftar kode yang bisa membuka kunci layar: Kode Keluar (80808), PIN Superadmin (21212), & PIN Guru Kelas terkait
    var validPins = [getKodeKeluar(ss)];
    for (var a = 1; a < shAkun.length; a++) {
      var role = String(shAkun[a][0]);
      var tgk = String(shAkun[a][1]);
      var pin = String(shAkun[a][3] || '').trim();
      if (pin && (role === 'SUPERADMIN' || tgk === tCari)) {
        if (validPins.indexOf(pin) === -1) validPins.push(pin);
      }
    }

    updateProgresInternal(ss, {
      idRombel: rCari,
      tingkat: tCari,
      namaRombel: namaRombel,
      absen: absen,
      nama: nama,
      token: paketDitemukan.token,
      namaPaket: paketDitemukan.namaPaket,
      status: 'Sedang Mengerjakan (Soal 1/' + paketDitemukan.soal.length + ')',
      terjawab: 0,
      totalSoal: paketDitemukan.soal.length,
      pelanggaran: 0
    });

    return {
      ok: true,
      paket: paketDitemukan,
      validPins: validPins
    };
  } finally {
    lock.releaseLock();
  }
}

function updateProgresInternal(ss, info) {
  var shProgres = ss.getSheetByName('Progres_Live');
  var rows = shProgres.getDataRange().getValues();
  var waktu = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm:ss');
  var targetRow = -1;

  for (var i = 1; i < rows.length; i++) {
    if (
      String(rows[i][0]) === String(info.idRombel) &&
      String(rows[i][3]) === String(info.absen) &&
      String(rows[i][5]).toUpperCase() === String(info.token).toUpperCase()
    ) {
      targetRow = i + 1;
      break;
    }
  }

  var rowValues = [
    String(info.idRombel),
    String(info.tingkat),
    String(info.namaRombel),
    Number(info.absen),
    info.nama,
    String(info.token).toUpperCase(),
    info.namaPaket,
    info.status,
    Number(info.terjawab),
    Number(info.totalSoal),
    Number(info.pelanggaran || 0),
    waktu
  ];

  if (targetRow > 0) {
    shProgres.getRange(targetRow, 1, 1, 12).setValues([rowValues]);
  } else {
    shProgres.appendRow(rowValues);
  }
}

function updateProgresSiswa(info) {
  try {
    var ss = getOrCreateDB();
    updateProgresInternal(ss, info);
    return { ok: true };
  } catch (e) {
    return { ok: false };
  }
}

function simpanNilai(data) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = getOrCreateDB();
    var shNilai = ss.getSheetByName('Rekap_Nilai');
    var waktu = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'dd/MM/yyyy HH:mm:ss');

    shNilai.appendRow([
      waktu,
      String(data.idRombel),
      String(data.tingkat),
      String(data.namaRombel),
      String(data.token).toUpperCase(),
      data.namaPaket,
      Number(data.absen),
      data.nama,
      Number(data.benar),
      Number(data.salah),
      Number(data.nilai),
      Number(data.pelanggaran || 0)
    ]);

    updateProgresInternal(ss, {
      idRombel: data.idRombel,
      tingkat: data.tingkat,
      namaRombel: data.namaRombel,
      absen: data.absen,
      nama: data.nama,
      token: data.token,
      namaPaket: data.namaPaket,
      status: 'SELESAI (Nilai: ' + data.nilai + ')',
      terjawab: data.totalSoal,
      totalSoal: data.totalSoal,
      pelanggaran: data.pelanggaran || 0
    });

    return { status: 'sukses' };
  } finally {
    lock.releaseLock();
  }
}

// ==================== AUTENTIKASI & PANEL GURU / SUPERADMIN ====================

function verifikasiPinAkun(ss, pin) {
  var shAkun = ss.getSheetByName('Akun_Guru').getDataRange().getValues();
  var pCari = String(pin || '').trim();

  for (var i = 1; i < shAkun.length; i++) {
    if (String(shAkun[i][3] || '').trim() === pCari) {
      return {
        rowIndex: i + 1,
        role: String(shAkun[i][0]),
        tingkat: String(shAkun[i][1]),
        namaGuru: String(shAkun[i][2]),
        pin: String(shAkun[i][3])
      };
    }
  }
  return null;
}

function loginPanelDenganPin(pin) {
  var ss = getOrCreateDB();
  var akun = verifikasiPinAkun(ss, pin);
  if (!akun) {
    return { ok: false, pesan: 'Kode Guru / Superadmin salah!' };
  }

  var isSuper = akun.role === 'SUPERADMIN';
  var shAkun = ss.getSheetByName('Akun_Guru').getDataRange().getValues();
  var shRombel = ss.getSheetByName('Data_Rombel').getDataRange().getValues();
  var shSiswa = ss.getSheetByName('Data_Siswa').getDataRange().getValues();
  var shPaket = ss.getSheetByName('Paket_Soal').getDataRange().getValues();
  var shProgres = ss.getSheetByName('Progres_Live').getDataRange().getValues();
  var shNilai = ss.getSheetByName('Rekap_Nilai').getDataRange().getValues();

  var akunList = [];
  for (var a = 1; a < shAkun.length; a++) {
    if (isSuper || String(shAkun[a][1]) === akun.tingkat) {
      akunList.push({
        rowIndex: a + 1,
        role: String(shAkun[a][0]),
        tingkat: String(shAkun[a][1]),
        namaGuru: String(shAkun[a][2]),
        pin: String(shAkun[a][3])
      });
    }
  }

  var rombelList = [];
  for (var r = 1; r < shRombel.length; r++) {
    if (!shRombel[r][0]) continue;
    var tgkR = String(shRombel[r][1]);
    if (isSuper || tgkR === akun.tingkat) {
      rombelList.push({
        rowIndex: r + 1,
        idRombel: String(shRombel[r][0]),
        tingkat: tgkR,
        namaRombel: String(shRombel[r][2])
      });
    }
  }
  rombelList.sort(function(x, y) {
    if (x.tingkat !== y.tingkat) return Number(x.tingkat) - Number(y.tingkat);
    return x.namaRombel.localeCompare(y.namaRombel);
  });

  var siswaList = [];
  for (var s = 1; s < shSiswa.length; s++) {
    if (!shSiswa[s][0]) continue;
    var tgkS = String(shSiswa[s][1]);
    if (isSuper || tgkS === akun.tingkat) {
      siswaList.push({
        idRombel: String(shSiswa[s][0]),
        tingkat: tgkS,
        absen: Number(shSiswa[s][2]),
        nama: String(shSiswa[s][3])
      });
    }
  }
  siswaList.sort(function(x, y) { return x.absen - y.absen; });

  var paketList = [];
  for (var p = 1; p < shPaket.length; p++) {
    if (!shPaket[p][0]) continue;
    var tgkP = String(shPaket[p][1]);
    if (isSuper || tgkP === akun.tingkat) {
      var soalArr = [];
      try { soalArr = JSON.parse(shPaket[p][8]); } catch (e) {}
      paketList.push({
        rowIndex: p + 1,
        token: String(shPaket[p][0]),
        tingkat: tgkP,
        idRombel: String(shPaket[p][2]),
        namaPaket: String(shPaket[p][3]),
        mapel: String(shPaket[p][4]),
        status: String(shPaket[p][5]),
        acakSoal: String(shPaket[p][6] || 'TIDAK'),
        tampilNilai: String(shPaket[p][7] || 'YA'),
        jumlahSoal: soalArr.length,
        soal: soalArr
      });
    }
  }

  var progresList = [];
  for (var pr = 1; pr < shProgres.length; pr++) {
    if (!shProgres[pr][0]) continue;
    var tgkPr = String(shProgres[pr][1]);
    if (isSuper || tgkPr === akun.tingkat) {
      progresList.push({
        rowIndex: pr + 1,
        idRombel: String(shProgres[pr][0]),
        tingkat: tgkPr,
        namaRombel: String(shProgres[pr][2]),
        absen: Number(shProgres[pr][3]),
        nama: String(shProgres[pr][4]),
        token: String(shProgres[pr][5]),
        namaPaket: String(shProgres[pr][6]),
        status: String(shProgres[pr][7]),
        terjawab: Number(shProgres[pr][8]),
        totalSoal: Number(shProgres[pr][9]),
        pelanggaran: Number(shProgres[pr][10] || 0),
        waktu: String(shProgres[pr][11])
      });
    }
  }

  var nilaiList = [];
  for (var n = 1; n < shNilai.length; n++) {
    if (!shNilai[n][0]) continue;
    var tgkN = String(shNilai[n][2]);
    if (isSuper || tgkN === akun.tingkat) {
      nilaiList.push({
        waktu: String(shNilai[n][0]),
        idRombel: String(shNilai[n][1]),
        tingkat: tgkN,
        namaRombel: String(shNilai[n][3]),
        token: String(shNilai[n][4]),
        namaPaket: String(shNilai[n][5]),
        absen: Number(shNilai[n][6]),
        nama: String(shNilai[n][7]),
        benar: Number(shNilai[n][8]),
        salah: Number(shNilai[n][9]),
        nilai: Number(shNilai[n][10]),
        pelanggaran: Number(shNilai[n][11] || 0)
      });
    }
  }

  return {
    ok: true,
    akun: akun,
    kodeKeluar: getKodeKeluar(ss),
    sheetUrl: ss.getUrl(),
    akunList: akunList,
    rombelList: rombelList,
    siswaList: siswaList,
    paketList: paketList,
    progresList: progresList,
    nilaiList: nilaiList
  };
}

// Buat Rombel Baru (oleh Guru Kelas 1-6 maupun Superadmin)
function buatRombelBaru(pin, tingkatTarget, namaRombel) {
  var ss = getOrCreateDB();
  var akun = verifikasiPinAkun(ss, pin);
  if (!akun) return { ok: false, pesan: 'Akses ditolak.' };

  var tgk = akun.role === 'SUPERADMIN' ? String(tingkatTarget) : akun.tingkat;
  var namaClean = String(namaRombel || '').trim();
  if (!namaClean) return { ok: false, pesan: 'Nama rombel/kelas tidak boleh kosong.' };

  var shRombel = ss.getSheetByName('Data_Rombel');
  var idBaru = 'RMB' + tgk + '_' + new Date().getTime().toString().slice(-5);
  shRombel.appendRow([idBaru, tgk, namaClean]);

  return { ok: true, idRombel: idBaru, pesan: 'Rombel "' + namaClean + '" berhasil dibuat!' };
}

// Hapus Rombel beserta siswanya
function hapusRombel(pin, idRombelTarget) {
  var ss = getOrCreateDB();
  var akun = verifikasiPinAkun(ss, pin);
  if (!akun) return { ok: false, pesan: 'Akses ditolak.' };

  var shRombel = ss.getSheetByName('Data_Rombel');
  var rowsR = shRombel.getDataRange().getValues();
  for (var i = rowsR.length - 1; i >= 1; i--) {
    if (String(rowsR[i][0]) === String(idRombelTarget)) {
      if (akun.role !== 'SUPERADMIN' && String(rowsR[i][1]) !== akun.tingkat) {
        return { ok: false, pesan: 'Anda tidak berhak menghapus rombel kelas lain.' };
      }
      shRombel.deleteRow(i + 1);
      break;
    }
  }

  var shSiswa = ss.getSheetByName('Data_Siswa');
  var rowsS = shSiswa.getDataRange().getValues();
  for (var j = rowsS.length - 1; j >= 1; j--) {
    if (String(rowsS[j][0]) === String(idRombelTarget)) {
      shSiswa.deleteRow(j + 1);
    }
  }

  return { ok: true, pesan: 'Rombel dan daftar siswanya berhasil dihapus.' };
}

// Simpan Daftar Siswa pada Rombel tertentu
function simpanDaftarSiswaRombel(pin, idRombelTarget, namaRombelBaru, daftarSiswa) {
  var ss = getOrCreateDB();
  var akun = verifikasiPinAkun(ss, pin);
  if (!akun) return { ok: false, pesan: 'Akses ditolak.' };

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var shRombel = ss.getSheetByName('Data_Rombel');
    var rowsR = shRombel.getDataRange().getValues();
    var tingkatRombel = '';

    for (var i = 1; i < rowsR.length; i++) {
      if (String(rowsR[i][0]) === String(idRombelTarget)) {
        tingkatRombel = String(rowsR[i][1]);
        if (akun.role !== 'SUPERADMIN' && tingkatRombel !== akun.tingkat) {
          return { ok: false, pesan: 'Anda hanya dapat mengelola rombel di kelas Anda.' };
        }
        if (namaRombelBaru) {
          shRombel.getRange(i + 1, 3).setValue(String(namaRombelBaru).trim());
        }
        break;
      }
    }

    if (!tingkatRombel) return { ok: false, pesan: 'Rombel tidak ditemukan.' };

    var shSiswa = ss.getSheetByName('Data_Siswa');
    var rowsS = shSiswa.getDataRange().getValues();
    var siswaLain = [];
    for (var j = 1; j < rowsS.length; j++) {
      if (rowsS[j][0] && String(rowsS[j][0]) !== String(idRombelTarget)) {
        siswaLain.push([String(rowsS[j][0]), String(rowsS[j][1]), Number(rowsS[j][2]), String(rowsS[j][3])]);
      }
    }

    daftarSiswa.forEach(function(s) {
      if (s.nama && String(s.nama).trim()) {
        siswaLain.push([String(idRombelTarget), tingkatRombel, Number(s.absen), String(s.nama).trim()]);
      }
    });

    if (shSiswa.getLastRow() > 1) {
      shSiswa.getRange(2, 1, shSiswa.getLastRow() - 1, 4).clearContent();
    }
    if (siswaLain.length > 0) {
      shSiswa.getRange(2, 1, siswaLain.length, 4).setValues(siswaLain);
    }

    return { ok: true, pesan: 'Daftar siswa berhasil disimpan!' };
  } finally {
    lock.releaseLock();
  }
}

// Simpan / Edit Paket Soal & Token
function simpanPaketSoal(pin, payload) {
  var ss = getOrCreateDB();
  var akun = verifikasiPinAkun(ss, pin);
  if (!akun) return { ok: false, pesan: 'Akses ditolak.' };

  var targetTingkat = akun.role === 'SUPERADMIN' ? String(payload.tingkat) : akun.tingkat;

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var shPaket = ss.getSheetByName('Paket_Soal');
    var data = shPaket.getDataRange().getValues();
    var tokenBaru = String(payload.token || '').trim().toUpperCase();
    var rowIndex = Number(payload.rowIndex || 0);

    if (!tokenBaru) return { ok: false, pesan: 'Token ujian tidak boleh kosong.' };
    if (!payload.soal || payload.soal.length === 0) return { ok: false, pesan: 'Minimal harus ada 1 butir soal.' };

    for (var i = 1; i < data.length; i++) {
      if ((i + 1) !== rowIndex && String(data[i][0] || '').trim().toUpperCase() === tokenBaru) {
        return { ok: false, pesan: 'Token "' + tokenBaru + '" sudah dipakai paket soal lain.' };
      }
    }

    var rowData = [
      tokenBaru,
      targetTingkat,
      String(payload.idRombel || 'ALL').trim(),
      String(payload.namaPaket || 'Paket Ujian').trim(),
      String(payload.mapel || 'Mata Pelajaran').trim(),
      String(payload.status || 'AKTIF').trim().toUpperCase(),
      String(payload.acakSoal || 'TIDAK').trim().toUpperCase(),
      String(payload.tampilNilai || 'YA').trim().toUpperCase(),
      JSON.stringify(payload.soal)
    ];

    if (rowIndex > 1) {
      shPaket.getRange(rowIndex, 1, 1, 9).setValues([rowData]);
    } else {
      shPaket.appendRow(rowData);
    }

    return { ok: true, pesan: 'Paket soal (Token: ' + tokenBaru + ') berhasil disimpan!' };
  } finally {
    lock.releaseLock();
  }
}

function toggleStatusToken(pin, rowIndex, statusBaru) {
  var ss = getOrCreateDB();
  var akun = verifikasiPinAkun(ss, pin);
  if (!akun) return { ok: false, pesan: 'Akses ditolak.' };
  var shPaket = ss.getSheetByName('Paket_Soal');
  shPaket.getRange(Number(rowIndex), 6).setValue(String(statusBaru).toUpperCase());
  return { ok: true };
}

// Reset progres ujian siswa jika terjadi kendala perangkat
function resetProgresSiswaAdmin(pin, rowIndex) {
  var ss = getOrCreateDB();
  var akun = verifikasiPinAkun(ss, pin);
  if (!akun) return { ok: false, pesan: 'Akses ditolak.' };
  var shProgres = ss.getSheetByName('Progres_Live');
  shProgres.deleteRow(Number(rowIndex));
  return { ok: true, pesan: 'Status pengerjaan siswa berhasil direset.' };
}

// Ubah Nama Guru / PIN Akun
function updateAkunGuru(pinLogin, targetRowIndex, namaGuruBaru, pinBaru) {
  var ss = getOrCreateDB();
  var akun = verifikasiPinAkun(ss, pinLogin);
  if (!akun) return { ok: false, pesan: 'Akses ditolak.' };

  var rowIdx = Number(targetRowIndex);
  if (akun.role !== 'SUPERADMIN' && akun.rowIndex !== rowIdx) {
    return { ok: false, pesan: 'Anda hanya dapat mengubah akun Anda sendiri.' };
  }

  var pBaru = String(pinBaru || '').trim();
  if (pBaru.length < 4) {
    return { ok: false, pesan: 'Kode/PIN minimal 4 karakter atau angka.' };
  }

  var shAkun = ss.getSheetByName('Akun_Guru');
  var allRows = shAkun.getDataRange().getValues();
  for (var i = 1; i < allRows.length; i++) {
    if ((i + 1) !== rowIdx && String(allRows[i][3]).trim() === pBaru) {
      return { ok: false, pesan: 'Kode/PIN "' + pBaru + '" sudah digunakan akun lain.' };
    }
  }

  shAkun.getRange(rowIdx, 3).setValue(String(namaGuruBaru || '').trim());
  shAkun.getRange(rowIdx, 4).setValue(pBaru);

  return {
    ok: true,
    isSelf: (akun.rowIndex === rowIdx),
    pinBaru: pBaru,
    pesan: 'Nama & Kode Akses berhasil diperbarui!'
  };
}

// Ubah Kode Keluar Layar (Khusus Superadmin)
function ubahKodeKeluarSuperadmin(pinLogin, kodeKeluarBaru) {
  var ss = getOrCreateDB();
  var akun = verifikasiPinAkun(ss, pinLogin);
  if (!akun || akun.role !== 'SUPERADMIN') {
    return { ok: false, pesan: 'Hanya Superadmin yang dapat mengubah Kode Keluar.' };
  }

  var kBaru = String(kodeKeluarBaru || '').trim();
  if (kBaru.length < 4) {
    return { ok: false, pesan: 'Kode Keluar minimal 4 angka/karakter.' };
  }

  var shSet = ss.getSheetByName('Pengaturan');
  shSet.getRange('B2').setValue(kBaru);

  return { ok: true, kodeKeluarBaru: kBaru, pesan: 'Kode Keluar Layar berhasil diubah menjadi: ' + kBaru };
}
