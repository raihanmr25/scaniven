let isEditMode = false;

// Data sampel diperbarui dengan 20 kolom lengkap
const sampleAssets = {
    '1234567': {
        nibar: 'NIBAR-2024-001234',
        kodeBarang: 'KB-IT-001',
        namaBarang: 'Laptop Dell Latitude 5420',
        spesifikasi: 'Intel Core i7-1185G7, 16GB RAM, 512GB SSD',
        lokasi: 'Ruang Kepala Bidang Pelatihan Kerja - Lt. 3',
        namaPemakai: 'Budi Santoso, S.Kom',
        statusPemakai: 'Aktif',
        jabatan: 'Kepala Bidang Pelatihan Kerja',
        nomorIdentitas: '3374012345670001',
        alamatPemakai: 'Jl. Pemuda No. 175, Semarang',
        noBast: 'BAST/DTK/2024/001',
        tanggalBast: '15 Januari 2024',
        namaDokumen: 'Berita Acara Serah Terima Barang',
        noDokumen: 'DOC/DTK/2024/001',
        tglDokumen: '15 Januari 2024',
        keterangan: 'Kondisi baik, digunakan untuk operasional harian.',
        noSimda: 'SIMDA-2024-001234',
        new: 'Ya',
        nomorMesin: 'SN-DELL-2024-XYZ123',
        tahun: '2024'
    },
    '7654321': {
        nibar: 'NIBAR-2023-005678',
        kodeBarang: 'KB-PRN-002',
        namaBarang: 'Printer HP LaserJet Pro MFP M428fdw',
        spesifikasi: 'Printer Multifungsi, Print Speed 40ppm, Duplex Auto',
        lokasi: 'Ruang Administrasi - Lt. 2',
        namaPemakai: 'Siti Nurhaliza, S.E.',
        statusPemakai: 'Aktif',
        jabatan: 'Staff Administrasi',
        nomorIdentitas: '3374012345670002',
        alamatPemakai: 'Jl. Gajah Mada No. 88, Semarang',
        noBast: 'BAST/DTK/2023/089',
        tanggalBast: '20 November 2023',
        namaDokumen: 'Berita Acara Serah Terima Barang',
        noDokumen: 'DOC/DTK/2023/089',
        tglDokumen: '20 November 2023',
        keterangan: 'Kondisi baik, untuk keperluan administrasi.',
        noSimda: 'SIMDA-2023-005678',
        new: 'Tidak',
        nomorMesin: 'SN-HP-2023-ABC456',
        tahun: '2023'
    }
};

// --- Inisialisasi Halaman ---
document.addEventListener('DOMContentLoaded', function() {
    const page = window.location.pathname.split("/").pop();
    if (page === 'scanner.html') {
        startScanner();
    } else if (page === 'detail.html') {
        loadAssetDetail();
    }
});

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        window.location.href = 'dashboard.html';
    });
}

function logout() {
    alert("Anda telah berhasil log out.");
    window.location.href = 'login.html';
}

// --- Navigasi ---
function goToScannerPage() { window.location.href = 'scanner.html'; }
function goToDetailPage(barcode) {
    localStorage.setItem('currentBarcode', barcode);
    window.location.href = 'detail.html';
}

// --- Fungsi Umum ---
function searchByBarcode() {
    const barcode = document.getElementById('manualBarcode').value.trim();
    if (barcode) processBarcode(barcode); else alert('Masukkan nomor barcode');
}
function searchFromScanner() {
    const barcode = document.getElementById('scannerManualBarcode').value.trim();
    if (barcode) { stopScanner(); processBarcode(barcode); } else alert('Masukkan nomor barcode');
}
function processBarcode(barcode) {
    const asset = sampleAssets[barcode];
    if (asset) goToDetailPage(barcode); else alert('Aset tidak ditemukan. Coba: 1234567 atau 7654321');
}

// --- Fungsi Halaman Detail ---
function loadAssetDetail() {
    const barcode = localStorage.getItem('currentBarcode');
    const asset = sampleAssets[barcode];
    if (asset) {
        // Memuat semua 20 kolom ke dalam elemen HTML
        document.getElementById('nibar').textContent = asset.nibar;
        document.getElementById('kodeBarang').textContent = asset.kodeBarang;
        document.getElementById('namaBarang').textContent = asset.namaBarang;
        document.getElementById('spesifikasi').textContent = asset.spesifikasi;
        document.getElementById('lokasi').textContent = asset.lokasi;
        document.getElementById('namaPemakai').textContent = asset.namaPemakai;
        document.getElementById('statusPemakai').textContent = asset.statusPemakai;
        document.getElementById('jabatan').textContent = asset.jabatan;
        document.getElementById('nomorIdentitas').textContent = asset.nomorIdentitas;
        document.getElementById('alamatPemakai').textContent = asset.alamatPemakai;
        document.getElementById('noBast').textContent = asset.noBast;
        document.getElementById('tanggalBast').textContent = asset.tanggalBast;
        document.getElementById('namaDokumen').textContent = asset.namaDokumen;
        document.getElementById('noDokumen').textContent = asset.noDokumen;
        document.getElementById('tglDokumen').textContent = asset.tglDokumen;
        document.getElementById('keterangan').textContent = asset.keterangan;
        document.getElementById('noSimda').textContent = asset.noSimda;
        document.getElementById('new').textContent = asset.new;
        document.getElementById('nomorMesin').textContent = asset.nomorMesin;
        document.getElementById('tahun').textContent = asset.tahun;
    }
}

function toggleEdit() {
    isEditMode = !isEditMode;
    const values = document.querySelectorAll('.detail-value');
    const btnText = document.getElementById('editBtnText');
    
    if (isEditMode) {
        // Ubah ke Mode Edit
        values.forEach(val => {
            const currentText = val.textContent;
            val.innerHTML = `<input type="text" class="form-input" value="${currentText}">`;
        });
        btnText.textContent = 'Simpan';
    } else {
        // Simpan Perubahan
        values.forEach(val => {
            const input = val.querySelector('input');
            if (input) {
                // Di aplikasi nyata, Anda akan mengirim nilai ini ke server
                val.textContent = input.value;
            }
        });
        btnText.textContent = 'Edit Aset';
        alert('Data aset berhasil disimpan!');
    }
}

// --- Fungsi Pemindai Barcode (Tidak ada perubahan di sini) ---
let isScanning = false;
function startScanner() {
    if (isScanning || typeof Quagga === 'undefined') return;
    isScanning = true;
    Quagga.init({
        inputStream: { name: "Live", type: "LiveStream", target: document.querySelector('#scanner-viewport'), constraints: { facingMode: "environment" } },
        decoder: { readers: ["code_128_reader", "ean_reader"] }
    }, function(err) {
        if (err) { document.getElementById('cameraError').classList.remove('hidden'); isScanning = false; return; }
        Quagga.start();
    });
    Quagga.onDetected(result => {
        if (result.codeResult.code) { stopScanner(); processBarcode(result.codeResult.code); }
    });
}
function stopScanner() {
    if (isScanning && typeof Quagga !== 'undefined') { Quagga.stop(); isScanning = false; }
}
function retryCamera() {
    document.getElementById('cameraError').classList.add('hidden');
    startScanner();
}
window.addEventListener('beforeunload', () => { if (isScanning) stopScanner(); });