const httpModülü = require('http');
const dosyaSistemi = require('fs');
const yol = require('path');
const veriTabanı = require('./Database');

const genelDizin = yol.join(__dirname, '..', 'public');
const bağlantıNoktası = 3000;

const içerikTürleri = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

function metinGönder(yanıt, durumKodu, metin) {
    yanıt.writeHead(durumKodu, {
        'Content-Type': 'text/plain; charset=utf-8'
    });
    yanıt.end(yanıt.istekYöntemi === 'HEAD' ? undefined : metin);
}

function dosyaGönder(yanıt, dosyaYolu) {
    dosyaSistemi.stat(dosyaYolu, (durumHatası, bilgiler) => {
        if (durumHatası) {
            yanıt.writeHead(durumHatası.code === 'ENOENT' ? 404 : 500);
            yanıt.end(durumHatası.code === 'ENOENT' ? 'Not Found' : 'Internal Server Error');
            return;
        }

        if (bilgiler.isDirectory()) {
            yanıt.writeHead(404);
            yanıt.end('Not Found');
            return;
        }

        dosyaSistemi.readFile(dosyaYolu, (hata, veri) => {
            if (hata) {
                yanıt.writeHead(hata.code === 'ENOENT' ? 404 : 500);
                yanıt.end(hata.code === 'ENOENT' ? 'Not Found' : 'Internal Server Error');
                return;
            }

            const içerikTürü = içerikTürleri[yol.extname(dosyaYolu).toLowerCase()] || 'application/octet-stream';
            let çıktı = veri;

            if (içerikTürü.startsWith('text/html')) {
                let html = veri.toString('utf8');
                html = html.replace('<div id="navbar-box"></div>', `<div id="navbar-box">${dosyaSistemi.readFileSync(yol.join(genelDizin, 'Components', 'Navigaiton.html'), 'utf8')}</div>`);
                html = html.replace('<div id="sidebar-box"></div>', `<div id="sidebar-box">${dosyaSistemi.readFileSync(yol.join(genelDizin, 'Components', 'Sidebar.html'), 'utf8')}</div>`);
                html = html.replace('<div id="footer-box"></div>', `<div id="footer-box">${dosyaSistemi.readFileSync(yol.join(genelDizin, 'Components', 'Footer.html'), 'utf8')}</div>`);
                çıktı = Buffer.from(html);
            }

            yanıt.writeHead(200, { 'Content-Type': içerikTürü });
            yanıt.end(yanıt.istekYöntemi === 'HEAD' ? undefined : çıktı);
        });
    });
}

function istekGövdesiniOku(istek, bitince) {
    let gövde = '';

    istek.on('data', (parça) => {
        gövde += parça;
    });

    istek.on('end', () => {
        bitince(new URLSearchParams(gövde));
    });
}

function gününKedisiSayfasınıGönder(yanıt) {
    const dosyaYolu = yol.join(genelDizin, 'GününKedisi', 'GününKedisi.html');

    veriTabanı.get('SELECT * FROM KediAday ORDER BY RANDOM() LIMIT 1', (hata, kedi) => {
        dosyaSistemi.readFile(dosyaYolu, 'utf8', (dosyaHatası, html) => {
            if (dosyaHatası || hata || !kedi) {
                metinGönder(yanıt, 500, 'Günün Kedisi verisi yüklenemedi.');
                return;
            }

            html = html.replace('id="kediİsmi"></h2>', `id="kediİsmi">${kedi.name || ''}</h2>`);
            html = html.replace('id="kediTürü"></p>', `id="kediTürü">${kedi.breed || ''}</p>`);
            html = html.replace('id="kediYaşı"></p>', `id="kediYaşı">${kedi.age || ''}</p>`);
            html = html.replace('id="kediAçıklaması"></p>', `id="kediAçıklaması">${kedi.description || ''}</p>`);
            html = html.replace('id="kediResmi" class="img-fluid" src=""', `id="kediResmi" class="img-fluid" src="${kedi.image || ''}"`);
            html = html.replace('<div id="navbar-box"></div>', `<div id="navbar-box">${dosyaSistemi.readFileSync(yol.join(genelDizin, 'Components', 'Navigaiton.html'), 'utf8')}</div>`);
            html = html.replace('<div id="sidebar-box"></div>', `<div id="sidebar-box">${dosyaSistemi.readFileSync(yol.join(genelDizin, 'Components', 'Sidebar.html'), 'utf8')}</div>`);
            html = html.replace('<div id="footer-box"></div>', `<div id="footer-box">${dosyaSistemi.readFileSync(yol.join(genelDizin, 'Components', 'Footer.html'), 'utf8')}</div>`);

            yanıt.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            yanıt.end(yanıt.istekYöntemi === 'HEAD' ? undefined : html);
        });
    });
}

const sunucu = httpModülü.createServer((istek, yanıt) => {
    yanıt.istekYöntemi = istek.method;

    const adres = new URL(istek.url, `http://${istek.headers.host || 'localhost'}`);
    let yolAdresi = decodeURIComponent(adres.pathname);

    if (yolAdresi.length > 1) {
        yolAdresi = yolAdresi.replace(/\/+$/, '');
    }

    if (istek.method === 'POST' && yolAdresi === '/kayip-ilani-ver') {
        istekGövdesiniOku(istek, (alanlar) => {
            const kediAdi = alanlar.get('kedi_adi');
            const tur = alanlar.get('tur');
            const il = alanlar.get('il');
            const ilce = alanlar.get('ilce');
            const mahalle = alanlar.get('mahalle');
            const kayipTarihi = alanlar.get('kayip_tarihi');
            const telefon = alanlar.get('telefon');
            const aciklama = alanlar.get('aciklama');

            if (!kediAdi || !tur || !il || !ilce || !mahalle || !kayipTarihi || !telefon || !aciklama) {
                metinGönder(yanıt, 400, 'Lütfen tüm zorunlu alanları doldurun.');
                return;
            }

            const kayipYeri = `${il} / ${ilce} / ${mahalle}`;
            const sorgu = `
                INSERT INTO KayipKediler
                (kedi_adi, tur, kayip_yeri, kayip_tarihi, telefon, aciklama)
                VALUES (?, ?, ?, ?, ?, ?)
            `;

            veriTabanı.run(sorgu, [kediAdi, tur, kayipYeri, kayipTarihi, telefon, aciklama], (hata) => {
                if (hata) {
                    metinGönder(yanıt, 500, 'İlan kaydedilemedi.');
                    return;
                }

                yanıt.writeHead(302, { Location: '/kayip-kediler?kayit=basarili' });
                yanıt.end();
            });
        });
        return;
    }

    if (istek.method === 'POST' && yolAdresi === '/kedi-oneri') {
        istekGövdesiniOku(istek, (alanlar) => {
            const koşullar = [];
            const parametreler = [];
            const izinler = {
                tuy: ['uzun', 'kisa', 'yok'],
                enerji: ['enerjik', 'uysal'],
                ilgi: ['bagimsiz', 'ilgi_seven']
            };

            for (const sütun in izinler) {
                const değer = alanlar.get(sütun);
                if (değer && izinler[sütun].includes(değer)) {
                    koşullar.push(`${sütun} = ?`);
                    parametreler.push(değer);
                }
            }

            let sorgu = 'SELECT cins, aciklama, tuy, enerji, ilgi, img FROM Kediler';
            if (koşullar.length > 0) {
                sorgu += ` WHERE ${koşullar.join(' AND ')}`;
            }
            sorgu += ' ORDER BY cins';

            veriTabanı.all(sorgu, parametreler, (hata, kediler) => {
                dosyaSistemi.readFile(yol.join(genelDizin, 'Kedi öner', 'KediÖner.html'), 'utf8', (dosyaHatası, html) => {
                    if (dosyaHatası || hata) {
                        metinGönder(yanıt, 500, 'Kedi önerileri yüklenemedi.');
                        return;
                    }

                    let kartlar = '';
                    const tüYEtiketleri = { uzun: 'Uzun', kisa: 'Kısa', yok: 'Tüysüz' };
                    const enerjiEtiketleri = { enerjik: 'Enerjik', uysal: 'Uysal' };
                    const ilgiEtiketleri = { bagimsiz: 'Bağımsız', ilgi_seven: 'İlgi Seven' };

                    for (const kedi of (kediler || [])) {
                        kartlar += `<article class="kedi-kart">
                            <img src="${kedi.img}" alt="${kedi.cins}">
                            <div class="kedi-bilgileri">
                                <h2>${kedi.cins}</h2>
                                <p>${kedi.aciklama}</p>
                                <p>Tüy Uzunluğu: ${tüYEtiketleri[kedi.tuy] || kedi.tuy}</p>
                                <p>Enerji Seviyesi: ${enerjiEtiketleri[kedi.enerji] || kedi.enerji}</p>
                                <p>İlgi İhtiyacı: ${ilgiEtiketleri[kedi.ilgi] || kedi.ilgi}</p>
                            </div>
                        </article>`;
                    }

                    if (kartlar === '') {
                        kartlar = '<p class="sonuc-mesaji">Seçimlerinizle eşleşen bir kedi bulunamadı.</p>';
                    }

                    html = html.replace('<section id="KediSonuclari" class="kedi-sonuclari"></section>', `<section id="KediSonuclari" class="kedi-sonuclari">${kartlar}</section>`);
                    html = html.replace('<div id="navbar-box"></div>', `<div id="navbar-box">${dosyaSistemi.readFileSync(yol.join(genelDizin, 'Components', 'Navigaiton.html'), 'utf8')}</div>`);
                    html = html.replace('<div id="sidebar-box"></div>', `<div id="sidebar-box">${dosyaSistemi.readFileSync(yol.join(genelDizin, 'Components', 'Sidebar.html'), 'utf8')}</div>`);
                    html = html.replace('<div id="footer-box"></div>', `<div id="footer-box">${dosyaSistemi.readFileSync(yol.join(genelDizin, 'Components', 'Footer.html'), 'utf8')}</div>`);

                    yanıt.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
                    yanıt.end(yanıt.istekYöntemi === 'HEAD' ? undefined : html);
                });
            });
        });
        return;
    }

    if (istek.method !== 'GET' && istek.method !== 'HEAD') {
        metinGönder(yanıt, 405, 'Method Not Allowed');
        return;
    }

    if (yolAdresi === '/gunun-kedisi' || yolAdresi === '/daily-cat' || yolAdresi === '/kedi-bakimi') {
        dosyaGönder(yanıt, yol.join(genelDizin, 'KediBakımı', 'KediBakımı.html'));
        return;
    }

    const normalizeEdilmişYol = yolAdresi.toLocaleLowerCase('tr');
    const normalizeEdilmişSayfaYolları = {
        '/': 'AnaSayfa/AnaSayfa.html',
        '/hakkimizda': 'AnaSayfa/AnaSayfa.html',
        '/anasayfa': 'AnaSayfa/AnaSayfa.html',
        '/ansayfa': 'AnaSayfa/AnaSayfa.html',
        '/ana-sayfa': 'AnaSayfa/AnaSayfa.html',
        '/anasayfa.html': 'AnaSayfa/AnaSayfa.html',
        '/anasayfa/anasayfa.html': 'AnaSayfa/AnaSayfa.html',
        '/kediklopedi': 'Kediklopedi/Kediklopedi.html',
        '/kediklopedi.html': 'Kediklopedi/Kediklopedi.html',
        '/kayip-kediler': 'KayıpKediler/KayıpKediler.html',
        '/kayıp-kediler': 'KayıpKediler/KayıpKediler.html',
        '/kayip-ilani-ver': 'KayıpKediler/KayıpKediler.html',
        '/kayıp-ilanı-ver': 'KayıpKediler/KayıpKediler.html',
        '/kayipkediler.html': 'KayıpKediler/KayıpKediler.html',
        '/kedi-oneri': 'Kedi öner/KediÖner.html',
        '/kedi-öner': 'Kedi öner/KediÖner.html',
        '/kediöner.html': 'Kedi öner/KediÖner.html'
    };

    if (normalizeEdilmişSayfaYolları[normalizeEdilmişYol]) {
        dosyaGönder(yanıt, yol.join(genelDizin, normalizeEdilmişSayfaYolları[normalizeEdilmişYol]));
        return;
    }

    const göreliYol = yolAdresi.replace(/^\/+/, '');
    const dosyaYolu = yol.resolve(genelDizin, göreliYol);

    if (!dosyaYolu.startsWith(`${genelDizin}${yol.sep}`)) {
        metinGönder(yanıt, 403, 'Forbidden');
        return;
    }

    dosyaGönder(yanıt, dosyaYolu);
});

sunucu.on('error', (hata) => {
    if (hata.code === 'EADDRINUSE') {
        console.error(`Port ${bağlantıNoktası} zaten kullanılıyor.`);
        process.exitCode = 1;
        return;
    }

    throw hata;
});

sunucu.listen(bağlantıNoktası, () => {
    console.log(`Server running at http://localhost:${bağlantıNoktası}`);
});
