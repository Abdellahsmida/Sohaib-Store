// start of header section
let sideMenu = document.querySelector(".side-menu");
let sideMenuOpenButton = document.querySelector(".side-menu-open-logo");
let sideMenuCloseButton = document.querySelector(".side-menu-close-logo");

sideMenuOpenButton.addEventListener("click", function () {
    sideMenuOpenButton.style.display = "none";
    sideMenuCloseButton.style.display = "block";
    sideMenu.style.display = "flex";
  sideMenu.addEventListener("mouseleave", function () {
      sideMenuOpenButton.style.display = "block";
      sideMenuCloseButton.style.display = "none";
      sideMenu.style.display = "none";
  });
  sideMenuCloseButton.addEventListener("click", function () {
    sideMenuCloseButton.style.display = "none";
    sideMenuOpenButton.style.display = "block";
    sideMenu.style.display = "none";
  });
});
// end of header section
