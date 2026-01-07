let waterIntake = 0;
const dailyGoal = 2000;

function updateUI() {
    document.getElementById('current-water').innerText = waterIntake;

    const progressPercent = Math.min((waterIntake / dailyGoal) * 100, 100);
    document.getElementById('progress-bar').style.width = progressPercent + '%';

    const statusMsg = document.getElementById('health-status');
    if (waterIntake >= dailyGoal) {
        statusMsg.innerText = "Goal Met! Great Job! 🌟";
        statusMsg.style.color = "#2ecc71";
    } else {
        statusMsg.innerText = "Keep Drinking Water! 💧";
        statusMsg.style.color = "#3498db";
    }
}

function addWater(amount) {
  fetch("http://localhost:3000/add-water", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ intake_ml: amount })
  })
  .then(res => res.text())
  .then(msg => {
    alert(msg);
    location.reload();
  });
}


document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm("Start a new day?")) {
        waterIntake = 0;
        document.getElementById('log-list').innerHTML = '';
        updateUI();
    }
});

updateUI();
