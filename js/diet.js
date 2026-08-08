/* diet.js — diet plan selection logic */

const AFC_DIET_MEALS = {
  "Balanced": [
    ["Breakfast", "Oats + fruit + boiled eggs"],
    ["Lunch", "Roti + daal/sabzi + salad"],
    ["Snack", "Yogurt / nuts"],
    ["Dinner", "Grilled chicken/fish + vegetables"]
  ],
  "High Protein": [
    ["Breakfast", "Egg whites + whole wheat toast"],
    ["Lunch", "Grilled chicken breast + brown rice"],
    ["Snack", "Protein shake / cottage cheese"],
    ["Dinner", "Fish/lean meat + steamed vegetables"]
  ],
  "Low Carb": [
    ["Breakfast", "Omelette + avocado"],
    ["Lunch", "Grilled chicken salad (no rice/roti)"],
    ["Snack", "Almonds / cucumber"],
    ["Dinner", "Fish + sauteed greens"]
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  AFC.requireAuth();

  const options = document.querySelectorAll("#dietOptions .afc-option");
  const detailsBox = document.getElementById("dietDetails");
  const mealsList = document.getElementById("dietMealsList");
  let selected = AFC.get(AFC_KEYS.DIET);

  function renderMeals(diet) {
    mealsList.innerHTML = "";
    AFC_DIET_MEALS[diet].forEach(([meal, desc]) => {
      const row = document.createElement("div");
      row.className = "d-flex justify-content-between border-bottom py-2";
      row.innerHTML = `<span class="fw-semibold small">${meal}</span><span class="afc-muted small text-end" style="max-width:60%;">${desc}</span>`;
      mealsList.appendChild(row);
    });
    detailsBox.style.display = "block";
  }

  function refresh() {
    options.forEach(opt => opt.classList.toggle("selected", opt.dataset.diet === selected));
    if (selected) renderMeals(selected);
  }

  options.forEach(opt => {
    opt.addEventListener("click", () => {
      selected = opt.dataset.diet;
      AFC.set(AFC_KEYS.DIET, selected);
      refresh();
    });
  });

  refresh();
});
