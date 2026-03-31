// Мобильное меню
document.addEventListener("DOMContentLoaded", function () {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger && navMenu) {
    // Открытие/закрытие меню при клике на гамбургер
    hamburger.addEventListener("click", function (e) {
      e.stopPropagation();
      navMenu.classList.toggle("active");
      hamburger.classList.toggle("active");
    });

    // Закрываем меню при клике на ссылку
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        hamburger.classList.remove("active");
      });
    });

    // Закрываем меню при клике вне его
    document.addEventListener("click", function (event) {
      if (
        !navMenu.contains(event.target) &&
        !hamburger.contains(event.target)
      ) {
        navMenu.classList.remove("active");
        hamburger.classList.remove("active");
      }
    });
  }

  // Плавная анимация для социальных карточек
  const socialCards = document.querySelectorAll(".social-card");
  socialCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });
});
