const form = document.getElementById('filtreFormu');
const results = document.getElementById('KediSonuclari');
const message = document.getElementById('sonucMesaji');

const filterLabels = {
    tuy: {
        uzun: 'Uzun',
        kisa: 'Kısa',
        yok: 'Tüysüz'
    },
    enerji: {
        enerjik: 'Enerjik',
        uysal: 'Uysal'
    },
    ilgi: {
        bagimsiz: 'Bağımsız',
        ilgi_seven: 'İlgi Seven'
    }
};

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const selected = new FormData(form);
    const params = new URLSearchParams();

    for (const name of ['tuy', 'enerji', 'ilgi']) {
        const value = selected.get(name);
        if (value) {
            params.set(name, value);
        }
    }

    message.textContent = 'Kediler aranıyor...';
    results.textContent = '';

    try {
        const response = await fetch(`/api/kedi-oneri?${params.toString()}`);
        if (!response.ok) {
            throw new Error('Kediler yüklenemedi.');
        }

        const cats = await response.json();

        if (cats.length === 0) {
            message.textContent = 'Seçimlerinizle eşleşen bir kedi bulunamadı. Filtreleri değiştirebilirsiniz.';
            return;
        }

        message.textContent = `${cats.length} kedi bulundu.`;

        for (const cat of cats) {
            const card = document.createElement('article');
            card.className = 'kedi-kart';

            const image = document.createElement('img');
            image.src = cat.img;
            image.alt = cat.cins;

            const info = document.createElement('div');
            info.className = 'kedi-bilgileri';

            const title = document.createElement('h2');
            title.textContent = cat.cins;

            const description = document.createElement('p');
            description.textContent = cat.aciklama;

            const fur = document.createElement('p');
            fur.textContent = `Tüy Uzunluğu: ${filterLabels.tuy[cat.tuy] || cat.tuy}`;

            const energy = document.createElement('p');
            energy.textContent = `Enerji Seviyesi: ${filterLabels.enerji[cat.enerji] || cat.enerji}`;

            const attention = document.createElement('p');
            attention.textContent = `İlgi İhtiyacı: ${filterLabels.ilgi[cat.ilgi] || cat.ilgi}`;

            info.append(title, description, fur, energy, attention);
            card.append(image, info);
            results.appendChild(card);
        }
    } catch (error) {
        message.textContent = error.message;
    }
});
