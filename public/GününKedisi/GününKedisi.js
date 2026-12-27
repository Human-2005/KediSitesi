async function getDailyCat() {
    const fields = {
        name: document.getElementById('kediİsmi'),
        breed: document.getElementById('kediTürü'),
        age: document.getElementById('kediYaşı'),
        description: document.getElementById('kediAçıklaması'),
        image: document.getElementById('kediResmi')
    };

    try {
        const response = await fetch('/api/gunun-kedisi');

        if (!response.ok) {
            throw new Error(`API hatası: ${response.status}`);
        }

        const cat = await response.json();

        fields.name.textContent = cat.name;
        fields.breed.textContent = cat.breed;
        fields.age.textContent = cat.age;
        fields.description.textContent = cat.description;
        fields.image.src = cat.image;
        fields.image.alt = `${cat.name}, ${cat.breed}`;
    } catch (error) {
        console.error('Günün Kedisi verisi yüklenemedi:', error);
        fields.description.textContent = 'Günün Kedisi verisi yüklenirken bir sorun oluştu.';
    }
}

getDailyCat();