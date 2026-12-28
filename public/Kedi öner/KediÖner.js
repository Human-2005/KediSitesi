class Kedi {
    constructor(cins, tuy, enerji, ilgi, resim) {
        this.cins = cins;
        this.tuy = tuy;
        this.enerji = enerji;
        this.ilgi = ilgi;
        this.resim = resim;
    }
}

const kediler = [
    new Kedi("Tekir", "Kısa", "Enerjik", "İlgi isteyen", "../Görseller/Tekir.jpg"),
    new Kedi("British Shorthair", "Kısa", "Uysal", "Bağımsız", "../Görseller/BritishShorthair.jpg"),
    new Kedi("Siyam", "Kısa", "Enerjik", "İlgi isteyen", "../Görseller/Siyam.jpg"),
    new Kedi("İran Kedisi", "Uzun", "Uysal", "İlgi isteyen", "../Görseller/İranKedisi.jpg"),
    new Kedi("Maine Coon", "Uzun", "Enerjik", "İlgi isteyen", "../Görseller/MaineCoon.jpg"),
    new Kedi("Russian Blue", "Kısa", "Uysal", "Bağımsız", "../Görseller/RussianBlue.jpg"),
    new Kedi("Sphynx", "Tüysüz", "Enerjik", "İlgi isteyen", "../Görseller/SfenkKedisi.jpg"),
    new Kedi("Ankara Kedisi", "Uzun", "Enerjik", "Bağımsız", "../Görseller/AnkaraKedisi.jpg"),
    new Kedi("Scottish Fold", "Kısa", "Uysal", "İlgi isteyen", "../Görseller/Scottish%20FOld.jpg"),
    new Kedi("Bengal", "Kısa", "Enerjik", "Bağımsız", "../Görseller/Bengal.jpg"),
    new Kedi("Ragdoll", "Uzun", "Uysal", "İlgi isteyen", "../Görseller/Ragdoll.jpeg"),
    new Kedi("Devon Rex", "Kısa", "Enerjik", "İlgi isteyen", "../Görseller/DevonRex.jpg")
];

const filtreFormu = document.getElementById("filtreFormu");
const sonucMesaji = document.getElementById("sonucMesaji");
const kediSonuclari = document.getElementById("KediSonuclari");

function secilenDegeriAl() {
    const tuyUzun = document.getElementById("tuyUzun");
    const tuyKisa = document.getElementById("tuyKisa");
    const tuyYok = document.getElementById("tuyYok");
    const enerjiEnerjik = document.getElementById("enerjiEnerjik");
    const enerjiUysal = document.getElementById("enerjiUysal");
    const ilgiBagimsiz = document.getElementById("ilgiBagimsiz");
    const ilgiSeven = document.getElementById("ilgiSeven");

    let tuy = "";
    let enerji = "";
    let ilgi = "";

    if (tuyUzun.checked) {
        tuy = "Uzun";
    } else if (tuyKisa.checked) {
        tuy = "Kısa";
    } else if (tuyYok.checked) {
        tuy = "Tüysüz";
    }

    if (enerjiEnerjik.checked) {
        enerji = "Enerjik";
    } else if (enerjiUysal.checked) {
        enerji = "Uysal";
    }

    if (ilgiBagimsiz.checked) {
        ilgi = "Bağımsız";
    } else if (ilgiSeven.checked) {
        ilgi = "İlgi isteyen";
    }

    return { tuy: tuy, enerji: enerji, ilgi: ilgi };
}

function kediOneriGoster() {
    const secimler = secilenDegeriAl();

    if (secimler.tuy === "" || secimler.enerji === "" || secimler.ilgi === "") {
        sonucMesaji.textContent = "Lütfen üç seçeneği de işaretleyin.";
        kediSonuclari.innerHTML = "";
        return;
    }

    let bulunanKediSayisi = 0;
    let kartlar = "";

    for (let i = 0; i < kediler.length; i++) {
        if (kediler[i].tuy === secimler.tuy &&
            kediler[i].enerji === secimler.enerji &&
            kediler[i].ilgi === secimler.ilgi) {
            bulunanKediSayisi++;
            kartlar += `
                <article class="kedi-kart">
                    <img src="${kediler[i].resim}" alt="${kediler[i].cins}">
                    <div class="kedi-bilgileri">
                        <h2>${kediler[i].cins}</h2>
                        <p>Tüy: ${kediler[i].tuy}</p>
                        <p>Enerji: ${kediler[i].enerji}</p>
                        <p>İlgi: ${kediler[i].ilgi}</p>
                    </div>
                </article>
            `;
        }
    }

    if (bulunanKediSayisi === 0) {
        sonucMesaji.textContent = "Seçimlerinizle eşleşen bir kedi bulunamadı.";
        kediSonuclari.innerHTML = "";
    } else {
        sonucMesaji.textContent = bulunanKediSayisi + " kedi bulundu.";
        kediSonuclari.innerHTML = kartlar;
    }
}

filtreFormu.addEventListener("submit", function (olay) {
    olay.preventDefault();
    kediOneriGoster();
});
