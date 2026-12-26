async function getDailyCat() {
    try {
        const response = await fetch('/api/gunun-kedisi');

        if (!response.ok) {
            throw new Error(`API hatası: ${response.status}`);
        }

        const cat = await response.json();

        document.getElementById('kediİsmi').textContent = cat.name;
        document.getElementById('kediTürü').textContent = cat.breed;
        document.getElementById('kediYaşı').textContent = cat.age;
        document.getElementById('kediAçıklaması').textContent = cat.description;
        document.getElementById('kediResmi').src = cat.image;
    } catch (error) {
        console.error('Günün Kedisi verisi yüklenemedi:', error);
        document.getElementById('kediAçıklaması').textContent =
            'Günün Kedisi verisi yüklenirken bir sorun oluştu.';
    }
}

getDailyCat();