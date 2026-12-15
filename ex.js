const tips = [
  "スタートでは最初の数歩を意識しよう！",
  "前半はリラックスして走ろう！",
  "後半は腕振りを意識して走ろう！"
];

let tipIndex = 0;

// ワンポイントを表示する関数
function showTip() {
  document.getElementById("message").textContent = tips[tipIndex];

  tipIndex++;

  if (tipIndex >= tips.length) {
    tipIndex = 0;
  }
}

// 400mの説明を表示する関数
function showMessage() {
  document.getElementById("message").textContent =
    "400mはスピードと持久力が大切な競技です！";
}

// リセットする関数
function resetMessage() {
  document.getElementById("message").textContent =
    "ボタンを押すと、400mのワンポイントが表示されます。";

  tipIndex = 0;
}

// ボタンから関数を呼び出す
document.getElementById("tip-button").addEventListener("click", showTip);

document.getElementById("message-button").addEventListener("click", showMessage);

document.getElementById("reset-button").addEventListener("click", resetMessage);

