// src/pages/PrintMCBoxPage.jsx
import { useState, useEffect } from "react";
import { getOrders } from "../services/orderServices";
import "./PrintMCBox.css"; // Import CSS untuk styling print

export default function PrintMCBoxPage() {
  const token = localStorage.getItem("token");
  const [orders, setOrders] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAllOrders();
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

  // ✅ Helper function untuk format paper spec
  const formatPaperSpec = (innerPaper, mediumPaper, outerPaper) => {
    const parts = [];
    if (innerPaper) parts.push(`I:${innerPaper.code || innerPaper.name || '-'}`);
    if (mediumPaper) parts.push(`M:${mediumPaper.code || mediumPaper.name || '-'}`);
    if (outerPaper) parts.push(`O:${outerPaper.code || outerPaper.name || '-'}`);
    return parts.length > 0 ? parts.join(' | ') : '-';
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
              <div className="ukuran-grid">
                <span>P</span>
                <span className="value-box">{mc?.panjang || 0}</span>
                <span>X</span>
                <span>L</span>
                <span className="value-box">{mc?.lebar || 0}</span>
              </div>
            </div>
            <div className="info-row">
              <span className="label">SCORER</span>
              <span className="separator">:</span>
              <span className="value">-</span>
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

              {/* Info source data */}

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
            {/* Diagram Box */}
            <div className="box-diagram">
              <div className="diagram-top">
                <div className="diagram-label">TITIK POTONG 1</div>
              </div>
              <div className="diagram-main">
                <div className="diagram-left">
                  <span className="rotate-text">LEBAR SHEET</span>
                </div>
                <div className="diagram-center">
                  <div className="diagram-grid">
                    <div className="diagram-cell">
                      <span className="cell-label">P1</span>
                      <span className="cell-value">{mc?.panjang || 0}</span>
                    </div>
                    <div className="diagram-cell">
                      <span className="cell-label">L1</span>
                      <span className="cell-value">{mc?.lebar || 0}</span>
                    </div>
                    <div className="diagram-cell">
                      <span className="cell-label">P2</span>
                      <span className="cell-value">{mc?.panjang || 0}</span>
                    </div>
                    <div className="diagram-cell">
                      <span className="cell-label">L2</span>
                      <span className="cell-value">{mc?.lebar || 0}</span>
                    </div>
                  </div>
                  <div className="diagram-bottom-label">TITIK POTONG 3</div>
                </div>
                <div className="diagram-right">
                  <span className="rotate-text-right">PANJANG SHEET</span>
                </div>
              </div>
              <div className="diagram-bottom">
                <div className="diagram-footer">
                  <span className="label">PANJANG SHEET</span>
                  <span className="value">{(mc?.panjang * 2 + mc?.lebar * 2) || 0}</span>
                </div>
                <div className="diagram-qty">
                  <span className="qty-label">1000 PCS</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="footer-section no-print">
          <div className="footer-info">
            <p><strong>Order NO PO:</strong> {currentOrder?.no_po || "-"}</p>
            <p><strong>Harga:</strong> Rp {currentOrder?.harga?.toLocaleString('id-ID') || 0}</p>
            <p><strong>Total:</strong> Rp {((currentOrder?.harga || 0) * (currentOrder?.qty || 0)).toLocaleString('id-ID')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}