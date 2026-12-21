const sidebar = document.getElementById("Yan_menü");

document.getElementById("Menü").onclick = function() {
    sidebar.classList.add("open");
};

document.getElementById("Buton_kapat").onclick = function() {
    sidebar.classList.remove("open");
};
async function getDailyCat() {

    const response = await fetch('/api/gunun-kedisi');

    const cat = await response.json();

    document.getElementById('kediİsmi').textContent = cat.name;

    document.getElementById('kediTürü').textContent = cat.breed;

    document.getElementById('kediYaşı').textContent = cat.age;

    document.getElementById('kediAçıklaması').textContent = cat.description;

    document.getElementById('kediResmi').src = cat.image;
}

getDailyCat();