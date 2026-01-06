document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formTransaksi");
    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            let nama = document.getElementById("nama").value;
            let jenis = document.getElementById("jenis").value;
            let jumlah = document.getElementById("jumlah").value;
            let error = document.getElementById("error");

            if (nama === "" || jenis === "" || jumlah === "") {
                error.textContent = "Semua data harus diisi!";
            } else {
                error.textContent = "";
                alert("Transaksi berhasil disimpan");
                form.reset();
            }
        });
    }
});
