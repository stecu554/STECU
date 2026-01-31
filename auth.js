// auth.js
// Cek apakah ada user yang sedang login
(function() {
    const session = localStorage.getItem('currentUser');
    if (!session) {
        alert("SOP SECURITY: Sesi berakhir atau Anda belum login!");
        window.location.href = "login.html";
    }
})();
