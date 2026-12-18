// Highlights the current section's link in the navbar while scrolling
const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".navbar nav a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  links.forEach(a => {
    a.style.color = a.getAttribute("href") === "#" + current ? "#38bdf8" : "";
  });
});
