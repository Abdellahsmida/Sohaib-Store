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

// start scroll up button
let scrollBtn = document.querySelector(".scroll-up");
scrollBtn.style.opacity = 0;
scrollBtn.addEventListener("click" ,function(){
  window.scrollTo({
    top: 0 ,
    behavior :"smooth"
  })
})
window.addEventListener("scroll" , function() {
  if(window.scrollY > 500) {
    scrollBtn.style.opacity = 1;
  }else {
    scrollBtn.style.opacity = 0;
  }
})
// end scroll up button

// start of categories section

// end of categories section 
