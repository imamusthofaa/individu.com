// VARIABLE untuk menampung daftar barang
let barangList = [];

// FUNCTION: tambah barang ke daftar
function tambahBarang() {
    let nama = document.getElementById("namaBarang").value;
    let harga = document.getElementById("hargaBarang").value;

    if (nama === "" || harga === "") {
        alert("Nama dan harga wajib diisi!");
        return;
    }

    // simpan ke array (MAP data)
    barangList.push({ nama: nama, harga: parseInt(harga) });

    // tampilkan ke list
    let list = document.getElementById("listBarang");
    let item = document.createElement("li");
    item.textContent = nama + " - Rp" + harga;
    list.appendChild(item);

    // kosongkan input
    document.getElementById("namaBarang").value = "";
    document.getElementById("hargaBarang").value = "";
}

// FUNCTION: hitung diskon
function hitungDiskon(total) {
    if (total >= 100000) {
        return total * 0.1; // diskon 10%
    } else if (total >= 50000) {
        return total * 0.05; // diskon 5%
    }
    return 0;
}

// FUNCTION: menghitung total + output
function hitungTotal() {

    let total = 0;

    // PERULANGAN menghitung total harga
    for (let i = 0; i < barangList.length; i++) {
        total += barangList[i].harga;
    }

    let diskon = hitungDiskon(total);
    let totalBayar = total - diskon;

    // OUTPUT ke layar
    document.getElementById("output").innerHTML = `
        <p>Total Belanja : Rp${total}</p>
        <p>Diskon        : Rp${diskon}</p>
        <p><b>Total Dibayar : Rp${totalBayar}</b></p>
    `;
}
