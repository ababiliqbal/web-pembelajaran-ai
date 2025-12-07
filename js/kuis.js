/**
 * LOGIKA KUIS FINAL & PEMBAHASAN
 */

// DATA LENGKAP SOAL & PEMBAHASAN
// format: id soal, jawaban benar, teks soal, penjelasan
const quizData = [
    {
        id: "q1",
        correct: "pandas",
        question: "1. Apa fungsi utama library Pandas?",
        explanation: "<strong>Pandas</strong> ibarat Excel di Python. Ia digunakan untuk memanipulasi data tabel (DataFrame). Matplotlib untuk grafik, Numpy untuk matematika murni."
    },
    {
        id: "q2",
        correct: "visual",
        question: "2. Library apa yang digunakan untuk membuat Grafik?",
        explanation: "<strong>Matplotlib & Seaborn</strong> adalah library visualisasi data. Scikit-Learn untuk mesin AI, Pandas untuk pengolahan data tabel."
    },
    {
        id: "q3",
        correct: "overfit",
        question: "3. Kenapa data harus dibagi menjadi Train dan Test?",
        explanation: "Agar AI tidak <strong>Overfitting</strong> (Hanya menghafal soal latihan tapi bodoh saat ujian). Kita perlu mengujinya dengan data asing (Test)."
    },
    {
        id: "q4",
        correct: "input",
        question: "4. Apa itu Variabel X dalam AI?",
        explanation: "<strong>X (Fitur)</strong> adalah data input/soal (misal: Luas Tanah). Sedangkan y (Target) adalah kunci jawaban/output (misal: Harga Rumah)."
    },
    {
        id: "q5",
        correct: "garis",
        question: "5. Apa tujuan dari Regresi Linear?",
        explanation: "Mencari <strong>satu garis lurus terbaik (Best Fit Line)</strong> yang mewakili sebaran data untuk memprediksi nilai masa depan."
    },
    {
        id: "q6",
        correct: "uji",
        question: "6. Saat evaluasi, data apa yang digunakan untuk menguji AI?",
        explanation: "Evaluasi wajib menggunakan <strong>Data Uji (Test)</strong>. Dilarang menggunakan Data Latih (Train) karena itu curang (sudah pernah dilihat AI)."
    },
    {
        id: "q7",
        correct: "mse",
        question: "7. Metric mana yang memberi 'Hukuman Berat' pada kesalahan besar?",
        explanation: "<strong>MSE (Mean Squared Error)</strong> mengkuadratkan selisih error. Contoh: Salah 10 jadi 100. MAE hanya menghitung rata-rata selisih biasa."
    }
];

let userAnswers = {}; // Menyimpan jawaban user

function submitQuiz() {
    let score = 0;
    let total = quizData.length;
    let answeredCount = 0;

    // 1. Loop Cek Jawaban
    for (let item of quizData) {
        const selected = document.querySelector(`input[name="${item.id}"]:checked`);
        
        if (selected) {
            answeredCount++;
            userAnswers[item.id] = selected.value; // Simpan jawaban user
            
            if (selected.value === item.correct) {
                score++;
            }
        }
    }

    // Validasi: Harus jawab semua
    if (answeredCount < total) {
        alert(`Anda baru menjawab ${answeredCount} dari ${total} soal. Mohon selesaikan!`);
        return;
    }

    // 2. Hitung Nilai
    const finalScore = Math.round((score / total) * 100);

    // 3. Tampilkan Hasil
    showResult(finalScore);
}

function showResult(finalScore) {
    document.getElementById('quizForm').style.display = 'none';
    const resultBox = document.getElementById('resultContainer');
    resultBox.style.display = 'block';

    const emojiEl = document.getElementById('resultEmoji');
    const titleEl = document.getElementById('resultTitle');
    const scoreEl = document.getElementById('resultScore');
    const descEl = document.getElementById('resultDesc');
    const boxEl = document.getElementById('scoreCard');

    scoreEl.innerText = finalScore;

    // Logika Animasi & Pesan
    if (finalScore === 100) {
        emojiEl.innerText = "🏆";
        emojiEl.className = "emoji-anim anim-win";
        titleEl.innerText = "SEMPURNA!";
        titleEl.style.color = "#4CAF50";
        descEl.innerText = "Luar biasa! Kamu sudah menguasai semua materi.";
        boxEl.style.borderTop = "5px solid #4CAF50";
        triggerConfetti();
    } 
    else if (finalScore >= 60) {
        emojiEl.innerText = "😎";
        emojiEl.className = "emoji-anim anim-win";
        titleEl.innerText = "HEBAT!";
        titleEl.style.color = "#2196F3";
        descEl.innerText = "Hasil yang bagus! Cek pembahasan untuk melihat kesalahanmu.";
        boxEl.style.borderTop = "5px solid #2196F3";
    } 
    else {
        emojiEl.innerText = "🥺";
        emojiEl.className = "emoji-anim anim-sad";
        titleEl.innerText = "JANGAN MENYERAH!";
        titleEl.style.color = "#FF5722";
        descEl.innerText = "Yuk pelajari lagi materinya lewat Pembahasan di bawah.";
        boxEl.style.borderTop = "5px solid #FF5722";
    }
}

// FUNGSI MEMBUKA PEMBAHASAN
function toggleReview() {
    const reviewSec = document.getElementById('reviewSection');
    const btnText = document.getElementById('btnReviewText');
    
    // Toggle Tampil/Sembunyi
    if (reviewSec.style.display === 'block') {
        reviewSec.style.display = 'none';
        btnText.innerText = "📖 Lihat Pembahasan & Jawaban Benar";
    } else {
        reviewSec.style.display = 'block';
        btnText.innerText = "Tutup Pembahasan";
        renderReviewContent(); // Generate isi pembahasan
        
        // Scroll ke pembahasan
        reviewSec.scrollIntoView({behavior: 'smooth'});
    }
}

// GENERATE HTML PEMBAHASAN
function renderReviewContent() {
    const container = document.getElementById('reviewList');
    container.innerHTML = ""; // Bersihkan isi lama

    quizData.forEach((item, index) => {
        const userAnswer = userAnswers[item.id];
        const isCorrect = userAnswer === item.correct;
        
        // Tentukan Judul Jawaban User (Mapping value ke Text agak ribet, kita pakai simplified logic)
        // Agar simple, kita bandingkan value-nya saja.
        
        const cardClass = isCorrect ? 'correct' : 'wrong';
        const statusIcon = isCorrect ? '✅ Benar' : '❌ Salah';
        const statusClass = isCorrect ? 'status-correct' : 'status-wrong';

        const html = `
            <div class="review-card ${cardClass}">
                <div class="review-question">${item.question}</div>
                
                <div class="answer-status ${statusClass}">
                    ${statusIcon}
                </div>

                <div class="explanation-box">
                    <strong>Penjelasan:</strong><br>
                    ${item.explanation}
                </div>
            </div>
        `;
        container.innerHTML += html;
    });
}

// Confetti Effect
function triggerConfetti() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff'];
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 5000);
    }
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