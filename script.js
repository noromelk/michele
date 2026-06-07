document.addEventListener("DOMContentLoaded", () => {
    const menuOpenBtn = document.getElementById("menu-open-btn");
    const menuCloseBtn = document.getElementById("menu-close-btn");
    const sideNavigation = document.getElementById("side-navigation");
    const menuLinks = document.querySelectorAll(".menu-link");

    // Մենյուն բացելու իրադարձություն
    menuOpenBtn.addEventListener("click", () => {
        sideNavigation.classList.add("open");
    });

    // Մենյուն փակելու իրադարձություն (X-ի միջոցով)
    menuCloseBtn.addEventListener("click", () => {
        sideNavigation.classList.remove("open");
    });

    // Մենյուն ավտոմատ փակվում է, երբ որևէ բաժին եք ընտրում
    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            sideNavigation.classList.remove("open");
        });
    });
});