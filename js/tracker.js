/* tracker.js — daily habit tracker page logic (uses helpers from common.js) */

document.addEventListener("DOMContentLoaded", () => {
  AFC.requireAuth();

  const todayKey = AFC.today();
  const tracker = AFC.get(AFC_KEYS.TRACKER, {});
  const day = tracker[todayKey] || afcEmptyDay();

  document.getElementById("todayDate").textContent = new Date().toDateString();

  function save() {
    tracker[todayKey] = day;
    AFC.set(AFC_KEYS.TRACKER, tracker);
    document.getElementById("streakCount").textContent = afcComputeStreak();
    updateProgressBar();
  }

  function updateProgressBar() {
    const waterDone = day.water >= 8 ? 1 : day.water / 8;
    const mealsDone = day.meals.filter(m => m).length / 3;
    const workoutDone = day.workout ? 1 : 0;
    const pct = Math.round(((waterDone + mealsDone + workoutDone) / 3) * 100);
    document.getElementById("dayProgressBar").style.width = pct + "%";
  }

  // ---- Water drops ----
  const dropsWrap = document.getElementById("waterDrops");
  function renderDrops() {
    dropsWrap.innerHTML = "";
    for (let i = 0; i < 8; i++) {
      const drop = document.createElement("div");
      drop.className = "afc-water-drop" + (i < day.water ? " filled" : "");
      drop.addEventListener("click", () => {
        // clicking a drop sets the water level up to that glass;
        // clicking the last filled drop again removes it
        day.water = (day.water === i + 1) ? i : i + 1;
        renderDrops();
        document.getElementById("waterCount").textContent = day.water;
        save();
      });
      dropsWrap.appendChild(drop);
    }
    document.getElementById("waterCount").textContent = day.water;
  }
  renderDrops();

  // ---- Meals ----
  [0, 1, 2].forEach(i => {
    const cb = document.getElementById("meal" + i);
    const row = document.querySelector(`.afc-check-row[data-meal="${i}"]`);
    cb.checked = day.meals[i];
    row.classList.toggle("done", day.meals[i]);
    cb.addEventListener("change", () => {
      day.meals[i] = cb.checked;
      row.classList.toggle("done", cb.checked);
      save();
    });
  });

  // ---- Workout ----
  const workoutCb = document.getElementById("workoutDone");
  const workoutRow = document.getElementById("workoutRow");
  workoutCb.checked = day.workout;
  workoutRow.classList.toggle("done", day.workout);
  workoutCb.addEventListener("change", () => {
    day.workout = workoutCb.checked;
    workoutRow.classList.toggle("done", workoutCb.checked);
    save();
  });

  // Initial paint
  document.getElementById("streakCount").textContent = afcComputeStreak();
  updateProgressBar();
});
