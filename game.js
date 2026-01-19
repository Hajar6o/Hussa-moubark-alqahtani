// نربط Canvas من ملف index.html
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// اللاعب
let player = {
  x: 50,
  y: 400,
  w: 30,
  h: 30,
  vy: 0
};

let gravity = 1;
let score = 0;
let time = 60;

// الأصوات
let jumpSound = new Audio("sounds/jump.mp3");
let correctSound = new Audio("sounds/correct.mp3");
let wrongSound = new Audio("sounds/wrong.mp3");

// الإجابات (بدل الفلوس)
let answers = [
  { x: 150, y: 350, text: "4", correct: true },
  { x: 250, y: 350, text: "5", correct: false }
];

// رسم اللاعب
function drawPlayer() {
  ctx.fillStyle = "red";
  ctx.fillRect(player.x, player.y, player.w, player.h);
}

// رسم الإجابات
function drawAnswers() {
  answers.forEach(a => {
    ctx.fillStyle = "#ffd700";
    ctx.fillRect(a.x, a.y, 30, 30);
    ctx.fillStyle = "#000";
    ctx.fillText(a.text, a.x + 10, a.y + 20);
  });
}

// تحديث اللعبة
function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // حركة اللاعب (جاذبية)
  player.vy += gravity;
  player.y += player.vy;

  if (player.y > 400) {
    player.y = 400;
    player.vy = 0;
  }

  // الاصطدام بالإجابات
  answers.forEach((a, i) => {
    if (
      player.x < a.x + 30 &&
      player.x + player.w > a.x &&
      player.y < a.y + 30 &&
      player.y + player.h > a.y
    ) {
      if (a.correct) {
        score += 10;
        correctSound.play();
      } else {
        time -= 5;
        wrongSound.play();
      }
      answers.splice(i, 1);
    }
  });

  drawPlayer();
  drawAnswers();

  ctx.fillStyle = "#000";
  ctx.fillText("النقاط: " + score, 10, 20);
  ctx.fillText("الوقت: " + time, 260, 20);
}

// العداد الزمني
setInterval(() => {
  time--;
  if (time <= 0) {
    alert("انتهى الوقت!");
  }
}, 1000);

// التحكم بالكيبورد
document.addEventListener("keydown", e => {
  if (e.key === "ArrowUp") {
    player.vy = -15;
    jumpSound.play();
  }
  if (e.key === "ArrowRight") player.x += 10;
  if (e.key === "ArrowLeft") player.x -= 10;
});

// تشغيل اللعبة
setInterval(update, 30);
