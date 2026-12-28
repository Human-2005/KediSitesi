const form = document.getElementById('kayipIlaniFormu');
const fotoğraf = document.getElementById('kediFotografi');
const önizleme = document.getElementById('fotografOnizleme');
const formMesajı = document.getElementById('formMesaji');

fotoğraf.addEventListener('change', function () {
    if (fotoğraf.files.length === 0) {
        önizleme.className = 'fotograf-onizleme';
        önizleme.removeAttribute('src');
        return;
    }

    const okuyucu = new FileReader();
    okuyucu.onload = function (olay) {
        önizleme.src = olay.target.result;
        önizleme.className = 'fotograf-onizleme visible';
    };
    okuyucu.readAsDataURL(fotoğraf.files[0]);
});

form.addEventListener('submit', function (olay) {
    olay.preventDefault();

    if (!form.checkValidity()) {
        formMesajı.textContent = 'Lütfen tüm zorunlu alanları doldurun.';
        form.reportValidity();
    } else {
        formMesajı.textContent = 'Bu statik sürümde kayıt yapılamaz. Veritabanına kaydetmek için sunucu bağlantısı yeniden kurulmalıdır.';
    }
});