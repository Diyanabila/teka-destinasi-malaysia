
// Fungsi untuk menukar paparan aplikasi
function showScreen(screenId) {
    const semuaPaparan = document.querySelectorAll(".screen");

    semuaPaparan.forEach(paparan => {
        paparan.hidden = true;
    });

    const paparanDipilih = document.getElementById(screenId);

    if (paparanDipilih) {
        paparanDipilih.hidden = false;
    } else {
        console.error("Paparan tidak dijumpai:", screenId);
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Fungsi untuk memaparkan notifikasi
function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// Paparkan dialog pengesahan logout
function showLogoutDialog() {
    const dialog = document.getElementById("logoutDialog");

    if (dialog && !dialog.open) {
        dialog.showModal();
    }
}

// Tutup dialog logout
function closeLogoutDialog() {
    const dialog = document.getElementById("logoutDialog");

    if (dialog && dialog.open) {
        dialog.close();
    }
}

export {
    showScreen,
    showToast,
    showLogoutDialog,
    closeLogoutDialog
};
