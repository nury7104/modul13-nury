// Mengambil elemen HTML

const deskripsi = document.getElementById("deskripsi");
const btnUbah = document.getElementById("btnUbah");

const status = document.getElementById("status");
const btnStatus = document.getElementById("btnStatus");


// Tombol Mengubah Deskripsi

btnUbah.addEventListener("click", function(){

    deskripsi.innerHTML =
    "Git adalah Version Control System (VCS) yang membantu programmer mengelola perubahan kode, bekerja sama dalam tim, membuat branch, melakukan commit, push, pull, merge, dan menyimpan riwayat pengembangan proyek.";

});


// Tombol Mengubah Status

btnStatus.addEventListener("click", function(){

    status.innerHTML = "Sudah Selesai";

    status.classList.add("selesai");

    btnStatus.innerHTML = "Praktikum Selesai";

    btnStatus.disabled = true;

});