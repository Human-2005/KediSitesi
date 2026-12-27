const Database = require('better-sqlite3');
const path = require('path');

const databasePath = path.join(__dirname, '..', 'database', 'database.db');

const db = new Database(databasePath);

/*
db.exec(`
    CREATE TABLE IF NOT EXISTS KediAday (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        breed TEXT,
        age INTEGER,
        description TEXT,
        image TEXT
    )
`);
db.exec(`
    CREATE TABLE IF NOT EXISTS KayıpKediler (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        isim TEXT NOT NULL,
        sahip TEXT,
        telefon_no TEXT,
        son_goruldugu_adres TEXT,
        img TEXT
    )
`);
db.exec(`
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
*/

module.exports = db;

/*
db.exec(`
    INSERT INTO KayıpKediler (isim, sahip, telefon_no, son_goruldugu_adres, img)
    SELECT 'Mırmır', 'Ahmet Yılmaz', '555-1234', 'İstanbul, Kadıköy', '/Görseller/kedy2.jpg'
    WHERE NOT EXISTS (SELECT 1 FROM KayıpKediler WHERE isim = 'Mırmır');

    INSERT INTO KayıpKediler (isim, sahip, telefon_no, son_goruldugu_adres, img)
    SELECT 'Pamuk', 'Ayşe Demir', '555-5678', 'Ankara, Çankaya', '/Görseller/kady5.jpg'
    WHERE NOT EXISTS (SELECT 1 FROM KayıpKediler WHERE isim = 'Pamuk');

    INSERT INTO KayıpKediler (isim, sahip, telefon_no, son_goruldugu_adres, img)
    SELECT 'Karabas', 'Mehmet Kaya', '555-9012', 'İzmir, Konak', '/Görseller/kedy4.jpg'
    WHERE NOT EXISTS (SELECT 1 FROM KayıpKediler WHERE isim = 'Karabas');

    INSERT INTO KayıpKediler (isim, sahip, telefon_no, son_goruldugu_adres, img)
    SELECT 'Minik', 'Fatma Şahin', '555-3456', 'Bursa, Nilüfer', '/Görseller/kedy7.jpg'
    WHERE NOT EXISTS (SELECT 1 FROM KayıpKediler WHERE isim = 'Minik');
`);
*/

/*
db.exec(`
INSERT OR IGNORE INTO Kediler (cins, aciklama, tuy, enerji, ilgi, img)
VALUES
('Tekir', 'Tekir kediler genellikle çok sosyaldir. Oyuncu, meraklı ve insanlarla vakit geçirmeyi seven kediler olarak ev ortamına kolay uyum sağlar.', 'kisa', 'enerjik', 'ilgi_seven', '/Görseller/Tekir.jpg'),
('British Shorthair', 'British Shorthair kediler sakin, dengeli ve bağımsız karakterleriyle bilinir. Yumuşak halleri ve yuvarlak yüzleriyle dost canlısı bir ev arkadaşıdır.', 'kisa', 'uysal', 'bagimsiz', '/Görseller/BritishShorthair.jpg'),
('Siyam', 'Siyam kediler oldukça sosyal, konuşkan ve zeki kedilerdir. Sahipleriyle güçlü bağ kurar; oyun oynamayı ve ilgi göstermeyi sever.', 'kisa', 'enerjik', 'ilgi_seven', '/Görseller/Siyam.jpg'),
('İran Kedisi', 'İran kedileri uzun ve yumuşak tüyleriyle sakin, sevecen bir karaktere sahiptir. Gürültülü ortamlardan uzak, düzenli ve huzurlu yaşamayı tercih eder.', 'uzun', 'uysal', 'ilgi_seven', '/Görseller/İranKedisi.jpg'),
('Maine Coon', 'Maine Coon kediler büyük yapılarıyla bilinen, oldukça sosyal ve oyuncu kedilerdir. Zeki, uyumlu ve aile bireyleriyle vakit geçirmeyi seven dost canlısı bir cinstir.', 'uzun', 'enerjik', 'ilgi_seven', '/Görseller/MaineCoon.jpg'),
('Russian Blue', 'Russian Blue kediler sakin, temkinli ve oldukça bağımsız kedilerdir. Tanıdık insanlara karşı bağlıdır; sessiz, temiz ve düzenli bir yaşamı sever.', 'kisa', 'uysal', 'bagimsiz', '/Görseller/RussianBlue.jpg'),
('Sphynx', 'Sphynx kediler tüysüz görünüşlerinin yanında sıcak, sosyal ve enerjik karakterleriyle dikkat çeker. İnsanlara yakın olmayı, oyun oynamayı ve ilgi göstermeyi çok sever.', 'yok', 'enerjik', 'ilgi_seven', '/Görseller/SfenkKedisi.jpg'),
('Ankara Kedisi', 'Ankara kedileri beyaz, uzun ve ipeksi tüyleriyle tanınan zeki kedilerdir. Hareketli, meraklı ve sahiplerine oldukça bağlı bir karaktere sahiptir.', 'uzun', 'enerjik', 'bagimsiz', '/Görseller/AnkaraKedisi.jpg'),
('Scottish Fold', 'Scottish Fold kediler kıvrık kulakları ve tatlı görünümleriyle bilinir. Sakin, sevecen ve uyumlu karakterleri sayesinde insanlarıyla yakın ilişki kurmayı sever.', 'kisa', 'uysal', 'ilgi_seven', '/Görseller/Scottish%20FOld.jpg'),
('Bengal', 'Bengal kediler atletik yapıları, benekli tüyleri ve güçlü meraklarıyla öne çıkar. Enerjik, oyuncu ve zeka gerektiren aktiviteleri yapmaktan hoşlanır.', 'kisa', 'enerjik', 'bagimsiz', '/Görseller/Bengal.jpg'),
('Ragdoll', 'Ragdoll kediler yumuşak karakterli, sakin ve insan canlısı kedilerdir. Taşındığında oldukça rahat olabilir ve aile üyelerinin yanında olmayı sever.', 'uzun', 'uysal', 'ilgi_seven', '/Görseller/Ragdoll.jpeg'),
('Devon Rex', 'Devon Rex kediler kısa, dalgalı tüyleri ve büyük kulaklarıyla dikkat çekici görünür. Sosyal, oyuncu ve meraklıdır; insanlarla sürekli etkileşimden hoşlanır.', 'kisa', 'enerjik', 'ilgi_seven', '/Görseller/DevonRex.jpg');
`);
*/
