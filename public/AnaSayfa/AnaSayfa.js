const yanMenü = document.getElementById("Yan_menü");

document.getElementById("Menü").onclick = function() {
    yanMenü.classList.add("open");
};

document.getElementById("Buton_kapat").onclick = function() {
    yanMenü.classList.remove("open");
};