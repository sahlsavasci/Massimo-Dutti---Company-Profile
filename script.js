// script.js
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".custom-navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("blurred");
  } else {
    navbar.classList.remove("blurred");
  }
});
