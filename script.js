// ============================================
// FORM-ORDER.JS - TRAPHEL
// SEDERHANA & SINKRON DENGAN FORM DI INDEX.HTML
// ============================================

// GANTI DENGAN URL DEPLOY APPS SCRIPT ANDA
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbyqd6-GSnJOpLUAuxCdEcguJPOU2BfA_ExwmiVYaxfoLq-C1UvZ6XujxsX9CAUsBGJ8Rw/exec";

// Variabel
let lastOrderId = null;

// Elemen
const bookingForm = document.getElementById('bookingForm');
const submitBtn = document.getElementById('submitBtn');
const actionButtons = document.getElementById('actionButtons');
const cancelBtn = document.getElementById('cancelBtn');
const detailBtn = document.getElementById('detailBtn');
const detailModal = document.getElementById('detailModal');
const detailModalBody = document.getElementById('detailModalBody');

// ============================================
// SESSION STORAGE
// ============================================
function saveOrderId(orderId) {
    if (orderId) sessionStorage.setItem('traphel_order_id', orderId);
}
function getOrderId() {
    return sessionStorage.getItem('traphel_order_id');
}
function clearOrderId() {
    sessionStorage.removeItem('traphel_order_id');
}

// ============================================
// FORMAT TANGGAL
// ============================================
function formatDateTime(dateTimeLocal) {
    if (!dateTimeLocal) return '';
    const date = new Date(dateTimeLocal);
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()} - ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

// ============================================
// NOTIFIKASI
// ============================================
function showNotification(type, title, message, autoClose = true, duration = 5000) {
    const existing = document.getElementById('customNotificationModal');
    if (existing) existing.remove();
    
    const modal = document.createElement('div');
    modal.id = 'customNotificationModal';
    modal.className = 'custom-notification-modal';
    
    let icon = 'check-circle-fill';
    if (type === 'error') icon = 'exclamation-triangle-fill';
    if (type === 'info') icon = 'info-circle-fill';
    
    modal.innerHTML = `
        <div class="custom-notification-content ${type}">
            <div class="custom-notification-icon"><i class="bi bi-${icon}"></i></div>
            <div class="custom-notification-title">${title}</div>
            <div class="custom-notification-message">${message.replace(/\n/g, '<br>')}</div>
            <button class="custom-notification-close">Tutup</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
    
    modal.querySelector('.custom-notification-close').addEventListener('click', () => {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    });
    
    if (autoClose) {
        setTimeout(() => {
            if (modal.parentNode) {
                modal.classList.remove('show');
                setTimeout(() => modal.remove(), 300);
            }
        }, duration);
    }
}

// ============================================
// CEK STATUS DARI SERVER
// ============================================
async function checkStatus(orderId) {
    try {
        const res = await fetch(`${GOOGLE_SHEET_URL}?action=getOrderDetail&orderId=${orderId}`);
        const data = await res.json();
        return data.success ? data.order.status : null;
    } catch(e) {
        return null;
    }
}

// ============================================
// UPDATE TOMBOL BERDASARKAN STATUS
// ============================================
async function updateButtons() {
    const orderId = lastOrderId || getOrderId();
    if (!orderId) {
        if (actionButtons) actionButtons.style.display = 'none';
        return;
    }
    
    lastOrderId = orderId;
    const status = await checkStatus(orderId);
    
    if (!actionButtons) return;
    
    if (status === 'SELESAI') {
        actionButtons.style.display = 'none';
        clearOrderId();
        lastOrderId = null;
    } else if (status === 'PENJEMPUTAN' || status === 'PENGANTARAN') {
        actionButtons.style.display = 'block';
        if (cancelBtn) cancelBtn.style.display = 'none';
        if (detailBtn) detailBtn.style.display = 'block';
    } else if (status === 'PENDING') {
        actionButtons.style.display = 'block';
        if (cancelBtn) cancelBtn.style.display = 'block';
        if (detailBtn) detailBtn.style.display = 'block';
    } else {
        actionButtons.style.display = 'none';
        clearOrderId();
        lastOrderId = null;
    }
}

// ============================================
// DETAIL PESANAN
// ============================================
async function showDetail() {
    const orderId = lastOrderId || getOrderId();
    if (!orderId) {
        showNotification('error', 'Gagal', 'Tidak ada pesanan');
        return;
    }
    
    showNotification('info', 'Memuat', 'Mengambil data pesanan...');
    
    try {
        const res = await fetch(`${GOOGLE_SHEET_URL}?action=getOrderDetail&orderId=${orderId}`);
        const result = await res.json();
        
        if (result.success && result.order) {
            const o = result.order;
            let statusText = '';
            switch(o.status) {
                case 'PENDING': statusText = '🟡 PENDING - Menunggu Konfirmasi'; break;
                case 'PENJEMPUTAN': statusText = '🔵 DALAM PENJEMPUTAN - Driver menuju lokasi'; break;
                case 'PENGANTARAN': statusText = '🟠 DALAM PENGANTARAN - Dalam perjalanan'; break;
                case 'SELESAI': statusText = '✅ SELESAI - Perjalanan selesai'; break;
                default: statusText = o.status;
            }
            
            detailModalBody.innerHTML = `
                <div class="detail-card">
                    <div class="detail-row"><span class="detail-label">ID Order</span><span class="detail-value"><strong>${o.orderId}</strong></span></div>
                    <div class="detail-row"><span class="detail-label">Tanggal Pemesanan</span><span class="detail-value">${new Date(o.timestamp).toLocaleString('id-ID')}</span></div>
                    <div class="detail-row"><span class="detail-label">Nama Lengkap</span><span class="detail-value">${escapeHtml(o.nama)}</span></div>
                    <div class="detail-row"><span class="detail-label">WhatsApp</span><span class="detail-value">${o.wa}</span></div>
                    <div class="detail-row"><span class="detail-label">Titik Jemput</span><span class="detail-value">${escapeHtml(o.titik_jemput || '-')}</span></div>
                    <div class="detail-row"><span class="detail-label">Lokasi Tujuan</span><span class="detail-value">${escapeHtml(o.lokasi_tujuan || '-')}</span></div>
                    <div class="detail-row"><span class="detail-label">Jadwal</span><span class="detail-value">${o.jadwal}</span></div>
                    <div class="detail-row"><span class="detail-label">Jumlah Orang</span><span class="detail-value">${o.jumlahOrang} Orang</span></div>
                    <div class="detail-row"><span class="detail-label">Status</span><span class="detail-value">${statusText}</span></div>
                </div>
            `;
            detailModal.classList.add('show');
        } else {
            showNotification('error', 'Gagal', result.message);
            clearOrderId();
            if (actionButtons) actionButtons.style.display = 'none';
        }
    } catch(e) {
        showNotification('error', 'Error', 'Gagal mengambil data');
    }
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// SUBMIT FORM
// ============================================
if (bookingForm) {
    bookingForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Ambil data dari form (SESUAI DENGAN HTML)
        const nama = document.getElementById('nama').value.trim();
        const wa = document.getElementById('wa').value.trim();
        const titikJemput = document.getElementById('jemput').value.trim();
        const lokasiTujuan = document.getElementById('tujuan').value.trim();
        const jadwalRaw = document.getElementById('jadwal').value;
        const jumlahOrang = document.getElementById('jumlahOrang').value;
        
        // Validasi
        if (!nama) {
            showNotification('error', 'Validasi Gagal', 'Nama lengkap harus diisi!');
            document.getElementById('nama').focus();
            return;
        }
        if (!wa) {
            showNotification('error', 'Validasi Gagal', 'Nomor WhatsApp harus diisi!');
            document.getElementById('wa').focus();
            return;
        }
        
        const cleanWa = wa.replace(/[^0-9]/g, '');
        if (cleanWa.length < 10 || cleanWa.length > 13) {
            showNotification('error', 'Validasi Gagal', 'Nomor WhatsApp harus 10-13 digit angka!');
            document.getElementById('wa').focus();
            return;
        }
        if (!titikJemput) {
            showNotification('error', 'Validasi Gagal', 'Titik jemput harus diisi!');
            document.getElementById('jemput').focus();
            return;
        }
        if (!lokasiTujuan) {
            showNotification('error', 'Validasi Gagal', 'Lokasi tujuan harus diisi!');
            document.getElementById('tujuan').focus();
            return;
        }
        if (!jadwalRaw) {
            showNotification('error', 'Validasi Gagal', 'Tanggal dan jam keberangkatan harus diisi!');
            document.getElementById('jadwal').focus();
            return;
        }
        
        const jadwal = formatDateTime(jadwalRaw);
        
        const formData = new URLSearchParams();
        formData.append('nama', nama);
        formData.append('wa', cleanWa);
        formData.append('titik_jemput', titikJemput);
        formData.append('lokasi_tujuan', lokasiTujuan);
        formData.append('jadwal', jadwal);
        formData.append('jumlahOrang', jumlahOrang);
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Mengirim...';
        
        try {
            const res = await fetch(GOOGLE_SHEET_URL, { method: 'POST', body: formData });
            const result = await res.json();
            
            if (result.success) {
                lastOrderId = result.orderId;
                saveOrderId(lastOrderId);
                showNotification('success', '✓ Pesanan Berhasil!', `ID Order: ${result.orderId}\n${titikJemput} → ${lokasiTujuan}`, false);
                
                if (actionButtons) {
                    actionButtons.style.display = 'block';
                    if (cancelBtn) cancelBtn.style.display = 'block';
                    if (detailBtn) detailBtn.style.display = 'block';
                }
                
                bookingForm.reset();
                document.getElementById('jadwal').value = '';
                submitBtn.innerHTML = '<i class="bi bi-send"></i> Pesan Sekarang';
            } else {
                showNotification('error', 'Gagal!', result.message);
                submitBtn.innerHTML = '<i class="bi bi-send"></i> Pesan Sekarang';
            }
        } catch(e) {
            console.error('Error:', e);
            showNotification('error', 'Koneksi Gagal', 'Gagal terhubung ke server.');
            submitBtn.innerHTML = '<i class="bi bi-send"></i> Pesan Sekarang';
        } finally {
            submitBtn.disabled = false;
        }
    });
}

// ============================================
// BATALKAN PESANAN
// ============================================
if (cancelBtn) {
    cancelBtn.addEventListener('click', async function() {
        const orderId = lastOrderId || getOrderId();
        if (!orderId) {
            showNotification('error', 'Gagal', 'Tidak ada pesanan yang dapat dibatalkan.');
            return;
        }
        
        cancelBtn.disabled = true;
        cancelBtn.innerHTML = '<span class="spinner-border spinner-border-sm"></span>';
        
        try {
            const res = await fetch(`${GOOGLE_SHEET_URL}?action=delete&orderId=${orderId}`);
            const result = await res.json();
            if (result.success) {
                showNotification('success', '✓ Pesanan Dibatalkan!', `Pesanan dengan ID ${orderId} berhasil dibatalkan.`, false);
                clearOrderId();
                lastOrderId = null;
                if (actionButtons) actionButtons.style.display = 'none';
            } else {
                showNotification('error', 'Gagal!', result.message);
            }
        } catch(e) {
            showNotification('error', 'Koneksi Gagal', 'Gagal membatalkan pesanan.');
        } finally {
            cancelBtn.disabled = false;
            cancelBtn.innerHTML = '<i class="bi bi-x-circle"></i> Batalkan Pesanan';
        }
    });
}

// ============================================
// DETAIL PESANAN
// ============================================
if (detailBtn) {
    detailBtn.addEventListener('click', showDetail);
}

// ============================================
// MODAL HANDLER
// ============================================
function closeModal() {
    if (detailModal) detailModal.classList.remove('show');
}
document.querySelectorAll('.detail-modal-close, .btn-modal-close').forEach(el => {
    if (el) el.addEventListener('click', closeModal);
});
if (detailModal) {
    detailModal.addEventListener('click', e => { if (e.target === detailModal) closeModal(); });
}

// ============================================
// DETEKSI PERUBAHAN STATUS DARI ADMIN
// ============================================
setInterval(() => {
    const update = localStorage.getItem('traphel_status_update');
    if (update) {
        try {
            const data = JSON.parse(update);
            if (Date.now() - data.timestamp < 5000) {
                const currentId = lastOrderId || getOrderId();
                if (data.orderId === currentId) {
                    if (data.newStatus === 'SELESAI') {
                        if (actionButtons) actionButtons.style.display = 'none';
                        clearOrderId();
                        lastOrderId = null;
                        showNotification('info', 'Status Berubah', 'Pesanan Anda telah selesai. Terima kasih!', true);
                    } else if (data.newStatus === 'PENJEMPUTAN' || data.newStatus === 'PENGANTARAN') {
                        if (actionButtons) actionButtons.style.display = 'block';
                        if (cancelBtn) cancelBtn.style.display = 'none';
                        showNotification('info', 'Status Berubah', 'Pesanan Anda sedang dalam proses perjalanan.', true);
                    }
                }
            }
            localStorage.removeItem('traphel_status_update');
        } catch(e) {}
    }
}, 3000);

// ============================================
// CEK PESANAN SAAT LOAD HALAMAN
// ============================================
async function checkOnLoad() {
    const saved = getOrderId();
    if (saved) {
        lastOrderId = saved;
        const status = await checkStatus(saved);
        if (status === 'SELESAI') {
            clearOrderId();
            lastOrderId = null;
            if (actionButtons) actionButtons.style.display = 'none';
        } else if (status === 'PENJEMPUTAN' || status === 'PENGANTARAN') {
            if (actionButtons) actionButtons.style.display = 'block';
            if (cancelBtn) cancelBtn.style.display = 'none';
            showNotification('info', 'Pesanan Aktif', `ID Order: ${saved}\nPesanan Anda sedang dalam proses perjalanan.`, true, 5000);
        } else if (status === 'PENDING') {
            if (actionButtons) actionButtons.style.display = 'block';
            showNotification('info', 'Pesanan Aktif', `ID Order: ${saved}\nPesanan Anda sedang menunggu konfirmasi.`, true, 5000);
        }
    } else {
        if (actionButtons) actionButtons.style.display = 'none';
    }
}

// ============================================
// AUTO-FORMAT WHATSAPP
// ============================================
const waInput = document.getElementById('wa');
if (waInput) {
    waInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '').slice(0, 13);
    });
}

// ============================================
// SET MINIMUM DATE
// ============================================
const now = new Date();
const minDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}T${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
const jadwal = document.getElementById('jadwal');
if (jadwal) jadwal.min = minDate;

// ============================================
// INIT
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    checkOnLoad();
    console.log('Form-order.js siap!');
});