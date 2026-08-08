/* calories.js — daily calorie needs using Mifflin-St Jeor formula */

document.addEventListener("DOMContentLoaded", () => {
  AFC.requireAuth();

  const form = document.getElementById("calForm");
  const resultBox = document.getElementById("calResult");
  const saved = AFC.get(AFC_KEYS.CALORIES);

  function render(calories) {
    document.getElementById("calValue").textContent = Math.round(calories);
    document.getElementById("calTip").textContent =
      "Weight loss ke liye ~500 kcal kam khayein, muscle gain ke liye ~300 kcal zyada.";
    resultBox.style.display = "block";
  }

  if (saved) {
    document.getElementById("calAge").value = saved.age;
    document.getElementById("calGender").value = saved.gender;
    document.getElementById("calHeight").value = saved.height;
    document.getElementById("calWeight").value = saved.weight;
    document.getElementById("calActivity").value = saved.activity;
    render(saved.calories);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const age = parseFloat(document.getElementById("calAge").value);
    const gender = document.getElementById("calGender").value;
    const height = parseFloat(document.getElementById("calHeight").value);
    const weight = parseFloat(document.getElementById("calWeight").value);
    const activity = parseFloat(document.getElementById("calActivity").value);

    // Mifflin-St Jeor BMR formula
    let bmr = 10 * weight + 6.25 * height - 5 * age;
    bmr += (gender === "male") ? 5 : -161;
    const calories = bmr * activity;

    AFC.set(AFC_KEYS.CALORIES, { age, gender, height, weight, activity, calories, date: AFC.today() });
    render(calories);
  });
});
