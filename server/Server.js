const express = require('express');
const path = require('path');
const db = require('./Database');

const app = express();
const publicDirectory = path.join(__dirname, '..', 'public');
const componentsDirectory = path.join(__dirname, '..', 'Components');

app.use(express.static(publicDirectory));
app.use('/Components', express.static(componentsDirectory));

app.get('/', (req, res) => {
    res.sendFile(path.join(publicDirectory, 'AnaSayfa', 'AnaSayfa.html'));
});

app.get(['/hakkimizda', '/anasayfa', '/ana-sayfa'], (req, res) => {
    res.sendFile(path.join(publicDirectory, 'AnaSayfa', 'AnaSayfa.html'));
});

app.get('/gunun-kedisi', (req, res) => {
    res.sendFile(path.join(publicDirectory, 'GününKedisi', 'GününKedisi.html'));
});

app.get(['/kayip-kediler', '/kayıp-kediler', '/KayıpKediler.html'], (req, res) => {
    res.sendFile(path.join(publicDirectory, 'KayıpKediler', 'KayıpKediler.html'));
});

app.get(['/kedi-oneri', '/kedi-öner', '/KediÖner.html'], (req, res) => {
    res.sendFile(path.join(publicDirectory, 'Kedi öner', 'KediÖner.html'));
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

app.get('/api/kedi-oneri', (req, res) => {
    const allowedFilters = {
        tuy: ['uzun', 'kisa', 'yok'],
        enerji: ['enerjik', 'uysal'],
        ilgi: ['bagimsiz', 'ilgi_seven']
    };
    const conditions = [];
    const parameters = [];

    for (const [column, allowedValues] of Object.entries(allowedFilters)) {
        const value = req.query[column];
        if (value && allowedValues.includes(value)) {
            conditions.push(`${column} = ?`);
            parameters.push(value);
        }
    }

    let sql = `
        SELECT cins, aciklama, tuy, enerji, ilgi, img
        FROM Kediler
    `;

    if (conditions.length > 0) {
        sql += ` WHERE ${conditions.join(' AND ')}`;
    }

    sql += ' ORDER BY cins';

    const cats = db.prepare(sql).all(...parameters);
    res.json(cats);
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
