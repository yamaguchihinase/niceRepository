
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

// 400mのワンポイント
const tips = [
  "スタートでは最初の数歩を意識しよう！",
  "前半はリラックスしてスピードに乗ろう！",
  "後半は腕振りを意識して走り切ろう！"
];

let tipIndex = 0;

// 関数① ワンポイントを表示
function showTip() {
  document.getElementById("message").textContent = tips[tipIndex];

  tipIndex = (tipIndex + 1) % tips.length;
}

// 関数② メッセージを変更
function showMessage() {
  document.getElementById("message").textContent =
    "400mはスピードと持久力が大切な競技です！";
}

// 関数③ メッセージをリセット
function resetMessage() {
  document.getElementById("message").textContent =
    "ボタンを押すと、400mのワンポイントが表示されます。";
}

// ボタンから関数を呼び出す
document.getElementById("tip-button").addEventListener("click", showTip);

document.getElementById("message-button").addEventListener("click", showMessage);

document.getElementById("reset-button").addEventListener("click", resetMessage);

