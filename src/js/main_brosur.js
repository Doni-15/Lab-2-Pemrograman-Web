// Untuk semua bagian brosur
const KOMPONEN_MAIN_BROSUR = { 
    nama_usaha : ['RYA CLASS', 'Kos Azka'],
    parent_brosur : document.getElementById('wadah_brosur') }

export function aturBrosurContent() {
    const banyak_gambar = KOMPONEN_MAIN_BROSUR.nama_usaha.length;
    let indeks_aktif = 0;
    let autoScrollInterval = null;

    for (let i = 0; i < banyak_gambar; i++) {
        buatBrosur(i);
    }

    function buatBrosur(i) {
        const parent = KOMPONEN_MAIN_BROSUR.parent_brosur;
        const img = document.createElement('img');
        img.src = `./public/${KOMPONEN_MAIN_BROSUR.nama_usaha[i]}.png`;
        img.classList.add('gambar_wadah');
        img.id = `gambar${i}`;
        parent.appendChild(img);

        img.addEventListener('click', () => {
            window.open(`./src/${KOMPONEN_MAIN_BROSUR.nama_usaha[i]}`, '_blank');
        });
    }

    const PANAH = {
        sebelum: document.getElementById('sebelum'),
        sesudah: document.getElementById('sesudah')
    };

    function munculkanKlik() {
        const area = document.querySelector('.main_brosur');
        area.addEventListener('mouseenter', () => {
            PANAH.sebelum.style.display = "flex";
            PANAH.sesudah.style.display = "flex";
        });
        area.addEventListener('mouseleave', () => {
            PANAH.sebelum.style.display = "none";
            PANAH.sesudah.style.display = "none";
        });
    }

    munculkanKlik();

    function updateSemua() {
        const gambar = document.querySelectorAll('.gambar_wadah');
        let jarak = 0;

        if (gambar.length >= 2) {
            const img1 = gambar[0].getBoundingClientRect().left;
            const img2 = gambar[1].getBoundingClientRect().left;
            jarak = img2 - img1;
        }

        updatePosition(jarak, indeks_aktif, gambar);
    }

    function updatePosition(jarak, indeks_aktif, gambar = []) {
        gambar.forEach(el => {
            el.style.transform = `translateX(-${indeks_aktif * jarak}px)`;
            el.style.transition = 'transform 0.5s ease';
        });
    }

    function eventKlikPanah() {
        PANAH.sebelum.addEventListener('click', () => {
            pauseAutoScroll();
            indeks_aktif = (indeks_aktif - 1 + banyak_gambar) % banyak_gambar;
            updateSemua();
        });

        PANAH.sesudah.addEventListener('click', () => {
            pauseAutoScroll();
            indeks_aktif = (indeks_aktif + 1) % banyak_gambar;
            updateSemua();
        });
    }

    function geserLayarSentuh() {
        let touchStartX = 0;
        let touchEndX = 0;
        const container = document.querySelector('.main_brosur');

        container.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, false);

        container.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleGesture();
        }, false);

        function handleGesture() {
            pauseAutoScroll();
            const swipeThreshold = 50;
            if (touchEndX < touchStartX - swipeThreshold) {
                indeks_aktif = (indeks_aktif + 1) % banyak_gambar;
                updateSemua();
            }
            if (touchEndX > touchStartX + swipeThreshold) {
                indeks_aktif = (indeks_aktif - 1 + banyak_gambar) % banyak_gambar;
                updateSemua();
            }
        }
    }

    function pauseAutoScroll(sementara = 3000) {
        clearInterval(autoScrollInterval);
        autoScrollInterval = null;

        setTimeout(() => {
            gulirOtomatis(true);
        }, sementara);
    }

    function gulirOtomatis(aktif) {
        if (autoScrollInterval) clearInterval(autoScrollInterval);
        if (!aktif) return;

        autoScrollInterval = setInterval(() => {
            indeks_aktif = (indeks_aktif + 1) % banyak_gambar;
            updateSemua();
        }, 3000);
    }

    updateSemua();
    eventKlikPanah();
    geserLayarSentuh();
    gulirOtomatis(true); 
}