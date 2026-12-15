
const tips = [
  "スタートでは最初の数歩を意識しよう！",
  "前半はリラックスして走ろう！",
  "後半は腕振りを意識しよう！"
];

let tipIndex = 0;

// 関数1
function showTip() {
  document.getElementById("message").textContent = tips[tipIndex];

  tipIndex++;

  if (tipIndex >= tips.length) {
    tipIndex = 0;
  }
}

// 関数2
function showMessage() {
  document.getElementById("message").textContent =
    "400mはスピードと持久力が大切な競技です！";
}

// 関数3
function resetMessage() {
  document.getElementById("message").textContent =
    "ボタンを押すと、400mのワンポイントが表示されます。";
}

// ボタンから関数を呼び出す
document.getElementById("tip-button").addEventListener("click", showTip);

document.getElementById("message-button").addEventListener("click", showMessage);

document.getElementById("reset-button").addEventListener("click", resetMessage);


