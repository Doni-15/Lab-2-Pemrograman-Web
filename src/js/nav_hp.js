document.addEventListener('DOMContentLoaded', () => {
    const detailProfil = document.getElementById('detail_profil_user');
    const klikProfilUser = document.getElementById('profil_user');

    const detailMenu = document.getElementById('details');
    const klikDetails = document.getElementById('klik_details');


    let isProfileOpen = false;
    let isMenuOpen = false;

    function updateProfileTampilan(status) {
        detailProfil.style.display = status ? 'flex' : 'none';
    }

    function updateMenuTampilan(status) {
        detailMenu.classList.toggle('show', status);
    }

    klikProfilUser.addEventListener('click', () => {
        isProfileOpen = !isProfileOpen;

        if (isProfileOpen) {
            isMenuOpen = false;
            updateMenuTampilan(false);
        }

        updateProfileTampilan(isProfileOpen);
    });

    klikDetails.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;

        if (isMenuOpen) {
            isProfileOpen = false;
            updateProfileTampilan(false);
        }

        updateMenuTampilan(isMenuOpen);
    });

    window.addEventListener('click', (e) => {
        if (!klikProfilUser.contains(e.target) && !detailProfil.contains(e.target)) {
            isProfileOpen = false;
            updateProfileTampilan(false);
        }

        if (!klikDetails.contains(e.target) && !detailMenu.contains(e.target)) {
            isMenuOpen = false;
            updateMenuTampilan(false);
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 1022) {
            isMenuOpen = false;
            updateMenuTampilan(false);
        }
    });

    updateProfileTampilan(false);
    updateMenuTampilan(false);
});
