const messages = [
  "Parce que tu me fais rire même quand je n’en ai pas la force 😄",
  "Parce que tu es la meilleure chose qui me soit arrivée dans ma vie ❤️",
  "Parce que tu supportes mes bugs… et mon code 💻😅",
  "Parce que mon cœur te reconnaît ❤️"
];

function showMessage(index) {
  document.getElementById("message").textContent = messages[index];
}
document.addEventListener("click", (e) => {
  const heart = document.createElement("span");
  heart.textContent = "💖";
  heart.style.position = "fixed";
  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";
  heart.style.fontSize = "20px";
  heart.style.pointerEvents = "none";
  heart.style.animation = "floatUp 1.5s ease-out forwards";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1500);
});
