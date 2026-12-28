const yanMenü = document.getElementById("Yan_menü");
const menuButonu = document.getElementById("button");

if (yanMenü && menuButonu) {
    menuButonu.onclick = function () {
        if (yanMenü.className === "Yan_menü") {
            yanMenü.className = "Yan_menü open";
            menuButonu.setAttribute("aria-expanded", "true");
            menuButonu.setAttribute("aria-label", "Menüyü kapat");
        } else {
            yanMenü.className = "Yan_menü";
            menuButonu.setAttribute("aria-expanded", "false");
            menuButonu.setAttribute("aria-label", "Menüyü aç");
        }
    };

    for (let i = 0; i < yanMenü.getElementsByTagName("a").length; i++) {
        yanMenü.getElementsByTagName("a")[i].onclick = function () {
            yanMenü.className = "Yan_menü";
            menuButonu.setAttribute("aria-expanded", "false");
            menuButonu.setAttribute("aria-label", "Menüyü aç");
        };
    }
}
