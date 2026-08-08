/* goals.js — fitness goal selection logic */

document.addEventListener("DOMContentLoaded", () => {
  AFC.requireAuth();

  const options = document.querySelectorAll(".afc-option");
  const continueBtn = document.getElementById("continueBtn");
  const savedGoal = AFC.get(AFC_KEYS.GOAL);
  let selected = savedGoal || null;

  function refresh() {
    options.forEach(opt => {
      opt.classList.toggle("selected", opt.dataset.goal === selected);
    });
    continueBtn.disabled = !selected;
  }

  options.forEach(opt => {
    opt.addEventListener("click", () => {
      selected = opt.dataset.goal;
      refresh();
    });
  });

  continueBtn.addEventListener("click", () => {
    if (!selected) return;
    AFC.set(AFC_KEYS.GOAL, selected);
    window.location.href = "dashboard.html";
  });

  refresh();
});
