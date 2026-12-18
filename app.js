
import {
    openDatabase,
    tambahData,
    dapatkanSemuaData,
    padamData
} from "./db.js";

import {
    showScreen,
    showToast,
    showLogoutDialog,
    closeLogoutDialog
} from "./menu.js";

let penggunaAktif = "";
let senaraiSoalan = [];
let nomborSoalan = 0;
let jumlahMarkah = 0;
let sedangMenjawab = false;



const soalanContoh = [
    {
        gambar: "./images/kl.jpg",
        pilihan_a: "Johor",
        pilihan_b: "Kuala Lumpur",
        pilihan_c: "Perak",
        pilihan_d: "Pahang",
        jawapan: "B"
    },
    {
        gambar: "./images/afamosa.jpg",
        pilihan_a: "Sabah",
        pilihan_b: "Melaka",
        pilihan_c: "Kedah",
        pilihan_d: "Negeri Sembilan",
        jawapan: "B"
    },
    {
        gambar: "./images/menara-condong.jpg",
        pilihan_a: "Pulau Pinang",
        pilihan_b: "Terengganu",
        pilihan_c: "Sarawak",
        pilihan_d: "Perak",
        jawapan: "D"
    },
    {
        gambar: "./images/bukit-bendera.jpg",
        pilihan_a: "Pulau Pinang",
        pilihan_b: "Terengganu",
        pilihan_c: "Sarawak",
        pilihan_d: "Kelantan",
        jawapan: "A"
    },
    {
        gambar: "./images/masjid-kristal.jpg",
        pilihan_a: "Kedah",
        pilihan_b: "Johor",
        pilihan_c: "Perak",
        pilihan_d: "Terengganu",
        jawapan: "D"
    },
    {
        gambar: "./images/langkawi.jpg",
        pilihan_a: "Pahang",
        pilihan_b: "Kedah",
        pilihan_c: "Perlis",
        pilihan_d: "Selangor",
        jawapan: "B"
    },
    {
        gambar: "./images/bangunan-sultan-abdul-samad.jpg",
        pilihan_a: "Melaka",
        pilihan_b: "Kelantan",
        pilihan_c: "Kuala Lumpur",
        pilihan_d: "Johor",
        jawapan: "C"
    },
    {
        gambar: "./images/masjid-putra.jpg",
        pilihan_a: "Putrajaya",
        pilihan_b: "Perak",
        pilihan_c: "Kedah",
        pilihan_d: "Sabah",
        jawapan: "A"
    },
    {
        gambar: "./images/gunung-kinabalu.jpg",
        pilihan_a: "Negeri Sembilan",
        pilihan_b: "Selangor",
        pilihan_c: "Perlis",
        pilihan_d: "Sabah",
        jawapan: "D"
    },
    {
        gambar: "./images/batu-caves.jpg",
        pilihan_a: "Negeri Sembilan",
        pilihan_b: "Selangor",
        pilihan_c: "Perlis",
        pilihan_d: "Pulau Pinang",
        jawapan: "B"
    }
];



// Dapatkan elemen HTML
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const loginUsername = document.getElementById("loginUsername");
const loginPassword = document.getElementById("loginPassword");

const registerUsername = document.getElementById("registerUsername");
const registerPassword = document.getElementById("registerPassword");

const showRegisterButton = document.getElementById("showRegister");
const showLoginButton = document.getElementById("showLogin");

const startQuizButton = document.getElementById("startQuiz");
const showLeaderboardButton = document.getElementById("showLeaderboard");
const logoutButton = document.getElementById("logoutButton");

const questionNumber = document.getElementById("questionNumber");
const questionPhoto = document.getElementById("questionPhoto");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const quizFeedback = document.getElementById("quizFeedback");

const finalScore = document.getElementById("finalScore");
const playAgainButton = document.getElementById("playAgain");
const backToMenuButton = document.getElementById("backToMenu");

const leaderboardList = document.getElementById("leaderboardList");
const leaderboardBackButton = document.getElementById("leaderboardBack");

// Paparan daftar akaun
showRegisterButton?.addEventListener("click", () => {
    showScreen("registerScreen");
});

// Kembali ke paparan login
showLoginButton?.addEventListener("click", () => {
    showScreen("loginScreen");
});

// Daftar akaun baharu
registerForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const nama = registerUsername.value.trim();
    const kataLaluan = registerPassword.value.trim();

    if (!nama || !kataLaluan) {
        showToast("Sila lengkapkan semua maklumat.");
        return;
    }

    const pengguna = dapatkanSemuaData("pengguna");

    const sudahWujud = pengguna.some(
        item => item.nama_pengguna.toLowerCase() === nama.toLowerCase()
    );

    if (sudahWujud) {
        showToast("Nama pengguna sudah digunakan.");
        return;
    }

    tambahData("pengguna", {
        nama_pengguna: nama,
        kata_laluan: kataLaluan
    });

    registerForm.reset();

    showToast("Pendaftaran berjaya!");

    showScreen("loginScreen");
});

// Login pengguna
loginForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    const nama = loginUsername.value.trim();
    const kataLaluan = loginPassword.value.trim();

    const pengguna = dapatkanSemuaData("pengguna");

    const akaun = pengguna.find(
        item =>
            item.nama_pengguna === nama &&
            item.kata_laluan === kataLaluan
    );

    if (!akaun) {
        showToast("Nama pengguna atau kata laluan salah.");
        return;
    }

    penggunaAktif = akaun.nama_pengguna;

    loginForm.reset();

    const welcomeMessage = document.getElementById("welcomeMessage");

    if (welcomeMessage) {
        welcomeMessage.textContent = `Selamat datang, ${penggunaAktif}!`;
    }

    showToast("Login berjaya!");

    showScreen("menuScreen");
});

// Masukkan soalan ke dalam database jika masih kosong
function sediakanSoalan() {
    const dataSoalan = dapatkanSemuaData("soalan");

    // Padam rekod soalan lama sahaja
    dataSoalan.forEach(soalan => {
        padamData("soalan", soalan.id);
    });

    // Masukkan 10 soalan baharu
    soalanContoh.forEach(soalan => {
        tambahData("soalan", soalan);
    });

    // Ambil semula soalan daripada SQLite
    senaraiSoalan = dapatkanSemuaData("soalan");
    console.log("Jumlah soalan:", senaraiSoalan.length);
console.log("URL gambar pertama:", senaraiSoalan[0].gambar);
console.log("URL gambar Bukit Bendera:", senaraiSoalan[3].gambar);
console.log("Masjid Putra:", senaraiSoalan[7].gambar);
console.log("Gunung Kinabalu:", senaraiSoalan[8].gambar);
console.log("Batu Caves:", senaraiSoalan[9].gambar);
}

// Mulakan kuiz
startQuizButton?.addEventListener("click", () => {
    sediakanSoalan();

    nomborSoalan = 0;
    jumlahMarkah = 0;

    showScreen("quizScreen");

    paparSoalan();
});


// Paparkan soalan
function paparSoalan() {
    if (nomborSoalan >= senaraiSoalan.length) {
        tamatkanKuiz();
        return;
    }

    sedangMenjawab = true;

    const soalan = senaraiSoalan[nomborSoalan];

    questionNumber.textContent =
        `Soalan ${nomborSoalan + 1} daripada ${senaraiSoalan.length}`;

    questionText.textContent =
        "Di manakah lokasi destinasi ini?";

    // Kosongkan gambar lama sementara gambar baharu dimuatkan
    questionPhoto.style.visibility = "hidden";
    questionPhoto.removeAttribute("src");
    questionPhoto.alt = "Gambar destinasi di Malaysia";

    quizFeedback.textContent = "";
    answerOptions.innerHTML = "";

    // Muatkan gambar baharu
    const gambarBaharu = new Image();

    gambarBaharu.onload = () => {
        questionPhoto.src = soalan.gambar;
        questionPhoto.style.visibility = "visible";
    };

    gambarBaharu.onerror = () => {
        console.log("Gambar gagal dimuatkan:", soalan.gambar);
        questionPhoto.style.visibility = "visible";
        questionPhoto.alt = "Gambar destinasi tidak dapat dimuatkan";
    };

    gambarBaharu.src = soalan.gambar;

    const pilihan = [
        { kod: "A", teks: soalan.pilihan_a },
        { kod: "B", teks: soalan.pilihan_b },
        { kod: "C", teks: soalan.pilihan_c },
        { kod: "D", teks: soalan.pilihan_d }
    ];

    pilihan.forEach(item => {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = `${item.kod}. ${item.teks}`;

        button.addEventListener("click", () => {
            semakJawapan(item.kod);
        });

        answerOptions.appendChild(button);
    });
}

// Semak jawapan pengguna
function semakJawapan(pilihan) {
    if (!sedangMenjawab) return;

    sedangMenjawab = false;

    const jawapanBetul = senaraiSoalan[nomborSoalan].jawapan;

    if (pilihan === jawapanBetul) {
        jumlahMarkah++;

        quizFeedback.textContent = "Betul! Tahniah!";
        quizFeedback.style.color = "#176b57";
    } else {
        quizFeedback.textContent =
            `Jawapan kurang tepat. Jawapan betul ialah ${jawapanBetul}.`;

        quizFeedback.style.color = "#c0392b";
    }

    const butangJawapan = answerOptions.querySelectorAll("button");

    butangJawapan.forEach(button => {
        button.disabled = true;
    });

    setTimeout(() => {
        nomborSoalan++;
        paparSoalan();
    }, 1200);
}

// Tamatkan kuiz dan simpan markah
function tamatkanKuiz() {
    const tarikh = new Date().toLocaleDateString("ms-MY");

    tambahData("markah", {
        nama_pengguna: penggunaAktif,
        markah: jumlahMarkah,
        tarikh: tarikh
    });

    finalScore.textContent =
        `${jumlahMarkah} / ${senaraiSoalan.length}`;

    showScreen("resultScreen");
}

// Main semula
playAgainButton?.addEventListener("click", () => {
    nomborSoalan = 0;
    jumlahMarkah = 0;

    showScreen("quizScreen");

    paparSoalan();
});

// Kembali ke menu utama
backToMenuButton?.addEventListener("click", () => {
    showScreen("menuScreen");
});

// Paparkan papan markah
showLeaderboardButton?.addEventListener("click", () => {
    paparPapanMarkah();

    showScreen("leaderboardScreen");
});

function paparPapanMarkah() {
    const semuaMarkah = dapatkanSemuaData("markah");

    semuaMarkah.sort((a, b) => b.markah - a.markah);

    leaderboardList.innerHTML = "";

    if (semuaMarkah.length === 0) {
        leaderboardList.textContent = "Belum ada rekod markah.";
        return;
    }

    semuaMarkah.forEach((item, index) => {
        const rekod = document.createElement("p");

        rekod.textContent =
            `${index + 1}. ${item.nama_pengguna} - ${item.markah}/10 (${item.tarikh})`;

        leaderboardList.appendChild(rekod);
    });
}

// Kembali dari papan markah
leaderboardBackButton?.addEventListener("click", () => {
    showScreen("menuScreen");
});

// Paparkan dialog logout
logoutButton?.addEventListener("click", () => {
    showLogoutDialog();
});

// Pengesahan logout
document.getElementById("confirmLogout")?.addEventListener("click", () => {
    penggunaAktif = "";

    closeLogoutDialog();

    showScreen("loginScreen");

    showToast("Anda telah log keluar.");
});

// Batal logout
document.getElementById("cancelLogout")?.addEventListener("click", () => {
    closeLogoutDialog();
});

// Buka database apabila aplikasi dimulakan
async function mulaAplikasi() {
    try {
        await openDatabase();

        sediakanSoalan();

        showScreen("loginScreen");

        console.log("Database SQLite berjaya dibuka.");
        console.log("Aplikasi Teka Destinasi Malaysia sedia digunakan.");
    } catch (error) {
        console.error("Ralat aplikasi:", error);

        showToast("Database gagal dibuka. Sila semak sambungan.");
    }
}

mulaAplikasi();

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(() => console.log("Service Worker berjaya didaftarkan!"))
            .catch(error => console.error("Service Worker gagal:", error));
    });
}
