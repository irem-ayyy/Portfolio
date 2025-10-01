const menuIcon = document.getElementById("menu-icon");

const navbar = document.getElementById("navbar-container");

menuIcon.addEventListener("click", () => {
    navbar.classList.toggle("active");
});