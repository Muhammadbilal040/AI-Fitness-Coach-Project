/* workout.js — workout plan selection logic */

const AFC_WORKOUT_SCHEDULES = {
  Beginner: [
    ["Monday", "Full body bodyweight circuit"],
    ["Tuesday", "Rest / light walk"],
    ["Wednesday", "Full body bodyweight circuit"],
    ["Thursday", "Rest"],
    ["Friday", "Full body bodyweight circuit"],
    ["Saturday", "Stretching / mobility"],
    ["Sunday", "Rest"]
  ],
  Intermediate: [
    ["Monday", "Upper body strength"],
    ["Tuesday", "Cardio (30 min)"],
    ["Wednesday", "Lower body strength"],
    ["Thursday", "Rest / mobility"],
    ["Friday", "Full body strength"],
    ["Saturday", "Cardio + core"],
    ["Sunday", "Rest"]
  ],
  Advanced: [
    ["Monday", "Push (chest/shoulders/triceps)"],
    ["Tuesday", "Pull (back/biceps)"],
    ["Wednesday", "Legs + core"],
    ["Thursday", "HIIT cardio"],
    ["Friday", "Push + Pull combo"],
    ["Saturday", "Legs + conditioning"],
    ["Sunday", "Active recovery"]
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  AFC.requireAuth();

  const options = document.querySelectorAll("#workoutOptions .afc-option");
  const detailsBox = document.getElementById("planDetails");
  const scheduleList = document.getElementById("planScheduleList");
  let selected = AFC.get(AFC_KEYS.WORKOUT);

  function renderSchedule(plan) {
    scheduleList.innerHTML = "";
    AFC_WORKOUT_SCHEDULES[plan].forEach(([day, task]) => {
      const row = document.createElement("div");
      row.className = "d-flex justify-content-between border-bottom py-2";
      row.innerHTML = `<span class="fw-semibold small">${day}</span><span class="afc-muted small">${task}</span>`;
      scheduleList.appendChild(row);
    });
    detailsBox.style.display = "block";
  }

  function refresh() {
    options.forEach(opt => opt.classList.toggle("selected", opt.dataset.plan === selected));
    if (selected) renderSchedule(selected);
  }

  options.forEach(opt => {
    opt.addEventListener("click", () => {
      selected = opt.dataset.plan;
      AFC.set(AFC_KEYS.WORKOUT, selected);
      refresh();
    });
  });

  refresh();
});
