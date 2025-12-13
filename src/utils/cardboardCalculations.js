// src/utils/cardboardCalculations.js

/**
 * Helper function untuk menghitung semua metrics cardboard
 * berdasarkan data Mastercard dan Flute
 * 
 * @param {Object} mastercard - Data mastercard dengan relasi flute & typeBox
 * @returns {Object} - Semua nilai hasil perhitungan
 */
export function calculateCardboardMetrics(mastercard) {
  // Guard clause: jika mastercard tidak ada
  if (!mastercard) {
    return getDefaultMetrics();
  }

  // ========================================
  // 1. AMBIL DATA DARI MASTERCARD
  // ========================================
  const P = mastercard.panjang || 0;  // Panjang (mm)
  const L = mastercard.lebar || 0;    // Lebar (mm)
  const T = mastercard.tinggi || 0;   // Tinggi (mm)
  
  // ========================================
  // 2. AMBIL DATA DARI FLUTE (RELASI)
  // ========================================
  const flute = mastercard.flute || {};
  const Joint = flute.joint || 0;
  const P1 = flute.p1 || 0;
  const L1 = flute.l1 || 0;
  const P2 = flute.p2 || 0;
  const L2 = flute.l2 || 0;
  const TinggiFlute = flute.tinggi || 0;  // Rename untuk avoid conflict
  const Plap = flute.plap || 0;
  
  // ========================================
  // 3. AMBIL DATA TYPE BOX (OPTIONAL)
  // ========================================
  const typeBox = mastercard.typeBox || {};
  const typeBoxCode = typeBox.code || '-';
  const kodeFlute = flute.kode_flute || '-';
  
  // ========================================
  // 4. HITUNG NILAI KALKULASI
  // ========================================
  
  // 4.1 - Hitung P1, L1, P2, L2 (ditambah dengan P dan L dari mastercard)
  const P1_calc = P + P1;
  const L1_calc = L + L1;
  const P2_calc = P + P2;
  const L2_calc = L + L2;
  
  // 4.2 - Hitung Panjang Sheet Pola
  const panjangSheetPola = Joint + P1_calc + L1_calc + P2_calc + L2_calc;
  
  // 4.3 - Hitung Titik Potong
  const titikPotong1 = (L / 2) + Plap;
  const titikPotong2 = T + T;  // atau T * 2
  const titikPotong3 = (L / 2) + Plap;
  
  // 4.4 - Hitung Lebar Sheet Pola
  const lebarSheetPola = titikPotong1 + titikPotong2 + titikPotong3;
  
  // ========================================
  // 5. FORMAT UNTUK DISPLAY
  // ========================================
  
  // Format UKURAN SHEET NETTO: "Panjang X Lebar"
  const ukuranSheetNetto = `${Math.round(panjangSheetPola)} X ${Math.round(lebarSheetPola)}`;
  
  // Format SCORER: "TP1/TP2/TP3"
  const scorer = `${Math.round(titikPotong1)}/${Math.round(titikPotong2)}/${Math.round(titikPotong3)}`;
  
  // ========================================
  // 6. RETURN SEMUA NILAI
  // ========================================
  return {
    // Data original
    panjang: P,
    lebar: L,
    tinggi: T,
    typeBoxCode,
    kodeFlute,
    
    // Data dari flute
    joint: Joint,
    p1_original: P1,
    l1_original: L1,
    p2_original: P2,
    l2_original: L2,
    tinggiFlute: TinggiFlute,
    plap: Plap,
    
    // Hasil kalkulasi
    p1: P1_calc,
    l1: L1_calc,
    p2: P2_calc,
    l2: L2_calc,
    
    // Sheet & Titik Potong
    panjangSheetPola: Math.round(panjangSheetPola),
    lebarSheetPola: Math.round(lebarSheetPola),
    titikPotong1: Math.round(titikPotong1),
    titikPotong2: Math.round(titikPotong2),
    titikPotong3: Math.round(titikPotong3),
    
    // Format untuk display
    ukuranSheetNetto,
    scorer,
    
    // Flag untuk debugging
    hasFlute: !!mastercard.flute,
    hasTypeBox: !!mastercard.typeBox
  };
}

/**
 * Helper function untuk return default metrics
 * jika mastercard tidak ada atau invalid
 */
function getDefaultMetrics() {
  return {
    panjang: 0,
    lebar: 0,
    tinggi: 0,
    typeBoxCode: '-',
    kodeFlute: '-',
    joint: 0,
    p1_original: 0,
    l1_original: 0,
    p2_original: 0,
    l2_original: 0,
    tinggiFlute: 0,
    plap: 0,
    p1: 0,
    l1: 0,
    p2: 0,
    l2: 0,
    panjangSheetPola: 0,
    lebarSheetPola: 0,
    titikPotong1: 0,
    titikPotong2: 0,
    titikPotong3: 0,
    ukuranSheetNetto: '0 X 0',
    scorer: '0/0/0',
    hasFlute: false,
    hasTypeBox: false
  };
}

/**
 * Helper function untuk debug - print semua nilai
 * Gunakan di console untuk debugging
 */
export function debugCardboardMetrics(mastercard) {
  const metrics = calculateCardboardMetrics(mastercard);
  
  console.group('🔍 Cardboard Metrics Debug');
  console.log('📦 Data Original:');
  console.table({
    'Panjang (P)': metrics.panjang,
    'Lebar (L)': metrics.lebar,
    'Tinggi (T)': metrics.tinggi,
    'Type Box': metrics.typeBoxCode,
    'Kode Flute': metrics.kodeFlute
  });
  
  console.log('🔧 Data Flute:');
  console.table({
    'Joint': metrics.joint,
    'P1 (original)': metrics.p1_original,
    'L1 (original)': metrics.l1_original,
    'P2 (original)': metrics.p2_original,
    'L2 (original)': metrics.l2_original,
    'Tinggi': metrics.tinggiFlute,
    'Plap': metrics.plap
  });
  
  console.log('📐 Hasil Kalkulasi:');
  console.table({
    'P1 (P + P1)': metrics.p1,
    'L1 (L + L1)': metrics.l1,
    'P2 (P + P2)': metrics.p2,
    'L2 (L + L2)': metrics.l2,
    'Panjang Sheet Pola': metrics.panjangSheetPola,
    'Lebar Sheet Pola': metrics.lebarSheetPola
  });
  
  console.log('🎯 Titik Potong:');
  console.table({
    'Titik Potong 1': metrics.titikPotong1,
    'Titik Potong 2': metrics.titikPotong2,
    'Titik Potong 3': metrics.titikPotong3
  });
  
  console.log('📄 Format Display:');
  console.table({
    'UKURAN SHEET NETTO': metrics.ukuranSheetNetto,
    'SCORER': metrics.scorer
  });
  
  console.log('✅ Has Flute:', metrics.hasFlute);
  console.log('✅ Has TypeBox:', metrics.hasTypeBox);
  console.groupEnd();
  
  return metrics;
}