var nav = document.getElementById("nav");
var burger = document.getElementById("burger");
var links = document.getElementById("links");

// Menu gets a background after scrolling
window.addEventListener("scroll", function () {
  nav.classList.toggle("scrolled", window.scrollY > 30);
});

// Open and close the menu on phones
burger.addEventListener("click", function () {
  links.classList.toggle("open");
});

var menuLinks = links.querySelectorAll("a");
for (var i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener("click", function () {
    links.classList.remove("open");
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
