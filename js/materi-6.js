/**
 * LOGIKA MATERI 6 (EVALUASI MODEL)
 */

// STATE MANAGEMENT
let correctGrades = 0;
let answeredCount = 0;

// ----------------------------------------
// LAB 1: GAME KOREKSI (MANUAL GRADING)
// ----------------------------------------
function gradeItem(rowId, isPass) {
    const actionDiv = document.getElementById(`action${rowId}`);
    
    // Kunci Jawaban (Logika Benar/Salah)
    // Soal 1 (Bed 10jt) -> Pass (True)
    // Soal 2 (Beda 700jt) -> Fail (False)
    // Soal 3 (Beda 10jt) -> Pass (True)
    
    let isCorrectChoice = false;
    if (rowId === 1 && isPass) isCorrectChoice = true;
    if (rowId === 2 && !isPass) isCorrectChoice = true;
    if (rowId === 3 && isPass) isCorrectChoice = true;

    // Visual Feedback
    if (isCorrectChoice) {
        actionDiv.innerHTML = "<span style='color:green; font-weight:bold;'>✅ Benar!</span>";
        correctGrades++;
    } else {
        actionDiv.innerHTML = "<span style='color:red; font-weight:bold;'>❌ Salah Koreksi</span>";
    }

    answeredCount++;
    
    // Update Score Board
    document.getElementById('scoreBoard').style.display = 'block';
    document.getElementById('userScore').innerText = correctGrades;

    // Cek Selesai
    if (answeredCount === 3) {
        const btn = document.getElementById('btnFinishLab1');
        btn.disabled = false;
        btn.innerText = "Lanjut ke Tahap 2 ⬇️";
        btn.style.background = "#4CAF50";
    }
}

function finishLab1() {
    document.getElementById('lab1').style.opacity = "0.6";
    document.getElementById('btnFinishLab1').style.display = "none";
    
    const lab2 = document.getElementById('lab2');
    lab2.classList.add('active');
    lab2.scrollIntoView({behavior: "smooth", block: "center"});
    
    // Init Canvas Lab 2
    initFitCanvas();
}

// ----------------------------------------
// LAB 2: FIT VISUALIZER (CANVAS)
// ----------------------------------------
let fitCanvas, fitCtx;
const dataPoints = [
    {x: 20, y: 150}, {x: 80, y: 130}, {x: 140, y: 80}, 
    {x: 200, y: 100}, {x: 260, y: 50}
];

function initFitCanvas() {
    fitCanvas = document.getElementById('canvasFit');
    if(!fitCanvas) return;
    fitCtx = fitCanvas.getContext('2d');
    
    fitCanvas.width = fitCanvas.parentElement.clientWidth;
    fitCanvas.height = 200;

    drawFitChart('good'); // Default view
}

function setFitType(type) {
    drawFitChart(type);
    
    // Update Button Active State
    const btns = document.querySelectorAll('.btn-fit');
    btns.forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');

    // Update Description
    const desc = document.getElementById('fitDesc');
    if (type === 'under') {
        desc.innerHTML = "<strong>Underfitting (Terlalu Santai):</strong> Model malas belajar. Garisnya lurus kaku, tidak peduli dengan pola data. Errornya besar di mana-mana.";
    } else if (type === 'good') {
        desc.innerHTML = "<strong>Good Fit (Pas):</strong> Garis mengikuti alur utama data (trend), tapi tidak memaksakan diri kena semua titik. Ini yang kita cari!";
    } else if (type === 'over') {
        desc.innerHTML = "<strong>Overfitting (Terlalu Menghafal):</strong> Model berusaha menghubungkan SEMUA titik secara zig-zag. Ini bagus di latihan, tapi hancur saat ketemu data baru.";
    }
}

function drawFitChart(type) {
    if (!fitCtx) return;
    fitCtx.clearRect(0, 0, fitCanvas.width, fitCanvas.height);

    // 1. Gambar Titik Data
    fitCtx.fillStyle = '#333';
    dataPoints.forEach(p => {
        fitCtx.beginPath();
        fitCtx.arc(p.x, p.y, 5, 0, Math.PI*2);
        fitCtx.fill();
    });

    // 2. Gambar Garis (Sesuai Tipe)
    fitCtx.lineWidth = 3;
    fitCtx.beginPath();

    if (type === 'under') {
        // Garis Lurus Datar (Malas)
        fitCtx.strokeStyle = '#FF5722'; // Merah
        fitCtx.moveTo(0, 120);
        fitCtx.lineTo(300, 120);
    } 
    else if (type === 'good') {
        // Kurva Halus (Polynomial degree 2 approx)
        fitCtx.strokeStyle = '#4CAF50'; // Hijau
        fitCtx.moveTo(0, 160);
        fitCtx.quadraticCurveTo(150, 160, 300, 40);
    } 
    else if (type === 'over') {
        // Zig Zag (Menghubungkan semua titik)
        fitCtx.strokeStyle = '#9C27B0'; // Ungu
        fitCtx.moveTo(dataPoints[0].x, dataPoints[0].y);
        for(let i=1; i<dataPoints.length; i++) {
            fitCtx.lineTo(dataPoints[i].x, dataPoints[i].y);
        }
    }
    
    fitCtx.stroke();
}

function finishLab2() {
    document.getElementById('lab2').style.opacity = "0.6";
    document.getElementById('btnFinishLab2').style.display = "none";

    const lab3 = document.getElementById('lab3');
    lab3.classList.add('active');
    lab3.scrollIntoView({behavior: "smooth", block: "center"});
}

// ----------------------------------------
// LAB 3: PYTHON SIMULATION
// ----------------------------------------
function runPythonCode(outputId) {
    const outputDiv = document.getElementById(outputId);
    
    outputDiv.style.display = 'block';
    outputDiv.innerHTML = "<div class='loading-spinner'>🔄 Menguji Model...</div>";
    
    setTimeout(() => {
        outputDiv.innerHTML = `
<div style="font-family: monospace; color: #333;">
    <strong>--- Hasil Ujian ---</strong><br>
    Asli: 500 Juta | Tebakan: 512 <span style="color:green">✔ Bagus</span><br>
    Asli: 900 Juta | Tebakan: 880 <span style="color:green">✔ Bagus</span><br>
    Asli: 750 Juta | Tebakan: 745 <span style="color:green">✔ Bagus</span><br>
    <br>
    <span style="color:blue; font-weight:bold;">Kesimpulan: Model Lulus Ujian! 🎓</span>
</div>
        `;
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