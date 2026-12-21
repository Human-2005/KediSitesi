const sidebar = document.getElementById("Yan_menü");
const openButton = document.getElementById("Menü");
const closeButton = document.getElementById("Buton_kapat");

openButton.onclick = function() {
    sidebar.classList.add("open");
};

closeButton.onclick = function() {
    sidebar.classList.remove("open");
};
