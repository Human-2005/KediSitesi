const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const app = express();
console.log('CURRENT SERVER FILE:', __filename);
const db = new Database(path.join(__dirname, 'database.db'));

// Serve frontend files from the project directory
app.use(express.static(__dirname));

// Serve images
app.use('/Görseller', express.static(path.join(__dirname, 'Görseller')));

// Explicit route for Günün Kedisi
app.get('/daily-cat', (req, res) => {
    res.sendFile(
        path.join(__dirname, 'GününKedisi', 'GününKedisi.html')
    );
});

// Diagnostic route
app.get('/check-files', (req, res) => {
    const filePath = path.join(
        __dirname,
        'GününKedisi',
        'GününKedisi.html'
    );

    res.json({
        projectDirectory: __dirname,
        htmlFilePath: filePath,
        fileExists: fs.existsSync(filePath)
    });
});

// API endpoint: Get a random cat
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

// Start server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
    
});
app.get('/daily-cat', (req, res) => {
    res.send('DAILY CAT ROUTE WORKS!');
});
