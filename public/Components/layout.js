async function loadComponent(elementId, filePath) {    //Navigation ve Footerı her sayfaya implemente eden script             
    const response = await fetch(filePath); 

    if (!response.ok) {
        throw new Error(`Component yüklenemedi: ${filePath}`);     // Bir sayfa açıp GET isteği gönderdiğmiz zaman o sayfadaki
    }                                                              // elementi ID ile bulup içindeki HTML i değiştirir

    const html = await response.text();

    document.getElementById(elementId).innerHTML = html;   
}

function initializeSidebar() {
    const sidebar = document.getElementById("Yan_menü");
    const openButton = document.getElementById("button");

    if (!sidebar || !openButton) {
        return;
    }

    const firstTime = !sessionStorage.getItem("sidebarOpened");

    if (firstTime) {
        sidebar.classList.add("open");
        sessionStorage.setItem("sidebarOpened", "true");
        openButton.setAttribute("aria-expanded", "true");
        openButton.setAttribute("aria-label", "Menüyü kapat");
    } else {
        openButton.setAttribute("aria-expanded", "false");
        openButton.setAttribute("aria-label", "Menüyü aç");
    }

    openButton.onclick = function () {
        const isOpen = sidebar.classList.toggle("open");
        openButton.setAttribute("aria-expanded", String(isOpen));
        openButton.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
    };

    sidebar.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            sidebar.classList.remove("open");
            openButton.setAttribute("aria-expanded", "false");
            openButton.setAttribute("aria-label", "Menüyü aç");
        });
    });
}

document.addEventListener("DOMContentLoaded", async () => {
    await loadComponent("navbar-box", "/Components/Navigaiton.html"); // Sayfa yüklendiğinde loadComponentsi çalıştır
    await loadComponent("sidebar-box", "/Components/Sidebar.html");
    await loadComponent("footer-box", "/Components/Footer.html");
    initializeSidebar();
});