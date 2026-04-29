const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// ضبط حجم الشاشة
canvas.width = window.innerWidth < 400 ? window.innerWidth - 40 : 400;
canvas.height = 500;

let score = 0;
let gameActive = true;

// اللاعب (المربع الأزرق)
let player = {
    x: canvas.width / 2 - 15,
    y: canvas.height - 60,
    size: 30,
    color: "#007bff"
};

// الأعداء (الأسهم الحمراء)
let enemies = [];
let enemySpeed = 3;

function createEnemy() {
    let size = 25; 
    enemies.push({
        x: Math.random() * (canvas.width - size),
        y: -size,
        size: size,
        speed: Math.random() * 2 + enemySpeed
    });
}

function draw() {
    if (!gameActive) return;

    // مسح الشاشة باللون الخلفية
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // رسم اللاعب
    ctx.shadowBlur = 10;
    ctx.shadowColor = player.color;
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.size, player.size);
    ctx.shadowBlur = 0; // إلغاء الظل لباقي الرسم

    // تحريك ورسم الأسهم
    enemies.forEach((enemy, index) => {
        enemy.y += enemy.speed;

        // رسم شكل السهم
        ctx.fillStyle = "#ff4d4d";
        ctx.beginPath();
        ctx.moveTo(enemy.x + enemy.size / 2, enemy.y + enemy.size); // رأس السهم
        ctx.lineTo(enemy.x, enemy.y + enemy.size / 2);
        ctx.lineTo(enemy.x + enemy.size, enemy.y + enemy.size / 2);
        ctx.fill();
        ctx.fillRect(enemy.x + enemy.size * 0.35, enemy.y, enemy.size * 0.3, enemy.size / 2);

        // كشف التصادم
        if (player.x < enemy.x + enemy.size &&
            player.x + player.size > enemy.x &&
            player.y < enemy.y + enemy.size &&
            player.y + player.size > enemy.y) {
            gameOver();
        }

        // مسح العدو لو خرج من الشاشة وزيادة النقط
        if (enemy.y > canvas.height) {
            enemies.splice(index, 1);
            score++;
            if (score % 10 === 0) enemySpeed += 0.5; // تزويد الصعوبة
        }
    });

    // رسم النتيجة
    ctx.fillStyle = "white";
    ctx.font = "bold 22px Arial";
    ctx.fillText("النقاط: " + score, 20, 40);

    requestAnimationFrame(draw);
}

// التحكم باللمس (حركة حرة في كل الاتجاهات)
window.addEventListener('touchmove', (e) => {
    e.preventDefault();
    let touch = e.touches[0];
    let rect = canvas.getBoundingClientRect();
    
    // المربع يمشي ورا صباعك بالضبط
    player.x = touch.clientX - rect.left - player.size / 2;
    player.y = touch.clientY - rect.top - player.size / 2;

    // منع المربع يخرج بره حدود اللوحة
    if (player.x < 0) player.x = 0;
    if (player.y < 0) player.y = 0;
    if (player.x + player.size > canvas.width) player.x = canvas.width - player.size;
    if (player.y + player.size > canvas.height) player.y = canvas.height - player.size;
}, { passive: false });

function gameOver() {
    gameActive = false;
    alert("خسرت يا عجل " + score);
    location.reload(); // إعادة تشغيل اللعبة
}

// إنشاء سهم كل ثانية
setInterval(() => {
    if (gameActive) createEnemy();
}, 1000);

draw();



