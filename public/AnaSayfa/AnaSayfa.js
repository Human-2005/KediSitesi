const yanMenu = document.getElementById("Yan_menü");
const menuButonu = document.getElementById("button");

if (yanMenu && menuButonu) {
    menuButonu.onclick = function () {
        yanMenu.classList.toggle("open");
    };
}