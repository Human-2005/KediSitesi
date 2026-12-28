const sqlite3 = require('sqlite3').verbose();
const yol = require('path');

const veriTabanıYolu = yol.join(__dirname, '..', 'database', 'database.db');

const veriTabanı = new sqlite3.Database(veriTabanıYolu, (hata) => {
    if (hata) {
        console.error('Veritabanı açılamadı:', hata);
        return;
    }

    veriTabanı.run(`
        CREATE TABLE IF NOT EXISTS KediAday (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            breed TEXT,
            age INTEGER,
            description TEXT,
            image TEXT
        )
    `);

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

    veriTabanı.run(`
        CREATE TABLE IF NOT EXISTS Kediler (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            cins TEXT NOT NULL UNIQUE,
            aciklama TEXT,
            tuy TEXT NOT NULL,
            enerji TEXT NOT NULL,
            ilgi TEXT NOT NULL,
            img TEXT
        )
    `);
});

module.exports = veriTabanı;
