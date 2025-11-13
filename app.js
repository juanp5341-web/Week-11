// Simple interaction: toggle "party mode" and change the title text
const button = document.getElementById("startAdventure");
const headerTitle = document.querySelector(".site-header h1");

button.addEventListener("click", () => {
  document.body.classList.toggle("party");

  if (document.body.classList.contains("party")) {
    headerTitle.textContent = "Neon Adventure Unlocked!";
  } else {
    headerTitle.textContent = "Neon Arcade Night";
  }
});
