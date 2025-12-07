/**
 * LOGIKA KHUSUS MATERI 2 (VISUALISASI DATA)
 * Menangani: Dropdown Menu, Animasi Grafik (Line, Bar, Scatter)
 */

// 1. LOGIKA DROPDOWN MENU LOMPAT
function toggleJumpMenu() {
    document.getElementById('jumpMenu').classList.toggle('open');
}

// Tutup menu jika klik di luar
window.addEventListener('click', function(e) {
    const menu = document.getElementById('jumpMenu');
    if (menu && !menu.contains(e.target)) {
        menu.classList.remove('open');
    }
});

// 2. FUNGSI UTAMA MENJALANKAN GRAFIK
function runChart(outputId, type) {
    const outputDiv = document.getElementById(outputId);
    const spinner = outputDiv.querySelector('.loading-spinner');
    const content = outputDiv.querySelector('.result-content');

    // Tampilkan Loading
    outputDiv.style.display = 'block';
    spinner.style.display = 'block';
    content.style.display = 'none';

    // Reset Bar Chart jika dipanggil ulang
    if(type === 'bar') {
        const bars = outputDiv.querySelectorAll('.bar-item');
        bars.forEach(b => { 
            b.style.height = '0'; 
            b.querySelector('.bar-val').style.opacity = '0'; 
        });
    }

    // Delay simulasi proses (1 detik)
    setTimeout(() => {
        spinner.style.display = 'none';
        content.style.display = 'block';

        if (type === 'line') drawLineChart();
        if (type === 'bar') animateBarChart();
        if (type === 'scatter') drawScatterChart();

    }, 1000);
}

// ------------------------------------------
// A. LOGIKA GRAFIK GARIS (LINE CHART)
// ------------------------------------------
function drawLineChart() {
    const canvas = document.getElementById('canvasLine');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Atur resolusi canvas agar tajam
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    
    // Data & Label
    const labels = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
    const values = [20, 35, 30, 65, 90];
    
    // Hitung Koordinat Pixel
    const padding = 40;
    const width = canvas.width - (padding * 2);
    const stepX = width / (labels.length - 1);
    
    const points = values.map((val, i) => {
        return {
            x: padding + (stepX * i),
            y: canvas.height - padding - (val * 2), // Skala Y sederhana
            val: val,
            label: labels[i]
        };
    });

    // Gaya Garis
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#2196F3';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.font = "bold 14px Arial";
    ctx.textAlign = "center";

    // Animasi Menggambar Garis
    let i = 0;
    let progress = 0;
    
    function animateLine() {
        if (i >= points.length - 1) {
            drawPointsAndLabels(ctx, points); // Gambar titik akhir
            return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Gambar garis permanen (yang sudah dilewati)
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for(let j=0; j<i; j++) {
            ctx.lineTo(points[j+1].x, points[j+1].y);
        }

        // Gambar garis yang sedang bergerak
        const start = points[i];
        const end = points[i+1];
        const curX = start.x + (end.x - start.x) * progress;
        const curY = start.y + (end.y - start.y) * progress;
        
        ctx.lineTo(curX, curY);
        ctx.stroke();

        progress += 0.05; // Kecepatan animasi
        if (progress >= 1) {
            progress = 0;
            i++;
        }
        requestAnimationFrame(animateLine);
    }
    animateLine();
}

// Helper untuk menggambar titik dan teks
function drawPointsAndLabels(ctx, points) {
    points.forEach(p => {
        // Titik Merah
        ctx.beginPath();
        ctx.fillStyle = '#ff5252';
        ctx.arc(p.x, p.y, 6, 0, Math.PI*2);
        ctx.fill();

        // Label Angka (Atas)
        ctx.fillStyle = '#333';
        ctx.fillText(p.val, p.x, p.y - 15);

        // Label Hari (Bawah)
        ctx.fillStyle = '#555';
        ctx.fillText(p.label, p.x, 280); 
    });
}

// ------------------------------------------
// B. LOGIKA GRAFIK BATANG (BAR CHART)
// ------------------------------------------
function animateBarChart() {
    const bars = document.querySelectorAll('.bar-item');
    bars.forEach(bar => {
        setTimeout(() => {
            bar.style.height = bar.getAttribute('data-h');
            bar.querySelector('.bar-val').style.opacity = '1';
        }, 100);
    });
}

// ------------------------------------------
// C. LOGIKA SCATTER PLOT
// ------------------------------------------
function drawScatterChart() {
    const canvas = document.getElementById('canvasScatter');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    // Data Simulasi
    const data = [
        {xVal: 10, yVal: 5}, {xVal: 20, yVal: 15}, {xVal: 30, yVal: 20},
        {xVal: 40, yVal: 45}, {xVal: 50, yVal: 55}, {xVal: 60, yVal: 80}
    ];

    // Mapping ke Pixel
    const points = data.map(d => ({
        x: 40 + (d.xVal * 4.5),
        y: 250 - (d.yVal * 2.5),
        txt: `(${d.xVal}, ${d.yVal})`,
        color: `hsl(${Math.random()*360}, 70%, 50%)`
    }));

    ctx.font = "12px monospace";

    let k = 0;
    function animateDots() {
        if (k >= points.length) return;
        
        const d = points[k];
        
        // Gambar Titik
        ctx.beginPath();
        ctx.arc(d.x, d.y, 0, 0, Math.PI*2);
        ctx.fillStyle = d.color;
        ctx.fill();

        // Efek Pop (Membesar)
        let r = 0;
        const pop = setInterval(() => {
            r += 0.5;
            ctx.beginPath();
            ctx.arc(d.x, d.y, r, 0, Math.PI*2);
            ctx.fill();
            
            if(r >= 6) {
                clearInterval(pop);
                // Tulis Koordinat
                ctx.fillStyle = "#333";
                ctx.fillText(d.txt, d.x + 10, d.y + 4); 
            }
        }, 10);

        k++;
        setTimeout(animateDots, 200); // Muncul satu per satu
    }
    animateDots();
}