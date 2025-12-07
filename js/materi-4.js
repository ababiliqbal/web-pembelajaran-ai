/**
 * LOGIKA MATERI 4 (CONNECTED LABS & KAMUS)
 */

// STATE MANAGEMENT
let lab1Done = false;
let lab2Done = false;

// ----------------------------------------
// 0. KAMUS ISTILAH
// ----------------------------------------
function showDefinition(term) {
    const box = document.getElementById('termDescBox');
    let text = "";

    switch(term) {
        case 'fitur':
            text = "<strong>Fitur (X):</strong> Adalah <em>bahan-bahan</em> atau informasi yang kita punya untuk menebak sesuatu. <br>Contoh: Luas tanah, Jumlah kamar.";
            break;
        case 'target':
            text = "<strong>Target (y):</strong> Adalah <em>jawaban</em> yang ingin kita tebak. <br>Contoh: Harga Rumah.";
            break;
        case 'shape':
            text = "<strong>Shape (Bentuk):</strong> Cara komputer menghitung jumlah data. <br>Contoh: <code>(80, 3)</code> artinya ada <strong>80 baris</strong> data dan <strong>3 kolom</strong> informasi.";
            break;
        case 'matrix':
            text = "<strong>Matriks vs Vektor:</strong> <br><strong>X</strong> disebut Matriks (Tabel Besar) karena punya banyak kolom.<br><strong>y</strong> disebut Vektor (Garis Lurus) karena cuma punya 1 kolom jawaban.";
            break;
    }

    box.style.display = 'block';
    box.innerHTML = text;
}

// ----------------------------------------
// LAB 1: SELEKSI FITUR (X) & TARGET (y)
// ----------------------------------------
function selectCol(element, type) {
    const parent = element.parentElement;
    parent.classList.remove('selected-x', 'selected-y');
    
    if (type === 'x') parent.classList.add('selected-x');
    if (type === 'y') parent.classList.add('selected-y');

    checkLab1Completion();
}

function checkLab1Completion() {
    const cols = document.querySelectorAll('.col-group');
    let xCount = 0;
    let yCount = 0;

    cols.forEach(c => {
        if (c.classList.contains('selected-x')) xCount++;
        if (c.classList.contains('selected-y')) yCount++;
    });

    const btn = document.getElementById('btnFinishLab1');
    if (xCount > 0 && yCount === 1) {
        btn.disabled = false;
        btn.innerText = "Lanjut ke Pemotongan Data ⬇️";
        btn.style.background = "#4CAF50";
    }
}

function finishLab1() {
    lab1Done = true;
    const lab1 = document.getElementById('lab1');
    
    // Ganti class ke completed (agar tidak pudar)
    lab1.classList.remove('active');
    lab1.classList.add('completed');
    
    document.getElementById('btnFinishLab1').style.display = "none"; 
    
    // Buka Lab 2
    const lab2 = document.getElementById('lab2');
    lab2.classList.add('active');
    lab2.scrollIntoView({behavior: "smooth", block: "center"});
}

// ----------------------------------------
// LAB 2: ANIMASI SPLIT (HALUS)
// ----------------------------------------
function runSplitAnimation() {
    const container = document.getElementById('visualSplit');
    const btnAction = document.getElementById('btnRunAnim');
    const btnNext = document.getElementById('btnFinishLab2');
    
    container.classList.add('split-active');

    btnAction.disabled = true;
    btnAction.innerHTML = "✅ Sedang Memotong...";
    btnAction.style.background = "#ccc";

    setTimeout(() => {
        btnAction.style.display = 'none'; 
        btnNext.style.display = "block";
        btnNext.disabled = false;
        btnNext.innerText = "Lanjut ke Verifikasi Kode ⬇️";
        btnNext.style.background = "#4CAF50";
        
        btnNext.animate([
            { transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }
        ], { duration: 300 });
    }, 1000);
}

function finishLab2() {
    lab2Done = true;
    const lab2 = document.getElementById('lab2');
    
    lab2.classList.remove('active');
    lab2.classList.add('completed');

    document.getElementById('btnFinishLab2').style.display = "none";

    const lab3 = document.getElementById('lab3');
    lab3.classList.add('active');
    lab3.scrollIntoView({behavior: "smooth", block: "center"});
}

// ----------------------------------------
// LAB 3: PYTHON RUN
// ----------------------------------------
function runPythonCode(outputId) {
    const outputDiv = document.getElementById(outputId);
    
    outputDiv.style.display = 'block';
    outputDiv.innerHTML = "<div class='loading-spinner'>🔄 Memproses Scikit-Learn...</div>";
    
    setTimeout(() => {
        outputDiv.innerHTML = `
            <div style="font-family: monospace; color: #333; font-size: 1.1em;">
                <span style="color: #888"># Output Terminal:</span><br>
                X_train shape: <strong>(80, 3)</strong> <span style="color:green">✔ 80 Data Latih</span><br>
                X_test shape : <strong>(20, 3)</strong> <span style="color:orange">✔ 20 Data Uji</span><br>
                y_train shape: <strong>(80,)</strong><br>
                y_test shape : <strong>(20,)</strong>
            </div>

            <div class="output-explanation">
                <strong>📖 Cara Membaca Angka:</strong>
                <ul style="margin: 5px 0 0 20px; padding: 0;">
                    <li><span class="highlight-num">(80, 3)</span> artinya: Ada <strong>80 Baris</strong> data rumah, dan <strong>3 Kolom</strong> fitur (Luas, Kamar, Lantai).</li>
                    <li><span class="highlight-num">(20,)</span> artinya: Ada <strong>20 Baris</strong> kunci jawaban saja.</li>
                </ul>
                <div style="margin-top:10px; color:#1565C0; font-weight:bold;">
                    ✨ Kesimpulan: Data berhasil dibagi dengan rasio 80:20!
                </div>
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