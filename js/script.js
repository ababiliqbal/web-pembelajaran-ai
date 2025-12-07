/**
 * SCRIPT.JS - LOGIKA UTAMA WEBSITE AI MASTER
 * Versi: Final (Bug Fixes, New Themes, Interactive Lab)
 */

// --- VARIABEL GLOBAL ---
let vantaEffect = null;         // Instance animasi 3D
let currentEffectType = 'binary'; // Default efek klik
const totalMateri = 7;          // Jumlah materi wajib

// =========================================
// 1. INISIALISASI SAAT MEMUAT HALAMAN
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Muat Pengaturan Tersimpan
    loadSettings();
    
    // 2. Aktifkan Navigasi & Efek Klik
    initNavigation();
    initClickEffects();
    
    // 3. Cek apakah di Halaman Utama (untuk animasi 3D)
    if (document.getElementById('hero-bg')) {
        init3DBackground();
    }

    // 4. Logika Halaman Berdasarkan ID di <body>
    const pageId = document.body.getAttribute('data-id');

    if (pageId === 'hub') {
        updateHubStatus(); // Update progress bar di menu
    } else if (pageId === 'quiz') {
        checkQuizAccess(); // Cek izin masuk kuis
    } else if (pageId) {
        // Artinya sedang di materi 1-7
        markAsViewed(pageId); 
        initVisuals(pageId); // Jalankan animasi khusus materi
    }
});

// =========================================
// 2. SISTEM PROGRESS (PERBAIKAN BUG HITUNGAN)
// =========================================
function markAsViewed(id) {
    let viewed = JSON.parse(localStorage.getItem('viewedMateri') || '[]');
    // Hanya simpan jika belum ada
    if (!viewed.includes(id.toString())) {
        viewed.push(id.toString());
        localStorage.setItem('viewedMateri', JSON.stringify(viewed));
    }
}

function updateHubStatus() {
    let viewed = JSON.parse(localStorage.getItem('viewedMateri') || '[]');
    
    // --- PERBAIKAN BUG "8 dari 7" ---
    // Filter: Hanya hitung jika ID adalah angka 1 sampai 7
    const validProgress = viewed.filter(id => {
        const num = parseInt(id);
        return !isNaN(num) && num >= 1 && num <= totalMateri;
    });
    
    const currentCount = validProgress.length;
    const percent = (currentCount / totalMateri) * 100;

    // Update UI Progress Bar
    const bar = document.getElementById('progressBar');
    const text = document.getElementById('progressText');
    
    if(bar) bar.style.width = `${percent > 100 ? 100 : percent}%`;
    if(text) text.innerText = `${currentCount} dari ${totalMateri} Selesai`;

    // Update Centang Kartu
    validProgress.forEach(id => {
        const card = document.getElementById(`card-${id}`);
        if(card) {
            card.classList.add('completed');
            const status = card.querySelector('.card-status');
            if(status) status.innerText = "Sudah Dipelajari ✅";
        }
    });

    // Cek Unlock Kuis
    const quizCard = document.getElementById('card-quiz');
    if(quizCard) {
        if (currentCount >= totalMateri) {
            // UNLOCK
            quizCard.classList.remove('locked');
            quizCard.querySelector('.card-status').innerText = "Tersedia! 🏆";
            quizCard.onclick = () => window.location.href = 'kuis.html';
        } else {
            // LOCK
            quizCard.classList.add('locked');
            quizCard.onclick = () => alert(`Selesaikan ${totalMateri - currentCount} materi lagi untuk membuka kuis!`);
        }
    }
}

function checkQuizAccess() {
    // Cek ulang saat masuk halaman kuis untuk mencegah akses lewat URL langsung
    let viewed = JSON.parse(localStorage.getItem('viewedMateri') || '[]');
    const validProgress = viewed.filter(id => parseInt(id) >= 1 && parseInt(id) <= totalMateri);
    
    if (validProgress.length < totalMateri) {
        alert("Eits! Anda belum menyelesaikan semua materi.");
        window.location.href = 'materi.html';
    }
}

// =========================================
// 3. NAVIGASI & MENU
// =========================================
function initNavigation() {
    const mainBtn = document.getElementById('mainNavBtn');
    const menu = document.getElementById('navMenu');
    const settingsBtn = document.getElementById('btnSettings');

    if(mainBtn && menu) {
        mainBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            menu.classList.toggle('nav-active');
        });

        document.addEventListener('click', (e) => {
            if (!menu.contains(e.target) && e.target !== mainBtn) {
                menu.classList.remove('nav-active');
            }
        });
    }

    if(settingsBtn) {
        settingsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('settingsModal').style.display = 'block';
            if(menu) menu.classList.remove('nav-active');
        });
    }
}

function closeSettings() {
    document.getElementById('settingsModal').style.display = 'none';
}

function jumpToMateri(val) {
    if(val) window.location.href = `materi-${val}.html`;
}

// =========================================
// 4. TEMA & EFEK (SETTINGS)
// =========================================
function setTheme(themeName) {
    document.documentElement.setAttribute('data-theme', themeName);
    localStorage.setItem('siteTheme', themeName);

    // Update tombol aktif visual
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
        if(btn.dataset.theme === themeName) btn.classList.add('active');
    });

    // Update Vanta Background
    applyThemeToVanta(themeName);
}

function setClickEffect(type) {
    currentEffectType = type;
    localStorage.setItem('clickEffectType', type);

    document.querySelectorAll('.effect-btn').forEach(btn => {
        btn.classList.remove('active');
        if(btn.dataset.effect === type) btn.classList.add('active');
    });
}

function loadSettings() {
    const savedTheme = localStorage.getItem('siteTheme') || 'light';
    setTheme(savedTheme);

    const savedEffect = localStorage.getItem('clickEffectType') || 'binary';
    setClickEffect(savedEffect);
}

// =========================================
// 5. ANIMASI BACKGROUND 3D (VANTA.JS)
// =========================================
function init3DBackground() {
    if (window.VANTA) {
        try {
            vantaEffect = VANTA.NET({
                el: "#hero-bg",
                mouseControls: true, touchControls: true, gyroControls: false,
                minHeight: 200.00, minWidth: 200.00, scale: 1.00, scaleMobile: 1.00,
                color: 0x4CAF50, backgroundColor: 0xf4f4f9, points: 12.00, maxDistance: 22.00, spacing: 16.00
            });
            applyThemeToVanta(localStorage.getItem('siteTheme') || 'light');
        } catch (e) { console.log("Vanta Error:", e); }
    }
}

function applyThemeToVanta(themeName) {
    if (!vantaEffect) return;
    let color, bgColor;

    switch(themeName) {
        case 'dark': color = 0xbb86fc; bgColor = 0x1e1e2e; break;
        case 'future': color = 0x00ffcc; bgColor = 0x050505; break;
        case 'feminine': color = 0xff69b4; bgColor = 0xfff0f5; break; // Pink & Lavender
        default: color = 0x4CAF50; bgColor = 0xf4f4f9; break;
    }
    vantaEffect.setOptions({ color: color, backgroundColor: bgColor });
}

// =========================================
// 6. EFEK KLIK (PARTIKEL)
// =========================================
function initClickEffects() {
    document.addEventListener('click', (e) => {
        if (currentEffectType === 'none' || 
            e.target.closest('button') || 
            e.target.closest('.nav-container') || 
            e.target.closest('#settingsModal') ||
            e.target.closest('.jump-menu') ||
            e.target.closest('.code-editor')) return; // Jangan meledak di editor kode

        createExplosion(e.clientX, e.clientY, currentEffectType);
    });
}

function createExplosion(x, y, type) {
    const particleCount = 10;
    const colors = [
        getComputedStyle(document.documentElement).getPropertyValue('--accent-color'),
        '#00bcd4', '#ff0055', '#FFD700'
    ];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        document.body.appendChild(particle);
        particle.style.position = 'fixed';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';

        if (type === 'binary') {
            particle.innerText = Math.random() > 0.5 ? '1' : '0';
            particle.className = 'binary-particle';
            particle.style.color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.fontSize = (Math.random() * 12 + 10) + 'px';
        } else if (type === 'geo') {
            particle.style.width = (Math.random() * 10 + 5) + 'px';
            particle.style.height = particle.style.width;
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            if(Math.random() > 0.5) particle.style.borderRadius = '50%';
        }

        const destX = (Math.random() - 0.5) * 150;
        const destY = (Math.random() - 0.5) * 150;
        const animation = particle.animate([
            { transform: `translate(0, 0) scale(1)`, opacity: 1 },
            { transform: `translate(${destX}px, ${destY}px) scale(0)`, opacity: 0 }
        ], { duration: 600 + Math.random() * 200, easing: 'cubic-bezier(0, .9, .57, 1)' });

        animation.onfinish = () => particle.remove();
    }
}

// =========================================
// 7. VISUALISASI MATERI (Lab & Animasi)
// =========================================
function initVisuals(id) {
    // MATERI 1 (Simulasi Run Code) ditangani langsung di HTML lewat onlick="runSimulation"
    // Tapi kita bisa taruh helper function di sini jika mau global
    window.runSimulation = function(outputId, type) {
        const outputDiv = document.getElementById(outputId);
        if(!outputDiv) return;
        
        const spinner = outputDiv.querySelector('.loading-spinner');
        const content = outputDiv.querySelector('.result-content');

        outputDiv.style.display = 'block';
        if(spinner) spinner.style.display = 'block';
        if(content) content.style.display = 'none';

        setTimeout(() => {
            if(spinner) spinner.style.display = 'none';
            if(content) {
                content.style.display = 'block';
                content.style.animation = 'fadeIn 0.5s';
            }
        }, 1000);
    };

    // MATERI 3: Split Data
    if (id === '3') {
        window.animateSplit = function() {
            const train = document.getElementById('animTrain');
            const test = document.getElementById('animTest');
            const label = document.getElementById('splitLabel');
            if(train && test) {
                train.style.width = "100%"; test.style.width = "0%";
                setTimeout(() => {
                    train.style.width = "80%"; test.style.width = "20%";
                    if(label) label.innerText = "80% Latih (Hijau), 20% Uji (Merah)";
                }, 100);
            }
        };
    }
    
    // MATERI 5: Regresi Linear
    else if (id === '5') {
        window.animateRegression = function() {
            const canvas = document.getElementById('regCanvas');
            if(!canvas) return;
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0,0,300,150);
            
            const dotColor = getComputedStyle(document.body).getPropertyValue('--text-color');
            const lineColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color');
            
            ctx.fillStyle = dotColor;
            for(let i=0; i<15; i++) {
                ctx.beginPath(); ctx.arc(Math.random()*280+10, Math.random()*130+10, 3, 0, Math.PI*2); ctx.fill();
            }
            ctx.strokeStyle = lineColor; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(10,140); ctx.lineTo(290,10); ctx.stroke();
        };
    }
}