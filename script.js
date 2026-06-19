document.addEventListener("DOMContentLoaded", () => {
  const topBtn = document.getElementById("topBtn");
  const reveals = document.querySelectorAll(".reveal");

  window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";

    reveals.forEach((element) => {
      const top = element.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        element.classList.add("active");
      }
    });
  });

  topBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});