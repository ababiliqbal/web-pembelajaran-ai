/**
 * LOGIKA MATERI 7 (METRICS)
 */

// 1. KAMUS MATEMATIKA INTERAKTIF
const terms = document.querySelectorAll('.term-card');
const descBox = document.getElementById('mathDesc');

terms.forEach(term => {
    term.addEventListener('mouseenter', () => {
        descBox.innerText = term.getAttribute('data-desc');
        descBox.style.color = "#333";
        descBox.style.fontWeight = "bold";
    });
    term.addEventListener('mouseleave', () => {
        descBox.innerText = "Arahkan mouse ke kotak di atas untuk penjelasan.";
        descBox.style.color = "#555";
        descBox.style.fontWeight = "normal";
    });
});

// 2. LAB 1: MAE VISUALIZER
function updateMAE() {
    const slider = document.getElementById('sliderPred');
    const val = parseInt(slider.value);
    const target = 500;
    
    // Update Teks
    document.getElementById('valPred').innerText = val + " Juta";
    document.getElementById('textPred').innerText = val;
    
    // Hitung Selisih Mutlak
    const diff = val - target;
    const absDiff = Math.abs(diff);
    document.getElementById('textRes').innerText = absDiff;

    // Visualisasi Garis
    const predPoint = document.getElementById('predPoint');
    const errorBar = document.getElementById('errorBar');
    
    // Posisi Robot
    const percent = ((val - 400) / 200) * 100;
    predPoint.style.left = percent + "%";

    // Panjang Bar Merah
    if (val > target) {
        errorBar.style.left = "50%";
        errorBar.style.width = (percent - 50) + "%";
    } else {
        errorBar.style.left = percent + "%";
        errorBar.style.width = (50 - percent) + "%";
    }
}

// 3. FUNGSI MENYELESAIKAN LAB (FIX OPACITY)
function finishLab1() {
    const lab1 = document.getElementById('lab1');
    lab1.classList.add('completed'); // Beri tanda selesai
    
    document.getElementById('btnFinishLab1').style.display = "none";
    
    const lab2 = document.getElementById('lab2');
    lab2.classList.add('active'); // Buka Lab 2
    lab2.scrollIntoView({behavior: "smooth", block: "center"});
}

function finishLab2() {
    const lab2 = document.getElementById('lab2');
    lab2.classList.add('completed');

    document.getElementById('btnFinishLab2').style.display = "none";
    
    const lab3 = document.getElementById('lab3');
    lab3.classList.add('active'); // Buka Lab 3
    lab3.scrollIntoView({behavior: "smooth", block: "center"});
}

// 4. LAB 3: PYTHON RUN
function runPythonCode(outputId) {
    const outputDiv = document.getElementById(outputId);
    
    outputDiv.style.display = 'block';
    outputDiv.innerHTML = "<div class='loading-spinner'>🔄 Menghitung Rumus...</div>";
    
    setTimeout(() => {
        outputDiv.innerHTML = `
<div style="font-family: monospace; color: #333;">
    <strong>HASIL OUTPUT:</strong><br>
    MAE : <strong>13.33</strong> <span style="color:green">(Rata-rata salah 13jt)</span><br>
    MSE : <strong>233.33</strong> <span style="color:red">(Hukuman kuadrat)</span><br>
    RMSE: <strong>15.27</strong> <span style="color:blue">(Akar kuadrat)</span>
</div>
        `;
        
        // Buka Lab 4 (Kesimpulan/Rapor)
        const lab4 = document.getElementById('lab4');
        lab4.classList.add('active');
        lab4.scrollIntoView({behavior: "smooth", block: "center"});

    }, 1500);
}

// 5. FUNGSI PINDAH KE KUIS
function openQuiz() {
    window.location.href = 'kuis.html';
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

// Init Lab 1
updateMAE();