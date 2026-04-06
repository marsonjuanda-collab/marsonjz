

const routesData = {
    // ===== SUMATRA =====
    'Medan-Bukit Tinggi': { from: 'Medan', to: 'Bukit Tinggi', region: 'sumatra', price: 240000 },
    'Pekanbaru-Padang': { from: 'Pekanbaru', to: 'Padang', region: 'sumatra', price: 220000 },
    'Palembang-Lampung': { from: 'Palembang', to: 'Lampung', region: 'sumatra', price: 200000 },
    'Banda Aceh-Medan': { from: 'Banda Aceh', to: 'Medan', region: 'sumatra', price: 180000 },
    'Padang-Pekanbaru': { from: 'Padang', to: 'Pekanbaru', region: 'sumatra', price: 220000 },
    'Jambi-Palembang': { from: 'Jambi', to: 'Palembang', region: 'sumatra', price: 190000 },
    
    // ===== JAWA =====
    'Jakarta-Bandung': { from: 'Jakarta', to: 'Bandung', region: 'jawa', price: 200000 },
    'Jakarta-Depok': { from: 'Jakarta', to: 'Depok', region: 'jawa', price: 150000 },
    'Bandung-Cirebon': { from: 'Bandung', to: 'Cirebon', region: 'jawa', price: 170000 },
    'Surabaya-Malang': { from: 'Surabaya', to: 'Malang', region: 'jawa', price: 160000 },
    'Semarang-Yogyakarta': { from: 'Semarang', to: 'Yogyakarta', region: 'jawa', price: 150000 },
    'Yogyakarta-Surakarta': { from: 'Yogyakarta', to: 'Surakarta', region: 'jawa', price: 120000 },
    'Jakarta-Bogor': { from: 'Jakarta', to: 'Bogor', region: 'jawa', price: 140000 },
    'Surabaya-Semarang': { from: 'Surabaya', to: 'Semarang', region: 'jawa', price: 250000 },
    
    // ===== KALIMANTAN =====
    'Palangka Raya-Buntok': { from: 'Palangka Raya', to: 'Buntok', region: 'kalimantan', price: 250000 },
    'Balikpapan-Samarinda': { from: 'Balikpapan', to: 'Samarinda', region: 'kalimantan', price: 180000 },
    'Banjarmasin-Palangka Raya': { from: 'Banjarmasin', to: 'Palangka Raya', region: 'kalimantan', price: 230000 },
    'Pontianak-Ketapang': { from: 'Pontianak', to: 'Ketapang', region: 'kalimantan', price: 280000 },
    'Samarinda-Bontang': { from: 'Samarinda', to: 'Bontang', region: 'kalimantan', price: 160000 },
    'Tarakan-Nunukan': { from: 'Tarakan', to: 'Nunukan', region: 'kalimantan', price: 300000 }
};




// Box card modal rute

    const routes = [
        // ===== SUMATRA =====
        { region: "sumatra", from: "Medan", to: "Bukit Tinggi", price: 240000, time: "5-6 Jam", distance: "250 km" },
        { region: "sumatra", from: "Pekanbaru", to: "Padang", price: 220000, time: "6-7 Jam", distance: "320 km" },
        { region: "sumatra", from: "Palembang", to: "Lampung", price: 200000, time: "5-6 Jam", distance: "280 km" },
        { region: "sumatra", from: "Banda Aceh", to: "Medan", price: 180000, time: "5-6 Jam", distance: "260 km" },
        { region: "sumatra", from: "Padang", to: "Pekanbaru", price: 220000, time: "6-7 Jam", distance: "320 km" },
        { region: "sumatra", from: "Jambi", to: "Palembang", price: 190000, time: "4-5 Jam", distance: "200 km" },
        
        // ===== JAWA =====
        { region: "jawa", from: "Jakarta", to: "Bandung", price: 200000, time: "2-3 Jam", distance: "150 km" },
        { region: "jawa", from: "Jakarta", to: "Depok", price: 150000, time: "1-2 Jam", distance: "50 km" },
        { region: "jawa", from: "Bandung", to: "Cirebon", price: 170000, time: "2-2.5 Jam", distance: "130 km" },
        { region: "jawa", from: "Surabaya", to: "Malang", price: 160000, time: "1.5-2 Jam", distance: "90 km" },
        { region: "jawa", from: "Semarang", to: "Yogyakarta", price: 150000, time: "2-2.5 Jam", distance: "120 km" },
        { region: "jawa", from: "Yogyakarta", to: "Surakarta", price: 120000, time: "1-1.5 Jam", distance: "65 km" },
        { region: "jawa", from: "Jakarta", to: "Bogor", price: 140000, time: "1-2 Jam", distance: "60 km" },
        { region: "jawa", from: "Surabaya", to: "Semarang", price: 250000, time: "4-5 Jam", distance: "330 km" },
        
        // ===== KALIMANTAN =====
        { region: "kalimantan", from: "Palangka Raya", to: "Buntok", price: 250000, time: "4-5 Jam", distance: "180 km" },
        { region: "kalimantan", from: "Balikpapan", to: "Samarinda", price: 180000, time: "2-3 Jam", distance: "120 km" },
        { region: "kalimantan", from: "Banjarmasin", to: "Palangka Raya", price: 230000, time: "5-6 Jam", distance: "280 km" },
        { region: "kalimantan", from: "Pontianak", to: "Ketapang", price: 280000, time: "6-7 Jam", distance: "350 km" },
        { region: "kalimantan", from: "Samarinda", to: "Bontang", price: 160000, time: "2-3 Jam", distance: "130 km" },
        { region: "kalimantan", from: "Tarakan", to: "Nunukan", price: 300000, time: "5-6 Jam", distance: "200 km" },
    ];