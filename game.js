  // ================= DATA KUIS =================
  const dataKuis = [
    {
      tipe: "kuis",
      q: "Kepanjangan dari CPU?",
      a: ["Central Processing Unit" , "Computer Personal Unit" , "Central Program Unit" , "Control Processing Unit"],
      benar: 0
    },
    {
      tipe: "kuis",
      q: "Tebak Kata: H _ T M L - Bahasa untuk web?",
      a: ["HTLM", "HMLT", "HTML" , "HLMT"],
      benar: 2
    },
    {
      tipe: "kuis",
      q: "Apa itu Database?",
      a: ["Tempat simpan data" , "Tempat main game" , "Jenis virus" , "Bahasa pemrograman"],
      benar: 0
    },
    {
      tipe: "kuis",
      q: "HTML dibuat tahun berapa?",
      a: ["1993", "2000", "1990", "1989"],
      benar: 0
    },
    {
      tipe: "kuis",
      q: "Tahun berapa Indonesia memproklamasikan kemerdekaan?",
      a: ["1942", "1945", "1949", "1950"],
      benar: 1
    },
    {
      tipe: "kuis",
      q: "Planet terdekat dengan Matahari adalah...",
      a: ["Venus", "Mars", "Merkurius", "Bumi"],
      benar: 2
    },
    {
      tipe: "kuis",
      q: "Lambang kimia untuk emas adalah...",
      a: ["Ag", "Au", "Fe", "Go"],
      benar: 1
    },
    {
      tipe: "kuis",
      q: "Berapa hasil 12 * 12?",
      a: ["124", "132", "144", "156"],
      benar: 2
    },
    {
      tipe: "kuis",
      q: "Siapa pencipta lagu 'Indonesia Raya'?",
      a: ["Ismail Marzuki", "W.R. Supratman", "C. Simanjuntak", "Ibu Sud"],
      benar: 1
    },
    {
      tipe: "kuis",
      q: "Samudra terluas di dunia adalah...",
      a: ["Atlantik", "Hindia", "Arktik", "Pasifik"],
      benar: 3
    },
    {
      tipe: "kuis",
      q: "Gunung tertinggi di dunia (dari permukaan laut) adalah...",
      a: ["K2", "Everest", "Kilimanjaro", "Elbrus"],
      benar: 1
    },
    {
      tipe: "kuis",
      q: "Berapa jumlah benua di Bumi (menurut model umum)?",
      a: ["5", "6", "7", "8"],
      benar: 2
    },
    {
      tipe: "kuis",
      q: "Siapa pelukis Mona Lisa?",
      a: ["Picasso", "Van Gogh", "Michelangelo", "Leonardo da Vinci"],
      benar: 3
    },
    {
      tipe: "kuis",
      q: "Gas yang diserap tumbuhan saat fotosintesis adalah...",
      a: ["Oksigen", "Karbon dioksida", "Nitrogen", "Hidrogen"],
      benar: 1
    },
    {
      tipe: "kuis",
      q: "Menara Eiffel terletak di negara...",
      a: ["Italia", "Spanyol", "Prancis", "Belgia"],
      benar: 2
    },
    {
      tipe: "kuis",
      q: "HTML adalah singkatan dari...",
      a: ["HyperText Markup Language","High Text Machine Language","HyperTool Multi Language","Home Text Markup Level"],
      benar: 0
    },
    {
      tipe: "kuis",
      q: "Hewan darat tercepat adalah...",
      a: ["Singa", "Cheetah", "Kuda", "Rusa"],
      benar: 1
  },
  {
    tipe: "kuis",
      q: "Mata uang Jepang adalah...",
      a: ["Won", "Yuan", "Yen", "Ringgit"],
      benar: 2
  },
  {
    tipe: "kuis",
      q: "Siapa presiden pertama Republik Indonesia?",
      a: ["Soeharto", "Soekarno", "B.J. Habibie", "Moh. Hatta"],
      benar: 1
  },
  {
    tipe: "kuis",
      q: "Candi Buddha megah di Magelang, Jawa Tengah, bernama...",
      a: ["Prambanan", "Borobudur", "Mendut", "Sewu"],
      benar: 1
  },
  {
    tipe: "kuis",
      q: "Organ yang memompa darah ke seluruh tubuh adalah...",
      a: ["Paru-paru", "Hati", "Ginjal", "Jantung"],
      benar: 3
  },
  {
    tipe: "kuis",
      q: "Planet yang dijuluki 'Planet Merah' adalah...",
      a: ["Mars", "Jupiter", "Saturnus", "Venus"],
      benar: 0
  },
  {
    tipe: "kuis",
      q: "Titik didih air murni di permukaan laut adalah...",
      a: ["90°C", "100°C", "110°C", "120°C"],
      benar: 1
  },
  {
    tipe: "kuis",
      q: "Siapa juara Piala Dunia FIFA 2022?",
      a: ["Prancis", "Brasil", "Argentina", "Kroasia"],
      benar: 2
  },
  {
    tipe: "kuis",
      q: "Alat musik tradisional Jawa Barat yang terbuat dari bambu adalah...",
      a: ["Angklung", "Sasando", "Tifa", "Kolintang"],
      benar: 0
  }
  ];

  // ================= DATA TEBAK KATA =================
  const dataKata = [
    {
      tipe: "kata",
      clue: "Bahasa markup yang digunakan untuk membuat halaman web.",
      answer: "HTML"
    },
    {
      tipe: "kata",
      clue: "Otak dari komputer yang memproses semua perintah.",
      answer: "CPU"
    },
    {
      tipe: "kata",
      clue: "Perangkat keras untuk menyimpan data secara permanen.",
      answer: "HARDISK",
      alternatif: ["HARDDISK", "HDD"]
    },
    {
      tipe: "kata",
      clue: "Jaringan komputer global yang menghubungkan seluruh dunia.",
      answer: "INTERNET"
    },
    {
      tipe: "kata",
      clue: "Memori sementara yang datanya hilang saat komputer dimatikan.",
      answer: "RAM"
    },
    {
      tipe: "kata",
      clue: "Sekumpulan instruksi atau langkah logis untuk menyelesaikan masalah.",
      answer: "ALGORITMA"
    },
    { 
      tipe: "kata",
      clue: "Hewan berleher panjang yang makan daun di pohon tinggi",
      answer: "JERAPAH" 
    },
    { 
      tipe: "kata",
      clue: "Alat untuk menulis di papan tulis putih", 
      answer: "SPIDOL",
      alternatif: ["SEPIDOL" , "MARKER"]
    },
    { 
      tipe: "kata",
      clue: "Buah kuning melengkung, favorit monyet", 
      answer: "PISANG" 
    },
    { 
      tipe: "kata",
      clue: "Benda langit yang bersinar di malam hari", 
      answer: "BULAN" 
    },
    { 
      tipe: "kata",
      clue: "Kendaraan roda dua yang dikayuh", 
      answer: "SEPEDA"
    },
    { 
      tipe: "kata",
      clue: "Tempat menyimpan buku dan dipinjam gratis", 
      answer: "PERPUSTAKAAN" 
    },
    { 
      tipe: "kata",
      clue: "Pulau di sebelah timur Bali", 
      answer: "LOMBOK" 
    },
    { 
      tipe: "kata",
      clue: "Ibu kota Jepang", 
      answer: "TOKYO" 
    },
    { 
      tipe: "kata",
      clue: "Alat untuk melihat bintang dari jauh", 
      answer: "TELESKOP" 
    },
    { 
      tipe: "kata",
      clue: "Perangkat untuk mengetik, punya tombol A sampai Z", 
      answer: "KEYBOARD"
    },
    { 
      tipe: "kata",
      clue: "Hewan laut bertentakel delapan", 
      answer: "GURITA" 
    },
    { 
      tipe: "kata",
      clue: "Air yang jatuh dari awan mendung", 
      answer: "HUJAN" 
    },
    { 
      tipe: "kata",
      clue: "Bahasa pemrograman berlogo ular", 
      answer: "PYTHON" 
    },
    { 
      tipe: "kata",
      clue: "Olahraga dengan raket dan kok", 
      answer: "BULUTANGKIS" 
    },
    { 
      tipe: "kata",
      clue: "Pelindung kepala saat naik motor", 
      answer: "HELM" 
    },
    { 
      tipe: "kata",
      clue: "Buah berduri berjuluk raja buah", 
      answer: "DURIAN" 
    },
    { 
      tipe: "kata",
      clue: "Penunjuk waktu di pergelangan tangan", 
      answer: "JAMTANGAN",
      alternatif: ["JAM"]
    },
    { 
      tipe: "kata",
      clue: "Warna campuran merah dan putih", 
      answer: "MERAHMUDA",
      alternatif: ["PINK"]
    },
    { 
      tipe: "kata",
      clue: "Aplikasi untuk menjelajah internet", 
      answer: "BROWSER",
      alternatif: ["FIREFOX" , "CHROME" , "EDGE" , "GOOGLE"]
    }
];

  // ================= STATE GAME =================
  let daftarSoal = [];
  let index = 0;
  let skor = 0;
  let waktu = 20;
  let timerInterval = null;
  let sedangMain = false;
  let modeTerakhir = "kuis";
  let skorTerbaik = Number(localStorage.getItem("skorTerbaikTI")) || 0;

  document.getElementById("skorTerbaik").innerText = skorTerbaik;

  // ================= OPENING =================
  function bukaBeranda() {
    const opening = document.getElementById("opening");

    opening.classList.add("fade-out");

    setTimeout(() => {
      opening.style.display = "none";
      document.getElementById("beranda").classList.remove("hidden");
    }, 600);
  }

  // ================= UTILITAS =================
  function acakArray(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  function tampilkan(id) {
    document.getElementById(id).classList.remove("hidden");
  }

  function sembunyikan(id) {
    document.getElementById(id).classList.add("hidden");
  }

  function jawabanBenar(soal) {
    return soal.tipe === "kuis" ? soal.a[soal.benar] : soal.answer;
  }

  // ================= MULAI GAME =================
  function mulaiGame(mode) {
    modeTerakhir = mode;

    if (mode === "kuis") {
      daftarSoal = acakArray(dataKuis);
    } else if (mode === "kata") {
      daftarSoal = acakArray(dataKata);
    } else {
      daftarSoal = acakArray([...dataKuis, ...dataKata]);
    }

    index = 0;
    skor = 0;
    sedangMain = true;

    document.getElementById("skor").innerText = skor;
    document.getElementById("nomor").innerText = 0;
    document.getElementById("totalSoal").innerText = daftarSoal.length;
    document.getElementById("hasil").innerText = "";

    sembunyikan("beranda");
    tampilkan("game");

    tampilSoal();
  }

  // ================= TAMPIL SOAL =================
  function tampilSoal() {
    clearInterval(timerInterval);

    if (!sedangMain) return;

    if (index >= daftarSoal.length) {
      selesaiGame();
      return;
    }

    const soal = daftarSoal[index];

    document.getElementById("nomor").innerText = index + 1;
    document.getElementById("hasil").innerText = "";
    document.getElementById("pilihan").innerHTML = "";

    if (soal.tipe === "kuis") {
      document.getElementById("soal").innerText = soal.q;
      sembunyikan("areaKata");

      let html = "";
      soal.a.forEach((pilihan, i) => {
        html += `<button onclick="cekJawaban(${i})">${pilihan}</button>`;
      });
      document.getElementById("pilihan").innerHTML = html;
    } else {
      document.getElementById("soal").innerText = "🔤 " + soal.clue;
      tampilkan("areaKata");

      const input = document.getElementById("inputKata");
      input.value = "";
      input.disabled = false;

      setTimeout(() => input.focus(), 100);

      document.getElementById("pilihan").innerHTML =
        `<p class="petunjuk">Jumlah huruf: ${soal.answer.length}</p>`;
    }

    mulaiTimer();
  }

  // ================= TIMER =================
  function mulaiTimer() {
    clearInterval(timerInterval);
    waktu = 20;
    document.getElementById("timer").innerText = "Waktu: " + waktu;

    timerInterval = setInterval(() => {
      if (!sedangMain) {
        clearInterval(timerInterval);
        return;
      }

      waktu--;
      document.getElementById("timer").innerText = "Waktu: " + waktu;

      if (waktu <= 0) {
        clearInterval(timerInterval);

        const soal = daftarSoal[index];
        document.getElementById("hasil").innerText =
          "⏰ Waktu habis! Jawaban: " + jawabanBenar(soal);

        if (soal.tipe === "kata") {
          document.getElementById("inputKata").disabled = true;
        }

        index++;

        setTimeout(() => {
          if (sedangMain) tampilSoal();
        }, 1300);
      }
    }, 1000);
  }

  // ================= CEK JAWABAN KUIS =================
  function cekJawaban(pilih) {
    if (!sedangMain) return;

    clearInterval(timerInterval);

    const soal = daftarSoal[index];

    if (pilih === soal.benar) {
      skor += 10;
      document.getElementById("hasil").innerText = "✅ Benar! +10";
    } else {
      document.getElementById("hasil").innerText =
        "❌ Salah! ";
    }

    document.getElementById("skor").innerText = skor;
    index++;

    setTimeout(() => {
      if (sedangMain) tampilSoal();
    }, 1000);
  }

  // ================= CEK JAWABAN TEBAK KATA =================
  function cekJawabanKata() {
    if (!sedangMain) return;

    const input = document.getElementById("inputKata");
    const jawaban = input.value.trim().toUpperCase();

    if (!jawaban) {
      document.getElementById("hasil").innerText =
        "Ketik jawaban terlebih dahulu.";
      return;
    }

    clearInterval(timerInterval);
    input.disabled = true;

    const soal = daftarSoal[index];
    const daftarJawaban = [soal.answer, ...(soal.alternatif || [])]
      .map(item => item.toUpperCase());

    if (daftarJawaban.includes(jawaban)) {
      skor += 10;
      document.getElementById("hasil").innerText = "✅ Benar! +10";
    } else {
      document.getElementById("hasil").innerText =
        "❌ Salah!";
    }

    document.getElementById("skor").innerText = skor;
    index++;

    setTimeout(() => {
      if (sedangMain) tampilSoal();
    }, 1000);
  }

  // ================= SELESAI =================
  function selesaiGame() {
    sedangMain = false;
    clearInterval(timerInterval);

    document.getElementById("timer").innerText = "Selesai";
    document.getElementById("soal").innerText = "🎉 Permainan Selesai!";
    document.getElementById("pilihan").innerHTML = "";
    sembunyikan("areaKata");

    if (skor > skorTerbaik) {
      skorTerbaik = skor;
      localStorage.setItem("skorTerbaikTI", skorTerbaik);
      document.getElementById("skorTerbaik").innerText = skorTerbaik;
    }

    document.getElementById("hasil").innerHTML =
      `Skor akhir: <strong>${skor}</strong><br><br>` +
      `<button onclick="ulangiGame()">🔁 Main Lagi</button>` +
      `<button class="ghost" onclick="kembaliKeBeranda()">🏠 Beranda</button>`;
  }

  // ================= ULANGI GAME =================
  function ulangiGame() {
    mulaiGame(modeTerakhir);
  }

  // ================= KEMBALI KE BERANDA =================
  function kembaliKeBeranda() {
    sedangMain = false;
    clearInterval(timerInterval);

    sembunyikan("game");
    tampilkan("beranda");

    document.getElementById("skorTerbaik").innerText = skorTerbaik;
  }
