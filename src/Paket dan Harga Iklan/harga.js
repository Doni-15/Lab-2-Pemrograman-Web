function TampilanBenefit() {
    const HARGA = {
        vip : document.getElementById('vip-member'),
        biasa : document.getElementById('member-biasa'),
        benefit : document.getElementById('benefit')
    };

    const setBanyakBulan = setupPenghitungBulan(0);

    HARGA.vip.addEventListener('click', () => {
        vip();
        HARGA.vip.style.backgroundColor = '#40b0bf';
        HARGA.biasa.style.backgroundColor = '#71c9ce';
        setBanyakBulan(1, 50000);
    });
    
    HARGA.biasa.addEventListener('click', () =>{
        biasa();
        HARGA.biasa.style.backgroundColor = '#40b0bf';
        HARGA.vip.style.backgroundColor = '#71c9ce';
        setBanyakBulan(1, 30000);
    });

    const vip = () => {
        HARGA.benefit.innerHTML = isi_vip();
    };
    
    const biasa = () => {
        HARGA.benefit.innerHTML = isi_biasa();
    };
}

function setupPenghitungBulan(nilaiAwal) {
    const elemen = {
        tambah: document.getElementById('tambah'),
        jumlah: document.getElementById('jumlah'),
        kurang: document.getElementById('kurang'),
        total_harga: document.getElementById('total_harga')
    };
    
    const minBulan = 1; 
    const maxBulan = 99;
    
    let banyak_bulan = nilaiAwal;    

    let n = 0;

    const updateTampilan = () => {
        if (elemen.jumlah) {
            elemen.jumlah.innerText = banyak_bulan;
        }
        
        if (elemen.total_harga) {
            const hargaTampil = n.toLocaleString('id-ID');
            const totalTampil = (banyak_bulan * n).toLocaleString('id-ID');
            elemen.total_harga.innerHTML = `
                <div class="border-r-2 h-[40px] flex items-center pr-3">Harga</div>
                <div class="pl-3 text-base md:text-xl">
                    ${banyak_bulan} X Rp${hargaTampil} = Rp${totalTampil}
                </div>
            `;
        }

        if (banyak_bulan === 0) {
            if (elemen.tambah) {
                elemen.tambah.disabled = true;
                elemen.tambah.style.cursor = 'not-allowed';
            }
            if (elemen.kurang) {
                elemen.kurang.disabled = true;
                elemen.kurang.style.cursor = 'not-allowed';
            }
            // elemen.total_harga.style.display = 'none';
        } 
        else {
            if (elemen.tambah) {
                elemen.tambah.disabled = (banyak_bulan >= maxBulan);
                elemen.tambah.style.cursor = (banyak_bulan >= maxBulan) ? 'not-allowed' : 'pointer';
            }
            if (elemen.kurang) {
                elemen.kurang.disabled = (banyak_bulan <= minBulan);
                elemen.kurang.style.cursor = (banyak_bulan <= minBulan) ? 'not-allowed' : 'pointer';
            }
            elemen.total_harga.style.display = 'flex';
        }
    };

    if (elemen.tambah) {
        elemen.tambah.addEventListener('click', () => {
            if (banyak_bulan < maxBulan) {
                if (banyak_bulan === 0) {
                    banyak_bulan = minBulan; 
                } else {
                    banyak_bulan++;
                }
                updateTampilan();
            }
        });
    }
    
    if (elemen.kurang) {
        elemen.kurang.addEventListener('click', () => {
            if (banyak_bulan > minBulan) { 
                banyak_bulan--;
                updateTampilan();
            }
        });
    }

    updateTampilan();
        
    const setValue = (newValue, newPrice) => {
        if (newPrice !== undefined) {
            n = newPrice;
        }

        if (newValue >= minBulan && newValue <= maxBulan) {
            banyak_bulan = newValue;
        } else if (newValue === 0) {
            banyak_bulan = 0;
        }
        
        updateTampilan();
    };
    
    return setValue;
}

const isi_vip = () => {
    return `
        <li>Iklan banner di homepage utama InfoMitra</li>
        <li>Iklan banner di media sosial InfoMitra</li>
        <li>Website lengkap dengan fitur tambahan (form kontak, galeri, dll)</li>
        <li>Akses ke halaman promosi mitra dengan desain dapat disesuaikan</li>
        <li>Manajemen konten dan update tak terbatas</li>
        <li>Prioritas dukungan pelanggan</li>
    `
};

const isi_biasa = () => {
    return `
        <li>Brosur digital standar di platform InfoMitra</li>
        <li>Akses ke halaman promosi mitra dengan desain template</li>
        <li>Update konten brosur 1 kali per bulan</li>
        <li>Statistik pengunjung dasar</li>
    `
};

document.addEventListener('DOMContentLoaded', TampilanBenefit);