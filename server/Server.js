const express = require('express');
const path = require('path');
const db = require('./Database');

const app = express();
const publicDirectory = path.join(__dirname, '..', 'public');

app.use(express.static(publicDirectory));

app.get('/', (req, res) => {
    res.sendFile(path.join(publicDirectory, 'index.html'));
});

app.get('/hakkimizda', (req, res) => {
    res.sendFile(path.join(publicDirectory, 'Hakkımızda', 'Hakkımızda.html'));
});

app.get('/gunun-kedisi', (req, res) => {
    res.sendFile(path.join(publicDirectory, 'GününKedisi', 'GününKedisi.html'));
});

app.get(['/kayip-kediler', '/kayıp-kediler', '/KayıpKediler.html'], (req, res) => {
    res.sendFile(path.join(publicDirectory, 'KayıpKediler', 'KayıpKediler.html'));
});

app.get('/daily-cat', (req, res) => {
    res.sendFile(path.join(publicDirectory, 'GününKedisi', 'GününKedisi.html'));
});

app.get('/check-files', (req, res) => {
    const filePath = path.join(publicDirectory, 'GününKedisi', 'GününKedisi.html');
    const fs = require('fs');

    res.json({
        projectDirectory: path.join(__dirname, '..'),
        htmlFilePath: filePath,
        fileExists: fs.existsSync(filePath)
    });
});

app.get('/api/gunun-kedisi', (req, res) => {
    const cat = db.prepare(`
        SELECT * FROM KediAday
        ORDER BY RANDOM()
        LIMIT 1
    `).get();

    if (!cat) {
        return res.status(404).json({
            error: 'Kedi bulunamadı.'
        });
    }

    res.json(cat);
});

app.get('/api/kayip-kediler', (req, res) => {
    const cats = db.prepare(`
        SELECT isim, sahip, telefon_no, son_goruldugu_adres, img
        FROM KayıpKediler
        ORDER BY id
    `).all();

    res.json(cats);
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
