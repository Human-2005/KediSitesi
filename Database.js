const Database = require('better-sqlite3');

const db = new Database('database.db');
/*
db.exec(`
    CREATE TABLE IF NOT EXISTS KediAday(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        breed TEXT,
        age INTEGER,
        description TEXT,
        image TEXT
    )
`);
    
console.log("DB hazır");

db.close();*/
db.exec(`
    INSERT INTO KediAday (name, breed, age, description, image) VALUES
    ('Ciyo', 'Tekir', 3, 'Dost canlısı ve sevecen bir kedi.', '/Görseller/kedy1.jpg'),
    ('Duman', 'Kirli', 2, 'Uzuntüylere sahip, iri yapılı bir kedi.', '/Görseller/kedy6.jpg'),
    ('Minnos', 'Tekir', 1, 'Çok oyuncu , yaramaz ve konuşkan bir kedi.', '/Görseller/kedy8.jpg'),
    ('Aziz', 'Tekir', 1, 'Aziz hakkında konuşmuyoruz.', '/Görseller/kedy3.jpg');
`);