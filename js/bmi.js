/* bmi.js — BMI page logic (afcBmiCategory helper now lives in common.js) */

document.addEventListener("DOMContentLoaded", () => {
  AFC.requireAuth();

  const form = document.getElementById("bmiForm");
  const resultBox = document.getElementById("bmiResult");
  const saved = AFC.get(AFC_KEYS.BMI);

  function render(height, weight, bmi) {
    const cat = afcBmiCategory(bmi);
    document.getElementById("bmiValue").textContent = bmi.toFixed(1);
    const badge = document.getElementById("bmiCategory");
    badge.textContent = cat.label;
    badge.style.background = cat.color + "22";
    badge.style.color = cat.color;
    document.getElementById("bmiTip").textContent = cat.tip;
    resultBox.style.display = "block";
  }

  if (saved) {
    document.getElementById("bmiHeight").value = saved.height;
    document.getElementById("bmiWeight").value = saved.weight;
    render(saved.height, saved.weight, saved.bmi);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const height = parseFloat(document.getElementById("bmiHeight").value);
    const weight = parseFloat(document.getElementById("bmiWeight").value);
    const meters = height / 100;
    const bmi = weight / (meters * meters);

    AFC.set(AFC_KEYS.BMI, { height, weight, bmi, date: AFC.today() });
    render(height, weight, bmi);
  });
});
