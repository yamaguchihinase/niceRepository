
// 400mのワンポイントを順番に表示する
const tips = [
  "スタートでは、最初の数歩で少しずつ体を起こしていこう。",
  "前半は力みすぎず、リラックスしたフォームを意識しよう。",
  "後半は腕振りと姿勢を意識して、最後まで走り切ろう。"
];

let tipIndex = 0;

function showTip() {
  document.getElementById("message").textContent = tips[tipIndex];
  tipIndex = (tipIndex + 1) % tips.length;
}

document.getElementById("tip-button").addEventListener("click", showTip);

