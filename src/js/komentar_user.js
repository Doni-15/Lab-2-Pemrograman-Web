const KOMPONEN_KOMENTAR = {
    foto : [],
    nama_komentar : [],
    komentar : []
}

export function wadahBrosur() {
    const parent_komentar = document.getElementById('semua_komentar');

    for (let i = 0; i < KOMPONEN_KOMENTAR.nama_komentar.length; i++) {
        buatkanKomentar(i);
    }

    function buatkanKomentar(i) {
        const komentar = document.createElement('div');
        komentar.className = 'kotak_komentar';

        komentar.innerHTML = `
            <div class="foto_komentar"></div>
            <div class="isi_komentar">
            <div class="nama_komentar">Nama ${i + 1}</div>
            <div class="komentar">Ini komentar ke-${i + 1}</div>
            </div>
        `;

        parent_komentar.appendChild(komentar);
    }
}