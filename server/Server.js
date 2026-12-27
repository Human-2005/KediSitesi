const http = require('http');
const fs = require('fs');
const path = require('path');
const db = require('./Database');

const publicDirectory = path.join(__dirname, '..', 'public');
const port = 3000;

const contentTypes = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};



function sendJson(response, statusCode, data) {
    response.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8'                                              //Tarayıcıya JSON formatında cevap göndermek için oluşturduğumuz bir fonksiyon.
    });                                                                                               //örnek olarak: sendJson(response, 200, { name: 'Tekir' });
    response.end(response.requestMethod === 'HEAD' ? undefined : JSON.stringify(data));
}

function sendFile(response, filePath) {                                                               // Bu fonksiyon bilgisayarımızdaki bir dosyayı okuyup tarayıcıya gönderir.
    fs.stat(filePath, (statError, stats) => {
        if (statError) { 
            console.error(`Dosya bulunamadı: ${filePath}`, statError);
            response.writeHead(statError.code === 'ENOENT' ? 404 : 500);
            response.end(statError.code === 'ENOENT' ? 'Not Found' : 'Internal Server Error');
            return;
        }

        if (stats.isDirectory()) {
            response.writeHead(404);
            response.end('Not Found');
            return;
        }

        fs.readFile(filePath, (error, data) => {
        if (error) {
            console.error(`Dosya okunamadı: ${filePath}`, error);
            response.writeHead(error.code === 'ENOENT' ? 404 : 500);
            response.end(error.code === 'ENOENT' ? 'Not Found' : 'Internal Server Error');
            return;
        }

        const contentType = contentTypes[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
        response.writeHead(200, { 'Content-Type': contentType });
        response.end(response.requestMethod === 'HEAD' ? undefined : data);
        });
    });
}

function handleApi(request, response, pathname, searchParams) {
    if (pathname === '/api/gunun-kedisi') {
        const cat = db.prepare(`
            SELECT * FROM KediAday
            ORDER BY RANDOM()
            LIMIT 1
        `).get();

        if (!cat) {
            sendJson(response, 404, { error: 'Kedi bulunamadı.' });
            return true;
        }

        sendJson(response, 200, cat);
        return true;
    }

    if (pathname === '/api/kayip-kediler') {
        const cats = db.prepare(`
            SELECT isim, sahip, telefon_no, son_goruldugu_adres, img
            FROM KayıpKediler
            ORDER BY id
        `).all();

        sendJson(response, 200, cats);
        return true;
    }

    if (pathname === '/api/kedi-oneri') {
        const allowedFilters = {
            tuy: ['uzun', 'kisa', 'yok'],
            enerji: ['enerjik', 'uysal'],
            ilgi: ['bagimsiz', 'ilgi_seven']
        };
        const conditions = [];
        const parameters = [];

        for (const [column, allowedValues] of Object.entries(allowedFilters)) {
            const value = searchParams.get(column);
            if (value && allowedValues.includes(value)) {
                conditions.push(`${column} = ?`);
                parameters.push(value);
            }
        }

        let sql = 'SELECT cins, aciklama, tuy, enerji, ilgi, img FROM Kediler';

        if (conditions.length > 0) {
            sql += ` WHERE ${conditions.join(' AND ')}`;
        }

        sql += ' ORDER BY cins';

        const cats = db.prepare(sql).all(...parameters);
        sendJson(response, 200, cats);
        return true;
    }

    return false;
}

const server = http.createServer((request, response) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        sendJson(response, 405, { error: 'Method Not Allowed' });
        return;
    }

    response.requestMethod = request.method;

    const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.length > 1) {
        pathname = pathname.replace(/\/+$/, '');
    }

    if (handleApi(request, response, pathname, url.searchParams)) {
        return;
    }

    if (pathname === '/check-files') {
        const filePath = path.join(publicDirectory, 'GününKedisi', 'GününKedisi.html');
        sendJson(response, 200, {
            projectDirectory: path.join(__dirname, '..'),
            htmlFilePath: filePath,
            fileExists: fs.existsSync(filePath)
        });
        return;
    }

    const normalizedPathname = pathname.toLocaleLowerCase('tr');
    const normalizedPageRoutes = {
        '/': 'AnaSayfa/AnaSayfa.html',
        '/hakkimizda': 'AnaSayfa/AnaSayfa.html',
        '/anasayfa': 'AnaSayfa/AnaSayfa.html',
        '/ansayfa': 'AnaSayfa/AnaSayfa.html',
        '/ana-sayfa': 'AnaSayfa/AnaSayfa.html',
        '/anasayfa.html': 'AnaSayfa/AnaSayfa.html',
        '/anasayfa/anasayfa.html': 'AnaSayfa/AnaSayfa.html',
        '/gunun-kedisi': 'GününKedisi/GününKedisi.html',
        '/daily-cat': 'GününKedisi/GününKedisi.html',
        '/kediklopsedi': 'Kediklopsedi/Kediklopsedi.html',
        '/kediklopsedi.html': 'Kediklopsedi/Kediklopsedi.html',
        '/kayip-kediler': 'KayıpKediler/KayıpKediler.html',
        '/kayıp-kediler': 'KayıpKediler/KayıpKediler.html',
        '/kayipkediler.html': 'KayıpKediler/KayıpKediler.html',
        '/kedi-oneri': 'Kedi öner/KediÖner.html',
        '/kedi-öner': 'Kedi öner/KediÖner.html',
        '/kediöner.html': 'Kedi öner/KediÖner.html'
    };

    if (normalizedPageRoutes[normalizedPathname]) {
        sendFile(response, path.join(publicDirectory, normalizedPageRoutes[normalizedPathname]));
        return;
    }

    const relativePath = pathname.replace(/^\/+/, '');
    const filePath = path.resolve(publicDirectory, relativePath);

    if (!filePath.startsWith(`${publicDirectory}${path.sep}`)) {
        sendJson(response, 403, { error: 'Forbidden' });
        return;
    }

    sendFile(response, filePath);
});

server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
        console.error(`Port ${port} zaten kullanılıyor. Mevcut sunucuya http://localhost:${port} adresinden erişebilirsiniz.`);
        process.exitCode = 1;
        return;
    }

    throw error;
});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
