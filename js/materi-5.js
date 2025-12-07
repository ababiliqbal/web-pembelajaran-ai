/**
 * LOGIKA MATERI 5 (REGRESI LINEAR)
 */

// DATASET DUMMY
const points = [
    {x: 50, y: 220}, {x: 100, y: 190}, {x: 150, y: 160}, 
    {x: 200, y: 130}, {x: 250, y: 140}, {x: 300, y: 90}, 
    {x: 350, y: 60}
];

let lab1Canvas, lab1Ctx;
let lab2Canvas, lab2Ctx;
let intercept = 250;

// 1. KAMUS KONSEP LOGIC
function showConcept(key, element) {
    const box = document.getElementById('conceptDesc');
    
    document.querySelectorAll('.dict-card').forEach(card => card.classList.remove('active-card'));
    element.classList.add('active-card');

    let text = "";
    if(key === 'slope') {
        text = "<strong>Slope (m):</strong> Tingkat kemiringan. Bayangkan jalan tanjakan (positif) atau turunan (negatif). Jika m=0, garisnya datar.";
    } else if (key === 'intercept') {
        text = "<strong>Intercept (c):</strong> Titik awal garis. Bayangkan tarif buka pintu taksi, walaupun jarak 0 km, sudah ada harganya.";
    } else if (key === 'residual') {
        text = "<strong>Residual (Error):</strong> Jarak antara titik data asli dengan garis prediksi. Semakin pendek garis merah (residual), semakin bagus modelnya.";
    } else if (key === 'bestfit') {
        text = "<strong>Best Fit Line:</strong> Garis 'Ajaib' yang posisinya paling adil, meminimalkan total error dari semua titik.";
    }
    
    box.innerHTML = `<span class="fade-text">${text}</span>`;
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    initLab1();
    initLab2();
});

// 2. LAB 1: MANUAL GAME
function initLab1() {
    lab1Canvas = document.getElementById('canvasLab1');
    if(!lab1Canvas) return;
    lab1Ctx = lab1Canvas.getContext('2d');
    
    lab1Canvas.width = lab1Canvas.parentElement.clientWidth;
    lab1Canvas.height = lab1Canvas.parentElement.clientHeight;

    drawLab1(0); 
}

function updateLab1() {
    const slider = document.getElementById('sliderSlope');
    const val = parseFloat(slider.value);
    drawLab1(-val); // Negatif karena koordinat canvas Y terbalik
}

function drawLab1(slope) {
    lab1Ctx.clearRect(0, 0, lab1Canvas.width, lab1Canvas.height);

    // Titik
    lab1Ctx.fillStyle = 'black';
    points.forEach(p => {
        lab1Ctx.beginPath(); lab1Ctx.arc(p.x, p.y, 5, 0, Math.PI*2); lab1Ctx.fill();
    });

    // Garis
    const startY = intercept + (0 * slope);
    const endY = intercept + (lab1Canvas.width * slope);

    lab1Ctx.strokeStyle = '#2196F3';
    lab1Ctx.lineWidth = 4;
    lab1Ctx.beginPath();
    lab1Ctx.moveTo(0, startY);
    lab1Ctx.lineTo(lab1Canvas.width, endY);
    lab1Ctx.stroke();

    // Hitung Error
    let totalError = 0;
    points.forEach(p => {
        const predictedY = intercept + (p.x * slope);
        totalError += Math.abs(p.y - predictedY);
    });

    const score = Math.round(totalError);
    document.getElementById('errorVal').innerText = score;
    checkWinCondition(score);
}

function checkWinCondition(score) {
    const feedback = document.getElementById('feedbackLab1');
    const btn = document.getElementById('btnFinishLab1');

    if (score < 180) {
        feedback.innerText = "🎉 Bagus! Error sudah sangat kecil.";
        feedback.className = "feedback-msg success";
        btn.disabled = false;
        btn.innerText = "Lanjut ke Tahap 2 ⬇️";
        btn.style.background = "#4CAF50";
    } else {
        feedback.innerText = "Masih terlalu besar. Coba miringkan lagi!";
        feedback.className = "feedback-msg";
        btn.disabled = true;
        btn.style.background = "#ccc";
    }
}

function finishLab1() {
    const lab1 = document.getElementById('lab1');
    lab1.classList.remove('active');
    lab1.classList.add('completed'); // Tetap terang
    document.getElementById('btnFinishLab1').style.display = "none";
    
    const lab2 = document.getElementById('lab2');
    lab2.classList.add('active');
    lab2.scrollIntoView({behavior: "smooth", block: "center"});
    initLab2();
}

// 3. LAB 2: AUTO FIT & RESIDUALS
function initLab2() {
    lab2Canvas = document.getElementById('canvasLab2');
    if(!lab2Canvas) return;
    lab2Ctx = lab2Canvas.getContext('2d');
    
    lab2Canvas.width = lab2Canvas.parentElement.clientWidth;
    lab2Canvas.height = lab2Canvas.parentElement.clientHeight;
    drawLab2(0); 
}

function drawLab2(slope) {
    lab2Ctx.clearRect(0, 0, lab2Canvas.width, lab2Canvas.height);

    const startY = intercept + (0 * slope);
    const endY = intercept + (lab2Canvas.width * slope);

    // 1. Gambar Residuals (Garis Merah)
    points.forEach(p => {
        const predictedY = intercept + (p.x * slope);
        lab2Ctx.strokeStyle = '#F44336';
        lab2Ctx.lineWidth = 2;
        lab2Ctx.beginPath();
        lab2Ctx.moveTo(p.x, p.y);
        lab2Ctx.lineTo(p.x, predictedY);
        lab2Ctx.stroke();
    });

    // 2. Garis Prediksi
    lab2Ctx.strokeStyle = '#2196F3';
    lab2Ctx.lineWidth = 4;
    lab2Ctx.beginPath();
    lab2Ctx.moveTo(0, startY);
    lab2Ctx.lineTo(lab2Canvas.width, endY);
    lab2Ctx.stroke();

    // 3. Titik
    lab2Ctx.fillStyle = 'black';
    points.forEach(p => {
        lab2Ctx.beginPath(); lab2Ctx.arc(p.x, p.y, 5, 0, Math.PI*2); lab2Ctx.fill();
    });
}

function runAutoFit() {
    const btn = document.getElementById('btnAutoFit');
    const btnNext = document.getElementById('btnFinishLab2');
    
    btn.disabled = true;
    btn.innerText = "🤖 Sedang menghitung...";

    let currentAnimSlope = 0;
    const targetAnimSlope = -0.5; 
    
    const interval = setInterval(() => {
        currentAnimSlope -= 0.01;
        drawLab2(currentAnimSlope);

        if (currentAnimSlope <= targetAnimSlope) {
            clearInterval(interval);
            btn.innerText = "✅ Selesai! Error Minimal.";
            btn.style.background = "#ccc";
            btnNext.style.display = "block";
        }
    }, 20);
}

function finishLab2() {
    const lab2 = document.getElementById('lab2');
    lab2.classList.remove('active');
    lab2.classList.add('completed');
    document.getElementById('btnFinishLab2').style.display = "none";

    const lab3 = document.getElementById('lab3');
    lab3.classList.add('active');
    lab3.scrollIntoView({behavior: "smooth", block: "center"});
}

// 4. LAB 3: PYTHON RUN
function runPythonCode(outputId) {
    const outputDiv = document.getElementById(outputId);
    outputDiv.style.display = 'block';
    outputDiv.innerHTML = "<div class='loading-spinner'>🔄 Training Model...</div>";
    
    setTimeout(() => {
        outputDiv.innerHTML = `
<div style="font-family: monospace; color: #333;">
    <strong>HASIL OUTPUT:</strong><br><br>
    Kemiringan (m): <strong>[0.85]</strong> <br>
    Titik Potong (c): <strong>15000</strong> <br>
    <br>
    [Input: Luas 200m] -> <strong>Prediksi Harga: 580 Juta</strong>
    <br><br>
    <span style="color:green; font-weight:bold;">✨ Model berhasil memprediksi harga!</span>
</div>
        `;
        const lab3 = document.getElementById('lab3');
        lab3.classList.add('completed');
    }, 1500);
}

// MENU DROPDOWN
function toggleJumpMenu() {
    document.getElementById('jumpMenu').classList.toggle('open');
}
window.addEventListener('click', function(e) {
    if (!document.getElementById('jumpMenu').contains(e.target)) {
        document.getElementById('jumpMenu').classList.remove('open');
    }
});