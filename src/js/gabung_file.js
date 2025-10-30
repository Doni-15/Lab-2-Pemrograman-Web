import { daftarBrosurKecil } from "./brosur_kecil.js";
import { wadahBrosur } from "./komentar_user.js";
import { aturBrosurContent } from "./main_brosur.js";

document.addEventListener('DOMContentLoaded', () => {
    daftarBrosurKecil();
    wadahBrosur();
    aturBrosurContent();
});