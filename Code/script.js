// start of header section
let sideMenu = document.querySelector(".side-menu");
let sideMenuOpenButton = document.querySelector(".side-menu-open-logo");
let sideMenuCloseButton = document.querySelector(".side-menu-close-logo");

sideMenuOpenButton.addEventListener("click" , function() {
    sideMenu.style.display = "flex";
    sideMenuOpenButton.style.display = "none";
    sideMenuCloseButton.style.display = "block";
    sideMenuCloseButton.addEventListener("click" , function() {
        sideMenuCloseButton.style.display = "none";
        sideMenu.style.display = "none";
        sideMenuOpenButton.style.display = "block";
    })
})
// end of header section