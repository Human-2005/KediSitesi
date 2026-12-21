async function showLostCats() {
    const container = document.getElementById('KayıpKediKutuları');

    try {
        const response = await fetch('/api/kayip-kediler');

        if (!response.ok) {
            throw new Error('Kayıp kediler alınamadı.');
        }

        const cats = await response.json();
        container.textContent = '';

        cats.forEach((cat) => {
            const card = document.createElement('article');
            card.className = 'KayıpKediKutusu';

            const image = document.createElement('img');
            image.src = cat.img;
            image.alt = cat.isim;

            const info = document.createElement('div');
            info.className = 'KayıpKediBilgileri';

            info.innerHTML = `
                <h2>${cat.isim}</h2>
                <p><strong>Sahip:</strong> ${cat.sahip}</p>
                <p><strong>Telefon:</strong> ${cat.telefon_no}</p>
                <p><strong>Son görüldüğü adres:</strong> ${cat.son_goruldugu_adres}</p>
            `;

            card.append(image, info);
            container.appendChild(card);
        });
    } catch (error) {
        container.textContent = error.message;
    }
}

showLostCats();