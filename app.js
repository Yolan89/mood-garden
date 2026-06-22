const happyBtn = document.getElementById("happyBtn");
const tiredBtn = document.getElementById("tiredBtn");
const mystiqueBtn = document.getElementById("mystiqueBtn");
const deletePlant = document.getElementById("deletePlant");
const counter = document.getElementById("counter");
const message = document.getElementById("message");
const stats = document.getElementById("stats");
const garden = document.getElementById("garden");

happyBtn.addEventListener("click", () => {

  const today = new Date().toLocaleDateString("es-MX", {
    weekday: "long"
  });

  const capitalizedDay =
    today.charAt(0).toUpperCase() + today.slice(1);
  console.log(capitalizedDay);

  const plantMood = {
    emoji: "🌸",
    mood: "happy",
    className: "happy-plant",
    day: capitalizedDay,
    message: "Tu jardín florece 🌸"
  }

 plants.push(plantMood);

  saveGarden()
  playSound()
  renderGarden()

  message.textContent = plantMood.message;
});

tiredBtn.addEventListener("click", () => {

  const today = new Date().toLocaleDateString("es-MX", {
    weekday: "long"
  });

  const capitalizedDay =
    today.charAt(0).toUpperCase() + today.slice(1);
  console.log(capitalizedDay);


const plantMood = {
  emoji: "🪸",
  mood: "tired",
  className: "tired-plant",
  day: capitalizedDay,
  message: "Hoy fue un día difícil, descansa 🪸"
};

plants.push(plantMood);

saveGarden();
playSound();
renderGarden();

message.textContent = plantMood.message
});

mystiqueBtn.addEventListener("click", () => {
  const today = new Date().toLocaleDateString("es-MX", {
    weekday: "long"
  });

  const capitalizedDay =
    today.charAt(0).toUpperCase() + today.slice(1);
  console.log(capitalizedDay);

  const plantMood ={
    emoji: "🪬",
    mood: "mystique",
    className: "mystique-plant",
    day: capitalizedDay,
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

const plants = JSON.parse(localStorage.getItem("moodGarden")) || [];


function renderGarden() {
  garden.innerHTML = ""

  for (let plant of plants) {
    garden.innerHTML += `
            <div class="plant-card">
                <span class="plant ${plant.className}">
                    ${plant.emoji}
                </span>

                <p>${plant.day}</p>
                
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

stats.innerHTML = `
  <p>🌸 Happy: ${moodStats.happy || 0}</p>
  <p>🪸 Tired: ${moodStats.tired || 0}</p>
  <p>🪬 Mystique: ${moodStats.mystique || 0}</p>
`;

}

function saveGarden() {
  localStorage.setItem("moodGarden", JSON.stringify(plants));
}

new Audio("SONIDO").play()

function playSound() {
  const sound = new Audio("pop.mp3")
  sound.play()
}



console.log(plants);
console.log(renderGarden());





