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

  const fetchAllOrders = async () => {
    try {
      setLoading(true);
      // Fetch all orders (dengan limit besar untuk mendapatkan semua data)
      const response = await getOrders(token, { page: 1, limit: 1000, search: "" });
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

  return (
    <div className="print-container">
      {/* Navigation Controls - Hidden saat print */}
      <div className="no-print bg-white shadow-md p-4 mb-4 sticky top-0 z-10">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Previous
            </button>
            <span className="text-lg font-semibold">
              Order {currentIndex + 1} of {orders.length}
            </span>
            <button
              onClick={handleNext}
              disabled={currentIndex === orders.length - 1}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>
          <button
            onClick={handlePrint}
            className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
          >
            🖨️ Print
          </button>
        </div>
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

            {/* Layer Details */}
            <div className="layer-section">
              <div className="layer-header">
                <span className="layer-title">LAYER</span>
                <span className="layer-col">UKURAN</span>
                <span className="layer-col">FLUTE</span>
                <span className="layer-col">PAPER SPEC</span>
                <span className="layer-col">QTY PER BOX</span>
              </div>
              
              {/* PAD */}
              <div className="layer-row">
                <span className="layer-label">PAD</span>
                <span className="layer-col">UKURAN</span>
                <input className="layer-input" type="text" value="-" readOnly />
                <span className="layer-col">FLUTE</span>
                <input className="layer-input" type="text" value="-" readOnly />
                <span className="layer-col">PAPER SPEC</span>
                <input className="layer-input" type="text" value="-" readOnly />
                <span className="layer-col">QTY PER BOX</span>
                <input className="layer-input" type="text" value="-" readOnly />
              </div>

              {/* PARTISI PANJANG */}
              <div className="layer-row">
                <span className="layer-label">PARTISI</span>
                <span className="layer-sublabel">PANJANG</span>
                <span className="layer-col">UKURAN</span>
                <input className="layer-input" type="text" value="-" readOnly />
                <span className="layer-col">FLUTE</span>
                <input className="layer-input" type="text" value="-" readOnly />
                <span className="layer-col">PAPER SPEC</span>
                <input className="layer-input" type="text" value="-" readOnly />
                <span className="layer-col">JML LUBANG</span>
                <input className="layer-input" type="text" value="-" readOnly />
                <span className="layer-col">QTY PER BOX</span>
                <input className="layer-input" type="text" value="-" readOnly />
              </div>

              {/* PARTISI LEBAR */}
              <div className="layer-row">
                <span className="layer-label">PARTISI</span>
                <span className="layer-sublabel">LEBAR</span>
                <span className="layer-col">UKURAN</span>
                <input className="layer-input" type="text" value="-" readOnly />
                <span className="layer-col">FLUTE</span>
                <input className="layer-input" type="text" value="-" readOnly />
                <span className="layer-col">PAPER SPEC</span>
                <input className="layer-input" type="text" value="-" readOnly />
                <span className="layer-col">JML LUBANG</span>
                <input className="layer-input" type="text" value="-" readOnly />
                <span className="layer-col">QTY PER BOX</span>
                <input className="layer-input" type="text" value="-" readOnly />
              </div>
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

            {/* Checklist Options */}
            <div className="checklist-section">
              <div className="checklist-item">
                <input type="checkbox" id="stitching" />
                <label htmlFor="stitching">STITCHING</label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="lem" defaultChecked />
                <label htmlFor="lem">LEM</label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="lepas" />
                <label htmlFor="lepas">LEPAS</label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="tali-rafia" defaultChecked />
                <label htmlFor="tali-rafia">TALI RAFIA</label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="starping" />
                <label htmlFor="starping">STARPING BAND</label>
              </div>
              <div className="checklist-item">
                <input type="checkbox" id="lepas-tir" />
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