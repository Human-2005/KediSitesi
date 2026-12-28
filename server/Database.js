const sqlite3 = require('sqlite3').verbose();
const yol = require('path');

const veriTabanıYolu = yol.join(__dirname, '..', 'database', 'database.db');

const veriTabanı = new sqlite3.Database(veriTabanıYolu, (hata) => {
    if (hata) {
        console.error('Veritabanı açılamadı:', hata);
        return;
    }

    veriTabanı.run(`
        CREATE TABLE IF NOT EXISTS KayipKediler (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            kedi_adi TEXT NOT NULL,
            tur TEXT NOT NULL,
            kayip_yeri TEXT NOT NULL,
            kayip_tarihi TEXT NOT NULL,
            telefon TEXT NOT NULL,
            aciklama TEXT NOT NULL
        )
    `);
});

module.exports = veriTabanı;
