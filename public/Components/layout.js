const yanMenu = document.getElementById("Yan_menü");
const menuButonu = document.getElementById("button");

if (yanMenu && menuButonu) {
    menuButonu.onclick = function () {
        yanMenu.classList.toggle("open");
        menuButonu.setAttribute("aria-expanded", yanMenu.classList.contains("open"));
        menuButonu.setAttribute("aria-label", yanMenu.classList.contains("open") ? "Menüyü kapat" : "Menüyü aç");
    };

    const menuLinkleri = yanMenu.getElementsByTagName("a");

    for (let i = 0; i < menuLinkleri.length; i++) {
        menuLinkleri[i].onclick = function () {
            yanMenu.classList.remove("open");
            menuButonu.setAttribute("aria-expanded", "false");
            menuButonu.setAttribute("aria-label", "Menüyü aç");
        };
    }
}
