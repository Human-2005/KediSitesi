const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const databaseDosyasi = path.join(__dirname, "..", "database", "database.db");
const database = new sqlite3.Database(databaseDosyasi, function (hata) {
    if (hata) {
        console.log("Veritabanı açılamadı:", hata);
    } else {
        database.run(`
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
    }
});

module.exports = database;
