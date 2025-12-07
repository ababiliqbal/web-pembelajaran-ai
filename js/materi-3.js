/**
 * LOGIKA MATERI 3 (SPLIT DATA - FINAL VERSION)
 */

// STATE
let lab1Done = false;
let lab2Done = false;

// ----------------------------------------
// LAB 1: VISUAL SPLIT (ANIMASI BATANG)
// ----------------------------------------
function triggerSplit() {
    const container = document.getElementById('barContainer');
    const labelTrain = document.getElementById('labelTrain');
    const labelTest = document.getElementById('labelTest');
    const explanation = document.getElementById('explanationCards');
    const btn = document.getElementById('btnSplit');
    const nextBtn = document.getElementById('btnFinishLab1');

    // Picu animasi CSS
    container.classList.add('split-active');

    // Ubah Teks setelah delay transisi
    setTimeout(() => {
        labelTrain.innerText = "Latih (80%)";
        labelTest.innerText = "Uji (20%)";
        
        explanation.style.opacity = "1";
        explanation.style.transform = "translateY(0)";
    }, 300);

    // Disable Tombol Aksi
    btn.disabled = true;
    btn.innerHTML = "✅ Selesai Dipisah";
    btn.style.background = "#ccc";

    // Tampilkan Tombol Lanjut
    nextBtn.style.display = "block";
}

function finishLab1() {
    lab1Done = true;
    const lab1 = document.getElementById('lab1');
    lab1.classList.add('completed');
    document.getElementById('btnFinishLab1').style.display = "none";

    const lab2 = document.getElementById('lab2');
    lab2.classList.add('active');
    lab2.scrollIntoView({behavior: "smooth", block: "center"});
    
    // Inisialisasi Grid Lab 2
    initShuffleGrid();
}

// ----------------------------------------
// LAB 2: SHUFFLE GRID (LOGIKA DETERMINISTIK 8:2)
// ----------------------------------------
function initShuffleGrid() {
    const grid = document.getElementById('gridContainer');
    grid.innerHTML = '';
    // Buat 50 titik abu-abu awal
    for(let i=0; i<50; i++) {
        const dot = document.createElement('div');
        dot.className = 'dot';
        grid.appendChild(dot);
    }
}

function runShuffleAnimation() {
    const dots = document.querySelectorAll('.dot');
    const btn = document.getElementById('btnShuffle');
    const nextBtn = document.getElementById('btnFinishLab2');

    btn.disabled = true;
    btn.innerText = "🔄 Mengacak...";

    // Animasi Berkedip
    let steps = 0;
    const interval = setInterval(() => {
        dots.forEach(d => {
            // Efek berkedip
            d.style.backgroundColor = Math.random() > 0.5 ? '#eee' : '#ccc';
            d.style.transform = `scale(${0.9 + Math.random() * 0.2})`;
        });
        steps++;

        if(steps > 15) {
            clearInterval(interval);
            finalizeShuffle(dots); // Panggil fungsi final yang PASTI 80:20
            btn.innerText = "✅ Data Teracak & Terbagi (Pasti 80:20)";
            nextBtn.style.display = "block";
        }
    }, 100);
}

// Fungsi ini menjamin rasio selalu 40 Hijau dan 10 Merah
function finalizeShuffle(dots) {
    const totalDots = dots.length; // 50
    const trainCount = 40; // 80%
    const testCount = 10;  // 20%

    // 1. Buat array label yang pas jumlahnya
    let types = [];
    for (let i = 0; i < trainCount; i++) types.push('train');
    for (let i = 0; i < testCount; i++) types.push('test');

    // 2. Acak array label (Fisher-Yates Shuffle)
    for (let i = types.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [types[i], types[j]] = [types[j], types[i]];
    }

    // 3. Terapkan ke elemen HTML
    dots.forEach((dot, index) => {
        // Reset style
        dot.style.backgroundColor = '';
        dot.style.transform = '';
        // Tambah class baru
        dot.className = 'dot ' + types[index];
    });
}

function finishLab2() {
    lab2Done = true;
    const lab2 = document.getElementById('lab2');
    lab2.classList.add('completed');
    document.getElementById('btnFinishLab2').style.display = "none";

    const lab3 = document.getElementById('lab3');
    lab3.classList.add('active');
    lab3.scrollIntoView({behavior: "smooth", block: "center"});
}

// ----------------------------------------
// LAB 3: PYTHON RUN
// ----------------------------------------
function runPythonSplit(outputId) {
    const outputDiv = document.getElementById(outputId);
    
    outputDiv.style.display = 'block';
    outputDiv.innerHTML = "<div class='loading-spinner'>🔄 Memproses Data...</div>";
    
    setTimeout(() => {
        outputDiv.innerHTML = `
<div style="font-family: monospace; color: #333;">
    <strong>HASIL OUTPUT:</strong><br><br>
    Jumlah Data Latih : <strong>80</strong> <span style="color:green">✔ 80%</span><br>
    Jumlah Data Uji   : <strong>20</strong> <span style="color:orange">✔ 20%</span>
</div>
<div style="margin-top:10px; font-size:0.9em; background:#E8F5E9; padding:10px; border-radius:5px;">
    <strong>🎉 Berhasil!</strong> Python membagi data secara otomatis dan acak.
</div>
        `;
        const lab3 = document.getElementById('lab3');
        lab3.classList.add('completed');
    }, 1200);
}

// ----------------------------------------
// KAMUS KONSEP (INTERAKSI BARU)
// ----------------------------------------
function showConcept(key, element) {
    const box = document.getElementById('conceptDesc');
    
    // Reset kartu lain
    document.querySelectorAll('.dict-card').forEach(card => {
        card.classList.remove('active-card');
    });
    
    // Aktifkan kartu ini
    element.classList.add('active-card');

    // Data Penjelasan
    const concepts = {
        'overfit': "<strong>Overfitting:</strong> Kondisi saat AI <em>terlalu menghafal</em> soal latihan sampai ke detail terkecil. Nilai latihannya bagus (100), tapi saat ujian asli nilainya jeblok karena tidak paham konsep.",
        'underfit': "<strong>Underfitting:</strong> Kebalikan dari Overfitting. AI <em>malas belajar</em> atau datanya terlalu sedikit, sehingga pola dasarnya saja tidak paham. Nilai latihan jelek, ujian juga jelek.",
        'random': "<strong>random_state:</strong> Angka kunci (misal: 42) agar hasil acakan selalu sama setiap kali kode dijalankan. Penting agar eksperimen kita bisa diulang dengan hasil yang konsisten.",
        'ratio': "<strong>Test Size (Rasio):</strong> Seberapa banyak soal ujian yang disisihkan. Standarnya <code>0.2</code> (20%). Jika terlalu besar, AI kurang bahan belajar. Jika terlalu kecil, ujiannya kurang valid.",
        'leak': "<strong>Data Leakage:</strong> 'Bocoran Soal'. Terjadi ketika data ujian (Test) tidak sengaja ikut terbaca saat latihan. Ini curang! Hasilnya akan terlihat bagus padahal aslinya menipu.",
        'shuffle': "<strong>Shuffle (Kocok):</strong> Proses mengacak urutan data sebelum dipotong. Wajib dilakukan agar data Latih dan Uji mendapatkan variasi yang seimbang, tidak menumpuk di satu jenis saja."
    };

    // Tampilkan dengan animasi fade
    box.innerHTML = `<span class="fade-text">${concepts[key]}</span>`;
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