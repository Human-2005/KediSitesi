const form = document.getElementById('hazirlikFormu');
const formMesaji = document.getElementById('formMesaji');
const sonucBolumu = document.getElementById('sonucBolumu');
const sonucBasligi = document.getElementById('sonucBasligi');
const sonucAciklamasi = document.getElementById('sonucAciklamasi');
const onerilerListesi = document.getElementById('onerilerListesi');
const yenidenBaslatButonu = document.getElementById('yenidenBaslat');

function degerlendirmeYap(cevaplar) {
    let puan = 0;
    const oneriler = [];

    if (cevaplar.get('zaman') === 'az') {
        puan -= 2;
        oneriler.push('Günlük oyun, bakım ve birlikte zaman için düzenli bir rutin oluştur. Bir saatten az zaman ayırabiliyorsan destek planı yap.');
    } else if (cevaplar.get('zaman') === 'orta') {
        puan += 1;
        oneriler.push('Ayırabildiğin zamanı oyun, bakım ve birlikte dinlenme için günlük rutine böl.');
    } else {
        puan += 2;
        oneriler.push('Ayırabildiğin zaman güzel bir başlangıç; oyun ve bakım rutinini düzenli sürdürmeye çalış.');
    }

    if (cevaplar.get('ev') === 'apartman') {
        oneriler.push('Apartmanda da mutlu bir yaşam mümkündür. Tırmanma alanı, tırmalama tahtası ve oyunla ev ortamını zenginleştir.');
    } else {
        oneriler.push('Bahçeli evde de kedinin dışarıya güvenli ve kontrollü erişimini planla; pencere ve balkon güvenliğini kontrol et.');
    }

    if (cevaplar.get('butce') === 'sinirli') {
        puan -= 2;
        oneriler.push('Mama, kum, rutin kontroller ve beklenmedik veteriner giderlerini düşünerek gerçekçi bir bütçe ve acil durum birikimi planla.');
    } else if (cevaplar.get('butce') === 'orta') {
        puan += 1;
        oneriler.push('Düzenli masraflara ek olarak ani veteriner ihtiyaçları için bütçende pay ayır.');
    } else {
        puan += 2;
        oneriler.push('Bütçende mama ve kumun yanında rutin kontroller ile beklenmedik veteriner masraflarına da yer ver.');
    }

    if (cevaplar.get('deneyim') === 'ilk') {
        puan -= 1;
        oneriler.push('İlk kedin olacaksa temel bakım, davranışlar ve aşılar hakkında güvenilir kaynaklardan bilgi edin; barınak veya veterinerden destek al.');
    } else {
        puan += 1;
        oneriler.push('Önceki deneyimini yeni kedinin karakterine ve bireysel ihtiyaçlarına göre uyarlamayı unutma.');
    }

    if (cevaplar.get('veteriner') === 'evet') {
        puan += 2;
        oneriler.push('Rutin kontroller ve acil durumlar için ulaşabileceğin veteriner kliniğini önceden belirle.');
    } else if (cevaplar.get('veteriner') === 'hayir') {
        puan -= 3;
        oneriler.push('Veteriner bakımını üstlenmeye hazır olmadan sahiplenmeyi ertele; ulaşım ve masraflar için bir plan oluştur.');
    } else {
        puan -= 1;
        oneriler.push('Yakınındaki veterinerleri, ulaşım ve masraf seçeneklerini araştırıp acil durum planı yap.');
    }

    if (puan >= 5) {
        return {
            baslik: 'Sahiplenmeye İyi Hazırlanmış Görünüyorsun',
            aciklama: 'Yanıtların, bir kedinin temel ihtiyaçlarını karşılamak için sağlam bir başlangıç yaptığını gösteriyor.',
            oneriler: oneriler,
            durum: 'hazir'
        };
    }

    if (puan >= 1) {
        return {
            baslik: 'Biraz Daha Hazırlık Faydalı Olabilir',
            aciklama: 'Bazı konularda iyi bir başlangıcın var. Sahiplenmeden önce aşağıdaki noktaları planlamak sana yardımcı olabilir.',
            oneriler: oneriler,
            durum: 'hazirlaniyor'
        };
    }

    return {
        baslik: 'Daha Fazla Hazırlık Önerilir',
        aciklama: 'Şu an bazı temel ihtiyaçlar için hazırlık yapmak, hem sen hem de sahipleneceğin kedi için daha sağlıklı olacaktır.',
        oneriler: oneriler,
        durum: 'hazir-degil'
    };
}

form.addEventListener('change', function () {
    formMesaji.textContent = '';
});

form.addEventListener('submit', function (olay) {
    olay.preventDefault();

    if (!form.checkValidity()) {
        formMesaji.textContent = 'Devam etmek için lütfen beş sorunun tamamını yanıtla.';
        form.reportValidity();
        return;
    }

    const sonuc = degerlendirmeYap(new FormData(form));
    sonucBasligi.textContent = sonuc.baslik;
    sonucAciklamasi.textContent = sonuc.aciklama;
    sonucBolumu.dataset.durum = sonuc.durum;
    onerilerListesi.replaceChildren();

    sonuc.oneriler.forEach(function (oneri) {
        const listeOgesi = document.createElement('li');
        listeOgesi.textContent = oneri;
        onerilerListesi.appendChild(listeOgesi);
    });

    formMesaji.textContent = '';
    sonucBolumu.hidden = false;
    sonucBolumu.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

yenidenBaslatButonu.addEventListener('click', function () {
    form.reset();
    formMesaji.textContent = '';
    sonucBolumu.hidden = true;
    sonucBolumu.removeAttribute('data-durum');
    onerilerListesi.replaceChildren();
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    form.querySelector('input[type="radio"]').focus();
});
