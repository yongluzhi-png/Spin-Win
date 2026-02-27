const rewards = [
  "💰 $10",
  "🍔 Free Burger",
  "🎁 Mystery Box",
  "🧁 Cupcake",
  "🧢 Branded Cap",
  "🎟️ Bonus Turn",
  "☕ Coffee",
  "😅 Better luck next time"
];

const colors = [
  "#f43f5e",
  "#22c55e",
  "#a855f7",
  "#0ea5e9",
  "#f59e0b",
  "#14b8a6",
  "#ef4444",
  "#6366f1"
];

const wheel = document.getElementById("wheel");
const spinButton = document.getElementById("spinButton");
const result = document.getElementById("result");
const rewardList = document.getElementById("rewardList");

const segmentCount = rewards.length;
const sliceDeg = 360 / segmentCount;
let currentRotation = 0;
let isSpinning = false;

function buildWheel() {
  const gradientParts = rewards.map((_, i) => {
    const start = i * sliceDeg;
    const end = start + sliceDeg;
    return `${colors[i % colors.length]} ${start}deg ${end}deg`;
  });

  wheel.style.background = `conic-gradient(${gradientParts.join(", ")})`;

  rewardList.innerHTML = rewards
    .map(
      (label, i) =>
        `<li><span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${colors[i]};margin-right:8px;"></span>${label}</li>`
    )
    .join("");
}

function spin() {
  if (isSpinning) return;
  isSpinning = true;
  spinButton.disabled = true;
  result.textContent = "Spinning...";

  const winnerIndex = Math.floor(Math.random() * segmentCount);

  const randomOffsetInsideSlice = Math.random() * (sliceDeg - 2) + 1;
  const pointerTarget = winnerIndex * sliceDeg + randomOffsetInsideSlice;
  const finalRotation = 360 - pointerTarget;

  const extraSpins = 5 + Math.floor(Math.random() * 3);
  currentRotation += extraSpins * 360 + finalRotation;

  wheel.style.transform = `rotate(${currentRotation}deg)`;

  setTimeout(() => {
    result.textContent = `You won: ${rewards[winnerIndex]}!`;
    isSpinning = false;
    spinButton.disabled = false;
  }, 4800);
}

buildWheel();
spinButton.addEventListener("click", spin);
