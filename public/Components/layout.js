function yanMenüyüHazırla() {
    const yanMenü = document.getElementById("Yan_menü");
    const açmaButonu = document.getElementById("button");

    if (!yanMenü || !açmaButonu) {
        return;
    }

    const ilkAçılış = !sessionStorage.getItem("sidebarOpened");

    if (ilkAçılış) {
        yanMenü.classList.add("open");
        sessionStorage.setItem("sidebarOpened", "true");
        açmaButonu.setAttribute("aria-expanded", "true");
        açmaButonu.setAttribute("aria-label", "Menüyü kapat");
    } else {
        açmaButonu.setAttribute("aria-expanded", "false");
        açmaButonu.setAttribute("aria-label", "Menüyü aç");
    }

    açmaButonu.onclick = function () {
        const açıkDurum = yanMenü.classList.toggle("open");
        açmaButonu.setAttribute("aria-expanded", String(açıkDurum));
        açmaButonu.setAttribute("aria-label", açıkDurum ? "Menüyü kapat" : "Menüyü aç");
    };

    yanMenü.querySelectorAll("a").forEach((bağlantı) => {
        bağlantı.addEventListener("click", () => {
            yanMenü.classList.remove("open");
            açmaButonu.setAttribute("aria-expanded", "false");
            açmaButonu.setAttribute("aria-label", "Menüyü aç");
        });
    });
}

document.addEventListener("DOMContentLoaded", function () {
    yanMenüyüHazırla();
});