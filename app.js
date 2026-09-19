const happyBtn = document.getElementById("happyBtn");
const tiredBtn = document.getElementById("tiredBtn");
const mystiqueBtn = document.getElementById("mystiqueBtn");
const deletePlant = document.getElementById("deletePlant");
const counter = document.getElementById("counter");
const message = document.getElementById("message");
const stats = document.getElementById("stats");
const garden = document.getElementById("garden");

function getToday() {
  const today = new Date().toLocaleDateString("es-MX", {
    weekday: "long"
  });

  return today.charAt(0).toUpperCase() + today.slice(1);
}

function getDate() {
  const date = new Date().toISOString().slice(0, 10);
  return date;
}

const plants = JSON.parse(localStorage.getItem("moodGarden")) || [];


happyBtn.addEventListener("click", () => {

  const plantMood = {
    emoji: "🌸",
    mood: "happy",
    className: "happy-plant",
    day: getToday(),
    date: getDate(),
    message: "Tu jardín florece 🌸"
  }

  plants.push(plantMood);

  saveGarden()
  playSound()
  renderGarden()

  message.textContent = plantMood.message;
});

tiredBtn.addEventListener("click", () => {

  const plantMood = {
    emoji: "🪸",
    mood: "tired",
    className: "tired-plant",
    day: getToday(),
    date: getDate(),
    message: "Hoy fue un día difícil, descansa 🪸"
  };

  plants.push(plantMood);

  saveGarden();
  playSound();
  renderGarden();

  message.textContent = plantMood.message
});

mystiqueBtn.addEventListener("click", () => {

  const plantMood = {
    emoji: "🪬",
    mood: "mystique",
    className: "mystique-plant",
    day: getToday(),
    date: getDate(),
    message: "Tus energías estan floreciendo 🪬"
  };

  plants.push(plantMood)


  saveGarden()
  playSound()
  renderGarden()

  message.textContent = plantMood.message;

});

deletePlant.addEventListener("click", () => {
  plants.pop()
  saveGarden()
  playSound()
  renderGarden()
  message.textContent = "Te equivocaste de mood, podemos cambiar ✨"


});



function renderGarden() {
  garden.innerHTML = ""

  for (let plant of plants) {
    garden.innerHTML += `
            <div class="plant-card">
                <span class="plant ${plant.className}">
                    ${plant.emoji}
                </span>

                <p>${plant.day}</p>
                <p>${plant.date}</p>
                
                <p>${plant.message}</p>
            </div>
        `;
  }

  counter.textContent = `Tienes ${plants.length} plantitas 🌱`;

  const moodStats = plants.reduce((acc, plant) => {
    if (!acc[plant.mood]) {
      acc[plant.mood] = 0;
    }

    acc[plant.mood] += 1;

    return acc;
  }, {});
  

  const weekStart = "2026-08-31";
  const weekEnd = "2026-09-06";

  const plantsWeek = plants.filter(plantWeek => plantWeek.weekStart && plantWeek.weekEnd)

  console.log(plantsWeek);
  

  stats.innerHTML = `
  <p>🌸 Happy: ${moodStats.happy || 0}</p>
  <p>🪸 Tired: ${moodStats.tired || 0}</p>
  <p>🪬 Mystique: ${moodStats.mystique || 0}</p>
`;

}

function saveGarden() {
  localStorage.setItem("moodGarden", JSON.stringify(plants));
}



function playSound() {
  const sound = new Audio("pop.mp3")
  sound.play()
}



console.log(plants);
renderGarden();





