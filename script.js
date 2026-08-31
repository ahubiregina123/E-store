const menuIcon = document.getElementsByClassName("menu-icon")[0];

const closingIcon = document.getElementsByClassName("closing-icon")[0];

const mobileNavBar = document.getElementsByClassName("mobile-nav")[0];

closingIcon.addEventListener("click", () => {
  mobileNavBar.style.display = "none";
});

menuIcon.addEventListener("click", () => {
  mobileNavBar.style.display = "flex";
});
