const sidebar = document.getElementById("Yan_menü");

document.getElementById("Menü").onclick = function() {
    sidebar.classList.add("open");
};

document.getElementById("Buton_kapat").onclick = function() {
    sidebar.classList.remove("open");
};