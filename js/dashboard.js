/* dashboard.js — progress dashboard logic */

document.addEventListener("DOMContentLoaded", () => {
  const user = AFC.requireAuth();
  if (!user) return;

  document.getElementById("dashGreeting").textContent = "Welcome back, " + user.name.split(" ")[0] + "!";

  // ---- Stat cards ----
  const bmi = AFC.get(AFC_KEYS.BMI);
  const bmiNumEl = document.getElementById("statBmi");
  const bmiTagEl = document.getElementById("statBmiTag");
  if (bmi) {
    bmiNumEl.textContent = bmi.bmi.toFixed(1);
    const cat = afcBmiCategory ? afcBmiCategory(bmi.bmi) : null;
    if (cat) {
      bmiTagEl.textContent = cat.label;
      bmiTagEl.style.color = cat.color;
      bmiNumEl.classList.toggle("warn", cat.label === "Overweight" || cat.label === "Underweight");
      bmiNumEl.classList.toggle("danger", cat.label === "Obese");
    }
  } else {
    bmiNumEl.textContent = "--";
  }

  const cal = AFC.get(AFC_KEYS.CALORIES);
  document.getElementById("statCalories").textContent = cal ? Math.round(cal.calories) : "--";

  const tracker = AFC.get(AFC_KEYS.TRACKER, {});
  const todayKey = AFC.today();
  const todayData = tracker[todayKey] || afcEmptyDay();
  document.getElementById("statWater").textContent = todayData.water + "/8";

  const streak = afcComputeStreak();
  document.getElementById("statStreak").textContent = streak;
  document.getElementById("dashStreak").textContent = streak;

  // ---- Plan summary ----
  document.getElementById("planGoal").textContent = AFC.get(AFC_KEYS.GOAL) || "Not set";
  document.getElementById("planWorkout").textContent = AFC.get(AFC_KEYS.WORKOUT) || "Not set";
  document.getElementById("planDiet").textContent = AFC.get(AFC_KEYS.DIET) || "Not set";

  // ---- Weekly bar chart (last 7 days completion %) ----
  const barsWrap = document.getElementById("weekBars");
  barsWrap.innerHTML = "";
  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const day = tracker[key] || afcEmptyDay();
    const isToday = key === todayKey;

    const waterPct = Math.min(day.water / 8, 1);
    const mealsPct = day.meals.filter(m => m).length / 3;
    const workoutPct = day.workout ? 1 : 0;
    const pct = Math.round(((waterPct + mealsPct + workoutPct) / 3) * 100);

    const col = document.createElement("div");
    col.className = "bar-col" + (isToday ? " is-today" : "");
    col.innerHTML = `
      <div class="bar-pct">${pct > 0 ? pct + "%" : ""}</div>
      <div class="bar-track">
        <div class="bar" style="height:${pct}%;" title="${pct}% complete"></div>
      </div>
      <div class="bar-day">${dayLabels[d.getDay()]}${isToday ? " •" : ""}</div>
    `;
    barsWrap.appendChild(col);
  }
});
