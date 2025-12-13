// src/pages/PrintMCBoxPage.jsx
import { useState, useEffect } from "react";
import { getOrders } from "../services/orderServices";
import { calculateCardboardMetrics } from "../utils/cardboardCalculations";
import "./PrintMCBox.css";

// -----------------------------------------------------------------
// Helper 1: Celah Lipat
// -----------------------------------------------------------------
const FoldGap = ({ heightClass, isBody = false, label = null }) => {
  return (
    <div className={`${heightClass} w-3 relative`}>
      {/* Garis lipat putus-putus - hanya muncul di body */}
      {isBody && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-px border-l border-dashed border-gray-600" />
      )}
      {/* Label jika ada */}
      {label && (
        <span 
          className="absolute top-1/2 left-1/2 text-xs text-gray-600 bg-white px-1"
          style={{ 
            transform: 'translate(-50%, -50%)',
            writingMode: 'vertical-rl',
            zIndex: 20
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};

// -----------------------------------------------------------------
// Helper 2: Garis Dimensi
// -----------------------------------------------------------------
const DimensionLine = ({ text, direction, className }) => {
  const isVertical = direction === "vertical";
  
  const textClass = isVertical 
    ? "absolute -left-1 -translate-x-full pr-2 top-1/2 -translate-y-1/2" 
    : "absolute -top-3 -translate-y-full left-1/2 -translate-x-1/2 pb-2";
  
  const label = (text === "Tinggi (T)" || text === "Lebar Sheet Pola" || text.includes("Tinggi") || text.includes("Lebar Sheet")) ? (
    <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>{text}</span>
  ) : (
    <span>{text}</span>
  );

  return (
    <div className={`absolute ${className} flex items-center justify-center`}>
      {/* Garis Utama */}
      <div className={isVertical ? "w-px h-full bg-black" : "h-px w-full bg-black"} />
      {/* Topi Awal (T-line) */}
      <div className={`absolute ${isVertical ? "top-0 h-px w-3" : "left-0 w-px h-3"} bg-black`} />
      {/* Topi Akhir (T-line) */}
      <div className={`absolute ${isVertical ? "bottom-0 h-px w-3" : "right-0 w-px h-3"} bg-black`} />
      {/* Teks Label */}
      <span className={`${textClass} text-sm text-black font-medium`}>
        {label}
      </span>
    </div>
  );
};

// -----------------------------------------------------------------
// Komponen Box Diagram V3
// -----------------------------------------------------------------
// -----------------------------------------------------------------
// Komponen Box Diagram V3 - FULLY CORRECTED VERSION
// Menampilkan nilai HASIL KALKULASI dari metrics
// -----------------------------------------------------------------
const BoxDiagramV3 = ({ panjang = 0, lebar = 0, tinggi = 0, metrics = null }) => {
  // Variabel Ukuran Visual (untuk styling saja)
  const wP = "w-48"; // Lebar Panel Panjang (P)
  const wL = "w-32"; // Lebar Panel Lebar (L)
  const hT = "h-64"; // Tinggi Panel (T)
  const hFlap = "h-24"; // Tinggi Flap
  const wJoint = "w-12"; // Lebar panel sambungan (Joint)

  // ✅ SHEET POLA: Gunakan metrics jika tersedia
  const panjangSheetPola = metrics?.panjangSheetPola || ((panjang * 2) + (lebar * 2));
  const lebarSheetPola = metrics?.lebarSheetPola || (tinggi + lebar);
  
  // ✅ DISPLAY VALUES: Gunakan nilai kalkulasi dari metrics
  const displayP1 = metrics?.p1 || panjang;
  const displayL1 = metrics?.l1 || lebar;
  const displayP2 = metrics?.p2 || panjang;
  const displayL2 = metrics?.l2 || lebar;
  const displayFlap = metrics?.titikPotong1 || Math.round(lebar / 2);
  const displayJoint = metrics?.joint || 0;

  return (
    <div className="p-20 bg-white flex justify-center text-black">
      <div className="relative">
        {/* === SKETSA DIE-CUT === */}
        <div className="inline-flex flex-col">
          {/* BAGIAN 1: FLAP ATAS */}
          <div className="flex relative">
            <div className={`${wJoint}`} />
            <FoldGap heightClass={hFlap} isBody={false} />
            {/* Flap Atas 1 - P1 (kosong) */}
            <div className={`${wP} ${hFlap} border-t border-l border-r border-black flex items-center justify-center`}>
              <span className="text-xs text-gray-400"></span>
            </div>
            <FoldGap heightClass={hFlap} isBody={false} />
            {/* Flap Atas 2 - L1 (kosong) */}
            <div className={`${wL} ${hFlap} border-t border-l border-r border-black flex items-center justify-center`}>
              <span className="text-xs text-gray-400"></span>
            </div>
            <FoldGap heightClass={hFlap} isBody={false} />
            {/* Flap Atas 3 - P2 (kosong) */}
            <div className={`${wP} ${hFlap} border-t border-l border-r border-black flex items-center justify-center`}>
              <span className="text-xs text-gray-400"></span>
            </div>
            <FoldGap heightClass={hFlap} isBody={false} />
            {/* Flap Atas 4 - L2 (kosong) */}
            <div className={`${wL} ${hFlap} border-t border-l border-r border-black flex items-center justify-center`}>
              <span className="text-xs text-gray-400"></span>
            </div>
            {/* Garis putus-putus titik potong 1 */}
            <div className="absolute bottom-0 left-[calc(3rem+0.75rem)] right-0 h-px border-b border-dashed border-gray-600" />
            <span className="absolute bottom-0 right-9 -translate-y-1/2 bg-white px-2 text-xs text-gray-600">
              titik potong 1: {metrics?.titikPotong1 || displayFlap}mm
            </span>
          </div>

          {/* BAGIAN 2: PANEL UTAMA (BODY) */}
          <div className="flex">
            {/* Panel Joint */}
            <div className={`${wJoint} ${hT} border-l border-t border-b border-black relative flex items-center justify-center`}>
              <span className="text-gray-500 font-bold text-sm" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                Joint
              </span>
            </div>
            <FoldGap heightClass={hT} isBody={true} />
            {/* Panel P1 */}
            <div className={`${wP} ${hT} border-t border-b border-black relative flex flex-col items-center justify-center`}>
              <span className="text-4xl text-gray-500 font-bold">P1</span>
              <span className="text-lg text-gray-600 mt-2">{displayP1}</span>
            </div>
            <FoldGap heightClass={hT} isBody={true} />
            {/* Panel L1 */}
            <div className={`${wL} ${hT} border-t border-b border-black relative flex flex-col items-center justify-center`}>
              <span className="text-4xl text-gray-500 font-bold">L1</span>
              <span className="text-lg text-gray-600 mt-2">{displayL1}</span>
            </div>
            <FoldGap heightClass={hT} isBody={true} />
            {/* Panel P2 */}
            <div className={`${wP} ${hT} border-t border-b border-black relative flex flex-col items-center justify-center`}>
              <span className="text-4xl text-gray-500 font-bold">P2</span>
              <span className="text-lg text-gray-600 mt-2">{displayP2}</span>
            </div>
            <FoldGap heightClass={hT} isBody={true} label={`Titik Potong 2: ${metrics?.titikPotong2 || (tinggi * 2)}`} />
            {/* Panel L2 */}
            <div className={`${wL} ${hT} border-t border-b border-r border-black relative flex flex-col items-center justify-center`}>
              <span className="text-4xl text-gray-500 font-bold">L2</span>
              <span className="text-lg text-gray-600 mt-2">{displayL2}</span>
            </div>
          </div>

          {/* BAGIAN 3: FLAP BAWAH */}
          <div className="flex relative">
            <div className={`${wJoint}`} />
            <FoldGap heightClass={hFlap} isBody={false} />
            {/* Flap Bawah 1 - P1 (kosong) */}
            <div className={`${wP} ${hFlap} border-b border-l border-r border-black flex items-center justify-center`}>
              <span className="text-xs text-gray-400"></span>
            </div>
            <FoldGap heightClass={hFlap} isBody={false} />
            {/* Flap Bawah 2 - L1 (kosong) */}
            <div className={`${wL} ${hFlap} border-b border-l border-r border-black flex items-center justify-center`}>
              <span className="text-xs text-gray-400"></span>
            </div>
            <FoldGap heightClass={hFlap} isBody={false} />
            {/* Flap Bawah 3 - P2 (kosong) */}
            <div className={`${wP} ${hFlap} border-b border-l border-r border-black flex items-center justify-center`}>
              <span className="text-xs text-gray-400"></span>
            </div>
            <FoldGap heightClass={hFlap} isBody={false} />
            {/* Flap Bawah 4 - L2 (kosong) */}
            <div className={`${wL} ${hFlap} border-b border-l border-r border-black flex items-center justify-center`}>
              <span className="text-xs text-gray-400"></span>
            </div>
            {/* Garis putus-putus titik potong 3 */}
            <div className="absolute top-0 left-[calc(3rem+0.75rem)] right-0 h-px border-t border-dashed border-gray-600" />
            <span className="absolute top-3 right-9 -translate-y-1/2 bg-white px-2 text-xs text-gray-600">
              titik potong 3: {metrics?.titikPotong3 || displayFlap}mm
            </span>
          </div>
        </div>
        
        {/* === GARIS DIMENSI (ABSOLUTE) === */}
        {/* Dimensi Vertikal */}
        <DimensionLine 
          text={`Tinggi (T): ${tinggi}mm`} 
          direction="vertical" 
          className="left-[-4rem] top-[6rem] h-64" 
        />
        
        {/* Dimensi Horizontal */}
        <DimensionLine 
          text={`Joint: ${displayJoint}mm`} 
          direction="horizontal" 
          className="bottom-[-3rem] left-0 w-12" 
        />
        <DimensionLine 
          text={`P: ${displayP1}mm`} 
          direction="horizontal" 
          className="top-[-2rem] left-[calc(3rem+0.75rem)] w-48" 
        />
        <DimensionLine 
          text={`L: ${displayL1}mm`} 
          direction="horizontal" 
          className="top-[-2rem] left-[calc(3rem+0.75rem+12rem+0.75rem)] w-32" 
        />
        <DimensionLine 
          text={`P: ${displayP2}mm`} 
          direction="horizontal" 
          className="top-[-2rem] left-[calc(3rem+0.75rem+12rem+0.75rem+8rem+0.75rem)] w-48" 
        />
        <DimensionLine 
          text={`L: ${displayL2}mm`} 
          direction="horizontal" 
          className="top-[-2rem] left-[calc(3rem+0.75rem+12rem+0.75rem+8rem+0.75rem+12rem+0.75rem)] w-32" 
        />
        
        {/* Dimensi Panjang Sheet Pola (bawah) */}
        <DimensionLine 
          text={`Panjang Sheet Pola: ${panjangSheetPola}mm`} 
          direction="horizontal" 
          className="bottom-[-5rem] left-0 w-[calc(3rem+0.75rem+12rem+0.75rem+8rem+0.75rem+12rem+0.75rem+8rem)]" 
        />
        
        {/* Dimensi Lebar Sheet Pola (kanan) */}
        <DimensionLine 
          text={`Lebar Sheet Pola: ${lebarSheetPola}mm`} 
          direction="vertical" 
          className="right-[-4rem] top-0 h-[calc(6rem+16rem+6rem)]" 
        />
      </div>
    </div>
  );
};
export default function PrintMCBoxPage() {
  const token = localStorage.getItem("token");
  const [orders, setOrders] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

useEffect(() => {
  fetchAllOrders();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

  // Set initial index based on defaultPrintNoPo from localStorage
  useEffect(() => {
    if (orders.length > 0) {
      const defaultNoPo = localStorage.getItem('defaultPrintNoPo');
      if (defaultNoPo) {
        const index = orders.findIndex(order => order.no_po === defaultNoPo);
        if (index !== -1) {
          setCurrentIndex(index);
        }
      }
    }
  }, [orders]);

  const fetchAllOrders = async () => {
    try {
      setLoading(true);
      const response = await getOrders(token, { page: 1, limit: 1000, search: "" });
      console.log("📦 Orders data:", response.items);
      setOrders(response.items || []);
      setError(null);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < orders.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleOrderSelect = (event) => {
    const selectedNoPo = event.target.value;
    const index = orders.findIndex(order => order.no_po === selectedNoPo);
    if (index !== -1) {
      setCurrentIndex(index);
    }
  };

  // ✅ NEW: Helper function untuk detail paper spec dengan relasi lengkap
  const formatPaperSpecDetail = (innerPaper, mediumPaper, outerPaper) => {
    return {
      inner: innerPaper ? `${innerPaper.code || innerPaper.name || '-'}` : '-',
      medium: mediumPaper ? `${mediumPaper.code || mediumPaper.name || '-'}` : '-',
      outer: outerPaper ? `${outerPaper.code || outerPaper.name || '-'}` : '-',
      hasData: innerPaper || mediumPaper || outerPaper
    };
  };

  // ✅ NEW: Helper function untuk determine checklist state dari mastercard data
  const getChecklistState = (mc) => {
    const checklist = {
      stitching: false,
      lem: false,
      lepas: false,
      taliRafia: false,
      strappingBand: false,
      lepasTir: false
    };

    if (!mc) return checklist;

    // Parse dari joint_type
    const jointType = (mc.joint_type || '').toLowerCase();
    if (jointType.includes('stitch')) checklist.stitching = true;
    if (jointType.includes('lem') || jointType.includes('glue')) checklist.lem = true;
    if (jointType.includes('lepas')) checklist.lepas = true;

    // Parse dari type_packing
    const typePacking = (mc.type_packing || '').toLowerCase();
    if (typePacking.includes('rafia') || typePacking.includes('tali')) checklist.taliRafia = true;
    if (typePacking.includes('strapping') || typePacking.includes('band')) checklist.strappingBand = true;
    if (typePacking.includes('lepas') || typePacking.includes('tir')) checklist.lepasTir = true;

    return checklist;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          <p className="mt-4 text-gray-600">Memuat data orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700">Error: {error}</p>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="p-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-700">Tidak ada data order untuk dicetak</p>
        </div>
      </div>
    );
  }

  const currentOrder = orders[currentIndex];
  const mc = currentOrder?.mastercard;
  const checklistState = getChecklistState(mc);
  const metrics = calculateCardboardMetrics(mc);

  return (
    <div className="print-container">
      {/* Dropdown Navigation - Top Left */}
      <div className="no-print bg-white shadow-md p-4 mb-4 sticky top-0 z-10">
        <div className="flex items-center gap-2 max-w-7xl mx-auto">
          <label htmlFor="order-select" className="text-sm font-medium text-gray-700">
            Pilih Order:
          </label>
          <select
            id="order-select"
            value={currentOrder?.no_po || ''}
            onChange={handleOrderSelect}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            {orders.map((order) => (
              <option key={order.id} value={order.no_po}>
                {order.no_po} - {order.mastercard?.customer?.name || 'N/A'} - {order.mastercard?.nama_barang || 'N/A'}
              </option>
            ))}
          </select>
          <span className="ml-4 text-sm text-gray-600">
            Order {currentIndex + 1} of {orders.length}
          </span>
        </div>
      </div>

      {/* Floating Action Buttons - Right Center */}
      <div className="no-print fixed right-6 top-1/2 transform -translate-y-1/2 z-20 flex flex-col gap-3">
        {/* Print Button */}
        <button
          onClick={handlePrint}
          className="w-24 h-24 bg-gray-400 text-white rounded-2xl hover:bg-gray-500 shadow-lg flex items-center justify-center text-xl font-semibold transition-all"
          title="Print"
        >
          Print
        </button>
        
        {/* Previous Button */}
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="w-24 h-24 bg-gray-400 text-white rounded-2xl hover:bg-gray-500 disabled:opacity-30 disabled:cursor-not-allowed shadow-lg flex items-center justify-center transition-all"
          title="Previous Order"
        >
          <svg 
            className="w-12 h-12" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={3} 
              d="M5 15l7-7 7 7" 
            />
          </svg>
        </button>
        
        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={currentIndex === orders.length - 1}
          className="w-24 h-24 bg-gray-400 text-white rounded-2xl hover:bg-gray-500 disabled:opacity-30 disabled:cursor-not-allowed shadow-lg flex items-center justify-center transition-all"
          title="Next Order"
        >
          <svg 
            className="w-12 h-12" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={3} 
              d="M19 9l-7 7-7-7" 
            />
          </svg>
        </button>
      </div>


      {/* Print Template */}
      <div className="print-page">
        {/* Header */}
        <div className="header-section">
          <div className="header-left">
            <span className="label">NO FILM :</span>
          </div>
          <div className="header-right">
            <span className="label">NO. MC</span>
            <span className="value-large">{currentOrder?.no_mc || "-"}</span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="main-grid">
          {/* Left Column */}
          <div className="left-column">
            {/* Customer Info */}
            <div className="info-row">
              <span className="label">CUSTOMER</span>
              <span className="separator">:</span>
              <span className="value">{mc?.customer?.name || "-"}</span>
            </div>
            <div className="info-row">
              <span className="label">NAMA BARANG</span>
              <span className="separator">:</span>
              <span className="value">{mc?.nama_barang || "-"}</span>
            </div>
            <div className="info-row">
              <span className="label">TYPE BOX</span>
              <span className="separator">:</span>
              <span className="value">{mc?.typeBox?.code || "-"}</span>
            </div>
            <div className="info-row">
              <span className="label">FLUTE & SUBSTANCE</span>
              <span className="separator">:</span>
              <span className="value">{mc?.flute?.kode_flute || "-"}</span>
            </div>

            {/* Ukuran */}
            <div className="info-row">
              <span className="label">UKURAN DALAM</span>
              <span className="separator">:</span>
              <span className="value">
                {mc?.panjang || 0} × {mc?.lebar || 0} × {mc?.tinggi || 0} mm
              </span>
            </div>
            <div className="info-row">
              <span className="label">UKURAN SHEET NETTO</span>
              <span className="separator">:</span>
              <span className="value">{metrics.ukuranSheetNetto}</span>
            </div>
            <div className="info-row">
            <span className="label">SCORER</span>
            <span className="separator">:</span>
            <span className="value">{metrics.scorer}</span>
          </div>
            <div className="info-row">
              <span className="label">UK. PESAN SHEET</span>
              <span className="separator">:</span>
              <div className="ukuran-grid">
                <span>P</span>
                <span className="value-box">-</span>
                <span>X</span>
                <span>L</span>
                <span className="value-box">-</span>
              </div>
            </div>

            {/* ✅ IMPROVED: Layer/Pad/Partisi Section dengan Table Layout */}
            <div className="optional-data-section">
              <h3 className="optional-data-title">KOMPONEN TAMBAHAN</h3>
              
              {/* LAYERS */}
              {mc?.layers && mc.layers.length > 0 && (
                <div className="component-table">
                  <div className="component-table-header">
                    <div className="col-component">LAYER</div>
                    <div className="col-ukuran">UKURAN</div>
                    <div className="col-flute">FLUTE</div>
                    <div className="col-qty">QTY</div>
                  </div>
                  {mc.layers.map((layer, index) => {
                    const paperSpec = formatPaperSpecDetail(layer.innerPaper, layer.mediumPaper, layer.outerPaper);
                    return (
                      <div key={`layer-${index}`} className="component-table-row-wrapper">
                        <div className="component-table-row">
                          <div className="col-component">Layer {index + 1}</div>
                          <div className="col-ukuran">{layer.ukuran || "-"}</div>
                          <div className="col-flute">{layer.flute?.kode_flute || "-"}</div>
                          <div className="col-qty">{layer.qty || "-"}</div>
                        </div>
                        {paperSpec.hasData && (
                          <div className="component-table-row-detail">
                            <div className="paper-spec-label">Paper Spec</div>
                            <div className="paper-spec-content">
                              Inner: {paperSpec.inner} | Medium: {paperSpec.medium} | Outer: {paperSpec.outer}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* PADS */}
              {mc?.pads && mc.pads.length > 0 && (
                <div className="component-table">
                  <div className="component-table-header">
                    <div className="col-component">PAD</div>
                    <div className="col-ukuran">UKURAN</div>
                    <div className="col-flute">FLUTE</div>
                    <div className="col-qty">QTY</div>
                  </div>
                  {mc.pads.map((pad, index) => {
                    const paperSpec = formatPaperSpecDetail(pad.innerPaper, pad.mediumPaper, pad.outerPaper);
                    return (
                      <div key={`pad-${index}`} className="component-table-row-wrapper">
                        <div className="component-table-row">
                          <div className="col-component">Pad {index + 1}</div>
                          <div className="col-ukuran">{pad.ukuran || "-"}</div>
                          <div className="col-flute">{pad.flute?.kode_flute || "-"}</div>
                          <div className="col-qty">{pad.qty || "-"}</div>
                        </div>
                        {paperSpec.hasData && (
                          <div className="component-table-row-detail">
                            <div className="paper-spec-label">Paper Spec</div>
                            <div className="paper-spec-content">
                              Inner: {paperSpec.inner} | Medium: {paperSpec.medium} | Outer: {paperSpec.outer}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* PARTISI PANJANG */}
              {mc?.partisiPanjang && mc.partisiPanjang.length > 0 && (
                <div className="component-table">
                  <div className="component-table-header">
                    <div className="col-component">PARTISI PANJANG</div>
                    <div className="col-ukuran">UKURAN</div>
                    <div className="col-flute">FLUTE</div>
                    <div className="col-lubang">LUBANG</div>
                    <div className="col-qty">QTY</div>
                  </div>
                  {mc.partisiPanjang.map((partisi, index) => {
                    const paperSpec = formatPaperSpecDetail(partisi.innerPaper, partisi.mediumPaper, partisi.outerPaper);
                    return (
                      <div key={`pp-${index}`} className="component-table-row-wrapper">
                        <div className="component-table-row">
                          <div className="col-component">PP {index + 1}</div>
                          <div className="col-ukuran">{partisi.ukuran || "-"}</div>
                          <div className="col-flute">{partisi.flute?.kode_flute || "-"}</div>
                          <div className="col-lubang">{partisi.jumlah_lubang || "-"}</div>
                          <div className="col-qty">{partisi.qty || "-"}</div>
                        </div>
                        {paperSpec.hasData && (
                          <div className="component-table-row-detail">
                            <div className="paper-spec-label">Paper Spec</div>
                            <div className="paper-spec-content">
                              Inner: {paperSpec.inner} | Medium: {paperSpec.medium} | Outer: {paperSpec.outer}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* PARTISI LEBAR */}
              {mc?.partisiLebar && mc.partisiLebar.length > 0 && (
                <div className="component-table">
                  <div className="component-table-header">
                    <div className="col-component">PARTISI LEBAR</div>
                    <div className="col-ukuran">UKURAN</div>
                    <div className="col-flute">FLUTE</div>
                    <div className="col-lubang">LUBANG</div>
                    <div className="col-qty">QTY</div>
                  </div>
                  {mc.partisiLebar.map((partisi, index) => {
                    const paperSpec = formatPaperSpecDetail(partisi.innerPaper, partisi.mediumPaper, partisi.outerPaper);
                    return (
                      <div key={`pl-${index}`} className="component-table-row-wrapper">
                        <div className="component-table-row">
                          <div className="col-component">PL {index + 1}</div>
                          <div className="col-ukuran">{partisi.ukuran || "-"}</div>
                          <div className="col-flute">{partisi.flute?.kode_flute || "-"}</div>
                          <div className="col-lubang">{partisi.jumlah_lubang || "-"}</div>
                          <div className="col-qty">{partisi.qty || "-"}</div>
                        </div>
                        {paperSpec.hasData && (
                          <div className="component-table-row-detail">
                            <div className="paper-spec-label">Paper Spec</div>
                            <div className="paper-spec-content">
                              Inner: {paperSpec.inner} | Medium: {paperSpec.medium} | Outer: {paperSpec.outer}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Message jika tidak ada komponen tambahan */}
              {(!mc?.layers || mc.layers.length === 0) && 
               (!mc?.pads || mc.pads.length === 0) && 
               (!mc?.partisiPanjang || mc.partisiPanjang.length === 0) && 
               (!mc?.partisiLebar || mc.partisiLebar.length === 0) && (
                <div className="no-components-message">
                  <p>Tidak ada komponen tambahan (Layer/Pad/Partisi)</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="right-column">
            {/* Jumlah Cetakan */}
            <div className="info-row">
              <span className="label">JUMLAH CETAKAN</span>
              <span className="separator">:</span>
              <span className="value">{currentOrder?.qty || 0}</span>
            </div>

            {/* Warna */}
            <div className="info-row">
              <span className="label">WARNA 1</span>
              <span className="separator">:</span>
              <span className="value">{mc?.warna_1 || "-"}</span>
            </div>
            <div className="info-row">
              <span className="label">WARNA 2</span>
              <span className="separator">:</span>
              <span className="value">{mc?.warna_2 || "-"}</span>
            </div>
            <div className="info-row">
              <span className="label">WARNA 3</span>
              <span className="separator">:</span>
              <span className="value">{mc?.warna_3 || "-"}</span>
            </div>
            <div className="info-row">
              <span className="label">WARNA 4</span>
              <span className="separator">:</span>
              <span className="value">{mc?.warna_4 || "-"}</span>
            </div>

            {/* Joint/Lap */}
            <div className="info-row">
              <span className="label">JOINT/LAP</span>
              <span className="separator">:</span>
              <span className="value">{mc?.joint_type || "-"}</span>
            </div>

            {/* Jumlah Per Ikat */}
            <div className="info-row">
              <span className="label">JUMLAH PER IKAT</span>
              <span className="separator">:</span>
              <span className="value">{mc?.pcs_per_ikat || 20} PCS</span>
            </div>

            {/* ✅ IMPROVED: Checklist Options - Auto-populated dari data mastercard */}
            <div className="checklist-section">
              <h4 className="checklist-title">METODE PENYAMBUNGAN & PACKING</h4>
              
              <div className="checklist-item">
                <input 
                  type="checkbox" 
                  id="stitching" 
                  checked={checklistState.stitching}
                  readOnly
                />
                <label htmlFor="stitching">STITCHING</label>
              </div>
              
              <div className="checklist-item">
                <input 
                  type="checkbox" 
                  id="lem" 
                  checked={checklistState.lem}
                  readOnly
                />
                <label htmlFor="lem">LEM</label>
              </div>
              
              <div className="checklist-item">
                <input 
                  type="checkbox" 
                  id="lepas" 
                  checked={checklistState.lepas}
                  readOnly
                />
                <label htmlFor="lepas">LEPAS</label>
              </div>
              
              <div className="checklist-divider"></div>
              
              <div className="checklist-item">
                <input 
                  type="checkbox" 
                  id="tali-rafia" 
                  checked={checklistState.taliRafia}
                  readOnly
                />
                <label htmlFor="tali-rafia">TALI RAFIA</label>
              </div>
              
              <div className="checklist-item">
                <input 
                  type="checkbox" 
                  id="strapping" 
                  checked={checklistState.strappingBand}
                  readOnly
                />
                <label htmlFor="strapping">STRAPPING BAND</label>
              </div>
              
              <div className="checklist-item">
                <input 
                  type="checkbox" 
                  id="lepas-tir" 
                  checked={checklistState.lepasTir}
                  readOnly
                />
                <label htmlFor="lepas-tir">LEPAS / TIR</label>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section - Petunjuk Produksi */}
        <div className="production-section">
          <div className="production-header">
            <span className="label">PETUNJUK PRODUKSI</span>
            <span className="value">{currentOrder?.no_mc || "-"}</span>
            <span className="po-label">PS-{currentOrder?.no_po?.split('-')[1] || "0001"}</span>
          </div>

          <div className="production-content">
           <BoxDiagramV3 
              panjang={mc?.panjang || 0} 
              lebar={mc?.lebar || 0} 
              tinggi={mc?.tinggi || 0}
              metrics={metrics}  
            />
          </div>
        </div>

        {/* Footer Info */}
        <div className="footer-section no-print">
          <div className="footer-info">
            <p><strong>Order NO PO:</strong> {currentOrder?.no_po || "-"}</p>
            <p><strong>Harga:</strong> Rp {currentOrder?.harga?.toLocaleString('id-ID') || 0}</p>
            <p><strong>Total:</strong> Rp {((currentOrder?.harga || 0) * (currentOrder?.qty || 0)).toLocaleString('id-ID')}</p>
            
            {/* ✅ DEBUG MODE - Hapus setelah testing */}
            <hr className="my-2" />
            <p><strong>🔧 DEBUG - Metrics:</strong></p>
            <p>Flute: {metrics.kodeFlute} | Type Box: {metrics.typeBoxCode}</p>
            <p>P1: {metrics.p1} | L1: {metrics.l1} | P2: {metrics.p2} | L2: {metrics.l2}</p>
            <p>Titik Potong: {metrics.scorer}</p>
            <p>Sheet: {metrics.ukuranSheetNetto}</p>
          </div>
        </div>
      </div>
    </div>
  );
}