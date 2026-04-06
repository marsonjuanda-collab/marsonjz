
function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
}

function getRegionClass(region) {
    switch(region) {
        case 'sumatra': return 'region-sumatra';
        case 'jawa': return 'region-jawa';
        case 'kalimantan': return 'region-kalimantan';
        default: return '';
    }
}

function getRegionName(region) {
    switch(region) {
        case 'sumatra': return 'Sumatra';
        case 'jawa': return 'Jawa';
        case 'kalimantan': return 'Kalimantan';
        default: return '';
    }
}

function renderRoutes(filter) {
    const grid = document.getElementById('ruteGrid');
    if (!grid) return;
    
    let filtered = routes;
    if (filter !== 'all') filtered = routes.filter(r => r.region === filter);
    
    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-12 text-center py-5"><i class="bi bi-map" style="font-size: 3rem; color: var(--text-muted);"></i><p class="mt-3" style="color: var(--text-muted);">Belum ada rute tersedia</p></div>`;
        return;
    }
    
    grid.innerHTML = filtered.map(route => `
        <div class="col-lg-4 col-md-6 col-12">
            <div class="rute-card-page">
                <div class="region-badge ${getRegionClass(route.region)}">${getRegionName(route.region)}</div>
                <div class="rute-card-header">
                    <h3><i class="bi bi-bus-front"></i> Traphel Travel</h3>
                </div>
                <div class="rute-card-body">
                    <div class="rute-route">
                        <i class="bi bi-geo-alt-fill"></i> ${route.from} 
                        <i class="bi bi-arrow-right"></i> 
                        <i class="bi bi-geo-alt-fill"></i> ${route.to}
                    </div>
                    <div class="rute-details">
                        <div class="rute-detail-item">
                            <span class="detail-label"><i class="bi bi-cash"></i> Harga</span>
                            <span class="detail-value price">${formatRupiah(route.price)} / org</span>
                        </div>
                        <div class="rute-detail-item">
                            <span class="detail-label"><i class="bi bi-clock"></i> Estimasi Perjalanan</span>
                            <span class="detail-value">${route.time}</span>
                        </div>
                        <div class="rute-detail-item">
                            <span class="detail-label"><i class="bi bi-rulers"></i> Jarak Tempuh</span>
                            <span class="detail-value">${route.distance}</span>
                        </div>
                    </div>
                    <div class="rute-footer">
                        <a href="index.html#bookingForm" class="btn-order-now">Pesan Sekarang</a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function getFilterFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    let filter = urlParams.get('filter');
    if (filter === 'sumatra' || filter === 'jawa' || filter === 'kalimantan') return filter;
    return 'all';
}

function activateFilterButton(filter) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const btnFilter = btn.getAttribute('data-filter');
        if (btnFilter === filter) btn.classList.add('active');
        else btn.classList.remove('active');
    });
}

function updateHeroBadge(filter) {
    const badge = document.getElementById('activeRegionBadge');
    if (!badge) return;
    if (filter === 'sumatra') badge.innerHTML = '<i class="bi bi-tree-fill"></i> Rute Sumatra';
    else if (filter === 'jawa') badge.innerHTML = '<i class="bi bi-building"></i> Rute Jawa';
    else if (filter === 'kalimantan') badge.innerHTML = '<i class="bi bi-water"></i> Rute Kalimantan';
    else badge.innerHTML = '<i class="bi bi-map"></i> Rute & Harga';
}

function setupFilterButtons() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            const url = new URL(window.location.href);
            if (filter === 'all') url.searchParams.delete('filter');
            else url.searchParams.set('filter', filter);
            window.history.pushState({}, '', url);
            renderRoutes(filter);
            activateFilterButton(filter);
            updateHeroBadge(filter);
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const filter = getFilterFromUrl();
    renderRoutes(filter);
    activateFilterButton(filter);
    updateHeroBadge(filter);
    setupFilterButtons();

});