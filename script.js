const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
function toggleResearchCard(clickedCard) {
  const isAlreadyExpanded = clickedCard.classList.contains('expanded');

  // Close all research cards first
  document.querySelectorAll('.research-card').forEach(card => {
    card.classList.remove('expanded');
    const hint = card.querySelector('.expand-hint');
    if (hint) hint.textContent = 'Click to explore +';
  });

  // Expand the clicked card if it wasn't already open
  if (!isAlreadyExpanded) {
    clickedCard.classList.add('expanded');
    const hint = clickedCard.querySelector('.expand-hint');
    if (hint) hint.textContent = 'Click to collapse −';
  }
}
