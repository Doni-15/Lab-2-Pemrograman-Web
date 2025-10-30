// Untuk semua bagian daftar brosur
// 'https://ik.imagekit.io/sdm/Artikel%20Contoh/Contoh%20Brosur%20Iklan/05-Contoh-Brosur-Iklan.jpg'
const KOMPONEN_DAFTAR_BROSUR = {
    gambar_brosur_kecil : [
        'icon.jpg', 'icon.jpg'
    ],
    deskripsi : [
        'RYA CLASS', 'Kos Azka'
    ]
}

// Atur tampilan daftar brosur
export function daftarBrosurKecil() {
    const parent_brosur_kecil = document.getElementById('semua_brosur');
    for (let i = 0; i < KOMPONEN_DAFTAR_BROSUR.gambar_brosur_kecil.length; i++) {
        buatBrosurKecil(i);
    }

    function buatBrosurKecil(i) {
        const n = `${KOMPONEN_DAFTAR_BROSUR.deskripsi[i]}`;
        const m = `${KOMPONEN_DAFTAR_BROSUR.gambar_brosur_kecil[i]}`;

        const brosur_kecil = document.createElement('div');
        brosur_kecil.id = `brosur_kecil${i}`;
        brosur_kecil.className = `kotak_brosur`;

        brosur_kecil.innerHTML = `
            <div class="gambar_produk" id="gambar_produk${i}"></div>
            <div class="deskripsi" id="deskripsi${i}">${n}</div>
            <div class="selengkapnya" id="selengkapnya${i}">
                <a href="./src/${n}/" target="_blank">
                    <span>Kunjungi</span>
                </a>
            </div>
        `;

        parent_brosur_kecil.appendChild(brosur_kecil);
        brosur_kecil.addEventListener('click', () => {
            window.open(`./src/${n}`, '_blank');
        });

        const gambar_produk = document.getElementById(`gambar_produk${i}`);
        gambar_produk.style.backgroundImage = `url('./src/${n}/${m}')`;
    }
}