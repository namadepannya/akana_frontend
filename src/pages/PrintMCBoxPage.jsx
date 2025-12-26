// src/pages/PrintMCBoxPage.jsx - MAXIMIZED F4 LANDSCAPE (330mm x 210mm)
// Memaksimalkan seluruh ruang kertas F4
import { useState, useEffect } from "react";
import { getOrders } from "../services/orderServices";
import { calculateCardboardMetrics } from "../utils/cardboardCalculations";
import html2pdf from 'html2pdf.js';

// ═══════════════════════════════════════════════════════════════
// BOX DIAGRAM - LARGER VERSION
// ═══════════════════════════════════════════════════════════════
const BoxDiagram = ({ metrics = null }) => {
  const displayP1 = metrics?.p1 || 0;
  const displayL1 = metrics?.l1 || 0;
  const displayP2 = metrics?.p2 || 0;
  const displayL2 = metrics?.l2 || 0;
  const displayJoint = metrics?.joint || 0;
  const panjangSheetPola = metrics?.panjangSheetPola || 0;
  const lebarSheetPola = metrics?.lebarSheetPola || 0;
  const titikPotong = metrics?.titikPotong1 || 0;

  const cellStyle = (w, h, borders, bg = '#ffffff') => ({
    width: w, height: h,
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    backgroundColor: bg,
    borderTop: borders.includes('t') ? '2px solid #000' : 'none',
    borderBottom: borders.includes('b') ? '2px solid #000' : 'none',
    borderLeft: borders.includes('l') ? '2px solid #000' : 'none',
    borderRight: borders.includes('r') ? '2px solid #000' : 'none',
  });

  const gapStyle = (h) => ({ width: '14px', height: h, position: 'relative' });
  const dashedLine = { position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', borderLeft: '2px dashed #666' };

  return (
    <div style={{ backgroundColor: '#fff' }}>
      <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '12px', padding: '4px', borderBottom: '2px solid #000', backgroundColor: '#f0f0f0' }}>
        DIAGRAM KOTAK (SHEET POLA)
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Flap Atas */}
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <div style={{ width: '45px', height: '50px' }}></div>
            <div style={gapStyle('50px')}></div>
            <div style={cellStyle('120px', '50px', 'tlr')}></div>
            <div style={gapStyle('50px')}></div>
            <div style={cellStyle('80px', '50px', 'tlr')}></div>
            <div style={gapStyle('50px')}></div>
            <div style={cellStyle('120px', '50px', 'tlr')}></div>
            <div style={gapStyle('50px')}></div>
            <div style={cellStyle('80px', '50px', 'tlr')}></div>
          </div>
          {/* Body */}
          <div style={{ display: 'flex' }}>
            <div style={cellStyle('45px', '120px', 'tlb', '#f5f5f5')}>
              <span style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', fontWeight: 'bold', fontSize: '10px', color: '#444' }}>Joint</span>
            </div>
            <div style={gapStyle('120px')}><div style={dashedLine}></div></div>
            <div style={cellStyle('120px', '120px', 'tb')}>
              <span style={{ fontSize: '26px', fontWeight: 'bold', color: '#333' }}>P1</span>
              <span style={{ fontSize: '14px', color: '#333', marginTop: '2px' }}>{displayP1}</span>
            </div>
            <div style={gapStyle('120px')}><div style={dashedLine}></div></div>
            <div style={cellStyle('80px', '120px', 'tb')}>
              <span style={{ fontSize: '26px', fontWeight: 'bold', color: '#333' }}>L1</span>
              <span style={{ fontSize: '14px', color: '#333', marginTop: '2px' }}>{displayL1}</span>
            </div>
            <div style={gapStyle('120px')}><div style={dashedLine}></div></div>
            <div style={cellStyle('120px', '120px', 'tb')}>
              <span style={{ fontSize: '26px', fontWeight: 'bold', color: '#333' }}>P2</span>
              <span style={{ fontSize: '14px', color: '#333', marginTop: '2px' }}>{displayP2}</span>
            </div>
            <div style={gapStyle('120px')}><div style={dashedLine}></div></div>
            <div style={cellStyle('80px', '120px', 'tbr')}>
              <span style={{ fontSize: '26px', fontWeight: 'bold', color: '#333' }}>L2</span>
              <span style={{ fontSize: '14px', color: '#333', marginTop: '2px' }}>{displayL2}</span>
            </div>
          </div>
          {/* Flap Bawah */}
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <div style={{ width: '45px', height: '50px' }}></div>
            <div style={gapStyle('50px')}></div>
            <div style={cellStyle('120px', '50px', 'blr')}></div>
            <div style={gapStyle('50px')}></div>
            <div style={cellStyle('80px', '50px', 'blr')}></div>
            <div style={gapStyle('50px')}></div>
            <div style={cellStyle('120px', '50px', 'blr')}></div>
            <div style={gapStyle('50px')}></div>
            <div style={cellStyle('80px', '50px', 'blr')}></div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 12px', borderTop: '2px solid #000', backgroundColor: '#f9f9f9', fontSize: '11px' }}>
        <span><b>Joint:</b> {displayJoint}mm</span>
        <span><b>Sheet Pola:</b> {panjangSheetPola} x {lebarSheetPola}mm</span>
        <span><b>Titik Potong:</b> {titikPotong}mm</span>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// COMPONENT TABLE
// ═══════════════════════════════════════════════════════════════
const ComponentTable = ({ title, items, hasLubang = false, formatPaperSpec }) => {
  if (!items || items.length === 0) return null;
  const cols = hasLubang ? '75px 65px 50px 40px 40px' : '85px 70px 55px 45px';
  const prefix = title === "LAYER" ? "Layer" : title === "PAD" ? "Pad" : title.includes("PANJANG") ? "PP" : "PL";

  return (
    <div style={{ border: '1.5px solid #000', marginBottom: '3px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: cols, fontWeight: 'bold', fontSize: '9px', borderBottom: '1.5px solid #000', backgroundColor: '#f0f0f0' }}>
        <div style={{ padding: '2px', borderRight: '1px solid #000', textAlign: 'center' }}>{title}</div>
        <div style={{ padding: '2px', borderRight: '1px solid #000', textAlign: 'center' }}>UKURAN</div>
        <div style={{ padding: '2px', borderRight: '1px solid #000', textAlign: 'center' }}>FLUTE</div>
        {hasLubang && <div style={{ padding: '2px', borderRight: '1px solid #000', textAlign: 'center' }}>LBG</div>}
        <div style={{ padding: '2px', textAlign: 'center' }}>QTY</div>
      </div>
      {items.map((item, i) => {
        const ps = formatPaperSpec(item.innerPaper, item.mediumPaper, item.outerPaper);
        return (
          <div key={i} style={{ borderBottom: i < items.length - 1 ? '1px solid #000' : 'none' }}>
            <div style={{ display: 'grid', gridTemplateColumns: cols, fontSize: '9px' }}>
              <div style={{ padding: '2px', borderRight: '1px solid #000', textAlign: 'center', fontWeight: '600' }}>{prefix} {i + 1}</div>
              <div style={{ padding: '2px', borderRight: '1px solid #000', textAlign: 'center' }}>{item.ukuran || "-"}</div>
              <div style={{ padding: '2px', borderRight: '1px solid #000', textAlign: 'center' }}>{item.flute?.kode_flute || "-"}</div>
              {hasLubang && <div style={{ padding: '2px', borderRight: '1px solid #000', textAlign: 'center' }}>{item.jumlah_lubang || "-"}</div>}
              <div style={{ padding: '2px', textAlign: 'center' }}>{item.qty || "-"}</div>
            </div>
            {ps.hasData && (
              <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr', backgroundColor: '#f9f9f9', borderTop: '1px solid #000', fontSize: '8px' }}>
                <div style={{ padding: '2px', borderRight: '1px solid #000', textAlign: 'center', fontWeight: '600', backgroundColor: '#f0f0f0' }}>Paper</div>
                <div style={{ padding: '2px' }}>I:{ps.inner} | M:{ps.medium} | O:{ps.outer}</div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// INFO ROW & CHECKLIST
// ═══════════════════════════════════════════════════════════════
const InfoRow = ({ label, value, children }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '105px 5px 1fr', alignItems: 'center', padding: '2px 0', borderBottom: '1px solid #000', fontSize: '10px' }}>
    <span style={{ fontWeight: '600', fontSize: '9px' }}>{label}</span>
    <span style={{ textAlign: 'center', fontSize: '9px' }}>:</span>
    {children || <span style={{ fontSize: '10px', fontWeight: '500' }}>{value}</span>}
  </div>
);

const ChecklistItem = ({ label, checked, noBorder = false }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '2px 3px', borderBottom: noBorder ? 'none' : '1px solid #000' }}>
    <input type="checkbox" checked={checked} readOnly style={{ width: '11px', height: '11px' }} />
    <label style={{ fontWeight: '600', fontSize: '9px' }}>{label}</label>
  </div>
);

// ═══════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════
export default function PrintMCBoxPage() {
  const token = localStorage.getItem("token");
  const [orders, setOrders] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pdfLoading, setPdfLoading] = useState(false);

  useEffect(() => { fetchAllOrders(); }, []);

  useEffect(() => {
    if (orders.length > 0) {
      const defaultNoPo = localStorage.getItem('defaultPrintNoPo');
      if (defaultNoPo) {
        const index = orders.findIndex(order => order.no_po === defaultNoPo);
        if (index !== -1) setCurrentIndex(index);
      }
    }
  }, [orders]);

  const fetchAllOrders = async () => {
    try {
      setLoading(true);
      const response = await getOrders(token, { page: 1, limit: 1000, search: "" });
      setOrders(response.items || []);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOrderSelect = (e) => {
    const index = orders.findIndex(order => order.no_po === e.target.value);
    if (index !== -1) setCurrentIndex(index);
  };

  const formatPaperSpecDetail = (innerPaper, mediumPaper, outerPaper) => ({
    inner: innerPaper ? `${innerPaper.code || innerPaper.name || '-'}` : '-',
    medium: mediumPaper ? `${mediumPaper.code || mediumPaper.name || '-'}` : '-',
    outer: outerPaper ? `${outerPaper.code || outerPaper.name || '-'}` : '-',
    hasData: innerPaper || mediumPaper || outerPaper
  });

  const handleExportPDF = async () => {
    const currentOrder = orders[currentIndex];
    if (!currentOrder) { alert('Tidak ada order!'); return; }
    
    setPdfLoading(true);
    
    try {
      document.querySelectorAll('.no-print').forEach(el => el.style.display = 'none');
      await new Promise(r => setTimeout(r, 150));

      const element = document.querySelector('.print-page');
      
      const opt = {
        margin: [2, 2, 2, 2],
        filename: `MC-${currentOrder.no_mc || 'export'}-${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false, backgroundColor: '#ffffff', windowWidth: 1180 },
        jsPDF: { unit: 'mm', format: [330, 210], orientation: 'landscape', compress: true }
      };
      
      await html2pdf().set(opt).from(element).save();
      document.querySelectorAll('.no-print').forEach(el => el.style.display = '');
      alert('✅ PDF berhasil didownload!');
    } catch (err) {
      console.error('PDF error:', err);
      alert('❌ Gagal: ' + err.message);
    } finally {
      setPdfLoading(false);
    }
  };

  const getChecklistState = (mc) => {
    const c = { stitching: false, lem: false, lepas: false, taliRafia: false, strappingBand: false, lepasTir: false };
    if (!mc) return c;
    const j = (mc.joint_type || '').toLowerCase();
    const p = (mc.type_packing || '').toLowerCase();
    if (j.includes('stitch')) c.stitching = true;
    if (j.includes('lem') || j.includes('glue')) c.lem = true;
    if (j.includes('lepas')) c.lepas = true;
    if (p.includes('rafia') || p.includes('tali')) c.taliRafia = true;
    if (p.includes('strapping') || p.includes('band')) c.strappingBand = true;
    if (p.includes('lepas') || p.includes('tir')) c.lepasTir = true;
    return c;
  };

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}><p>Memuat data...</p></div>;
  if (error) return <div style={{ padding: '24px' }}><div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '16px', color: '#b91c1c' }}>Error: {error}</div></div>;
  if (orders.length === 0) return <div style={{ padding: '24px' }}><div style={{ backgroundColor: '#fefce8', border: '1px solid #fef08a', borderRadius: '8px', padding: '16px', color: '#a16207' }}>Tidak ada data order</div></div>;

  const currentOrder = orders[currentIndex];
  const mc = currentOrder?.mastercard;
  const checklistState = getChecklistState(mc);
  const metrics = calculateCardboardMetrics(mc);

  return (
    <div style={{ backgroundColor: '#f5f5f5', minHeight: '100vh', padding: 0 }}>
      {/* Navigation */}
      <div className="no-print" style={{ backgroundColor: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '12px', marginBottom: '12px', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', maxWidth: '1180px', margin: '0 auto' }}>
          <label style={{ fontSize: '13px', fontWeight: '500', color: '#374151' }}>Pilih Order:</label>
          <select value={currentOrder?.no_po || ''} onChange={handleOrderSelect} style={{ padding: '6px 10px', border: '1px solid #d1d5db', borderRadius: '6px', minWidth: '280px' }}>
            {orders.map(o => <option key={o.id} value={o.no_po}>{o.no_po} - {o.mastercard?.customer?.name || 'N/A'}</option>)}
          </select>
          <span style={{ marginLeft: '12px', fontSize: '13px', color: '#6b7280' }}>Order {currentIndex + 1} / {orders.length}</span>
        </div>
      </div>

{/* Floating Buttons - VERTICAL LAYOUT */}
      <div className="no-print" style={{ 
        position: 'fixed', 
        right: '20px', 
        top: '50%', 
        transform: 'translateY(-50%)', 
        zIndex: 20, 
        display: 'flex', 
        flexDirection: 'column',  // Sudah vertical
        gap: '10px' 
      }}>
        <button onClick={() => window.print()} style={{ 
          width: '70px', 
          height: '70px', 
          backgroundColor: '#6b7280', 
          color: '#fff', 
          borderRadius: '14px', 
          border: 'none', 
          cursor: 'pointer', 
          fontSize: '14px', 
          fontWeight: '600', 
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2px'
        }}>
          <span style={{ fontSize: '20px' }}>🖨️</span>
          <span>Print</span>
        </button>
        
        <button onClick={handleExportPDF} disabled={pdfLoading} style={{ 
          width: '70px', 
          height: '70px', 
          backgroundColor: pdfLoading ? '#9ca3af' : '#22c55e', 
          color: '#fff', 
          borderRadius: '14px', 
          border: 'none', 
          cursor: pdfLoading ? 'not-allowed' : 'pointer', 
          fontSize: '14px', 
          fontWeight: '600', 
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2px'
        }}>
          <span style={{ fontSize: '20px' }}>{pdfLoading ? '⏳' : '📄'}</span>
          <span>{pdfLoading ? 'Wait' : 'PDF'}</span>
        </button>
        
        <button onClick={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)} disabled={currentIndex === 0} style={{ 
          width: '70px', 
          height: '50px', 
          backgroundColor: '#6b7280', 
          color: '#fff', 
          borderRadius: '14px', 
          border: 'none', 
          cursor: currentIndex === 0 ? 'not-allowed' : 'pointer', 
          opacity: currentIndex === 0 ? 0.3 : 1, 
          fontSize: '24px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>▲</button>
        
        <button onClick={() => currentIndex < orders.length - 1 && setCurrentIndex(currentIndex + 1)} disabled={currentIndex === orders.length - 1} style={{ 
          width: '70px', 
          height: '50px', 
          backgroundColor: '#6b7280', 
          color: '#fff', 
          borderRadius: '14px', 
          border: 'none', 
          cursor: currentIndex === orders.length - 1 ? 'not-allowed' : 'pointer', 
          opacity: currentIndex === orders.length - 1 ? 0.3 : 1, 
          fontSize: '24px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>▼</button>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          PRINT PAGE - MAXIMIZED F4 LANDSCAPE (330mm x 210mm)
          ═══════════════════════════════════════════════════════════════ */}
      <div className="print-page" style={{ maxWidth: '1180px', margin: '0 auto', backgroundColor: '#fff', padding: '10px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '2px solid #000', padding: '4px 8px', marginBottom: '4px' }}>
          <div style={{ flex: 1, fontSize: '11px' }}><b>NO FILM :</b></div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span style={{ fontWeight: '600', fontSize: '11px' }}>NO. MC</span>
            <span style={{ fontSize: '18px', fontWeight: 'bold', padding: '2px 10px', border: '2px solid #000' }}>{currentOrder?.no_mc || "-"}</span>
          </div>
        </div>

        {/* Main Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 0.9fr', gap: '5px', border: '2px solid #000', padding: '5px', marginBottom: '4px' }}>
          
          {/* Left Column */}
          <div style={{ borderRight: '2px solid #000', paddingRight: '5px' }}>
            <InfoRow label="CUSTOMER" value={mc?.customer?.name || "-"} />
            <InfoRow label="NAMA BARANG" value={mc?.nama_barang || "-"} />
            <InfoRow label="TYPE BOX" value={mc?.typeBox?.code || "-"} />
            <InfoRow label="FLUTE & SUBSTANCE" value={mc?.flute?.kode_flute || "-"} />
            <InfoRow label="UKURAN DALAM" value={`${mc?.panjang || 0} × ${mc?.lebar || 0} × ${mc?.tinggi || 0} mm`} />
            <InfoRow label="UKURAN SHEET NETTO" value={metrics.ukuranSheetNetto} />
            <InfoRow label="SCORER" value={metrics.scorer} />
            <InfoRow label="UK. PESAN SHEET">
              <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                <span style={{ fontSize: '10px' }}>P</span>
                <span style={{ border: '1.5px solid #000', padding: '1px 6px', minWidth: '32px', textAlign: 'center', fontWeight: '600', fontSize: '10px' }}>-</span>
                <span style={{ fontSize: '10px' }}>X L</span>
                <span style={{ border: '1.5px solid #000', padding: '1px 6px', minWidth: '32px', textAlign: 'center', fontWeight: '600', fontSize: '10px' }}>-</span>
              </div>
            </InfoRow>

            {/* Komponen Tambahan */}
            <div style={{ marginTop: '4px', border: '1.5px solid #000', padding: '4px' }}>
              <h3 style={{ fontWeight: 'bold', fontSize: '10px', textAlign: 'center', padding: '2px', border: '1.5px solid #000', marginBottom: '4px', backgroundColor: '#f0f0f0' }}>KOMPONEN TAMBAHAN</h3>
              <ComponentTable title="LAYER" items={mc?.layers} formatPaperSpec={formatPaperSpecDetail} />
              <ComponentTable title="PAD" items={mc?.pads} formatPaperSpec={formatPaperSpecDetail} />
              <ComponentTable title="PARTISI P" items={mc?.partisiPanjang} hasLubang formatPaperSpec={formatPaperSpecDetail} />
              <ComponentTable title="PARTISI L" items={mc?.partisiLebar} hasLubang formatPaperSpec={formatPaperSpecDetail} />
              {(!mc?.layers?.length && !mc?.pads?.length && !mc?.partisiPanjang?.length && !mc?.partisiLebar?.length) && (
                <p style={{ textAlign: 'center', padding: '6px', fontStyle: 'italic', fontSize: '9px' }}>Tidak ada komponen tambahan</p>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div>
            <InfoRow label="JUMLAH CETAKAN" value={currentOrder?.qty || 0} />
            <InfoRow label="WARNA 1" value={mc?.warna_1 || "-"} />
            <InfoRow label="WARNA 2" value={mc?.warna_2 || "-"} />
            <InfoRow label="WARNA 3" value={mc?.warna_3 || "-"} />
            <InfoRow label="WARNA 4" value={mc?.warna_4 || "-"} />
            <InfoRow label="JOINT/LAP" value={mc?.joint_type || "-"} />
            <InfoRow label="JUMLAH PER IKAT" value={`${mc?.pcs_per_ikat || 20} PCS`} />

            {/* Checklist */}
            <div style={{ marginTop: '4px', border: '1.5px solid #000', padding: '4px' }}>
              <h4 style={{ fontWeight: 'bold', fontSize: '10px', textAlign: 'center', padding: '2px', border: '1.5px solid #000', marginBottom: '4px', backgroundColor: '#f0f0f0' }}>METODE PENYAMBUNGAN & PACKING</h4>
              <ChecklistItem label="STITCHING" checked={checklistState.stitching} />
              <ChecklistItem label="LEM" checked={checklistState.lem} />
              <ChecklistItem label="LEPAS" checked={checklistState.lepas} />
              <div style={{ height: '1.5px', backgroundColor: '#000', margin: '3px 0' }} />
              <ChecklistItem label="TALI RAFIA" checked={checklistState.taliRafia} />
              <ChecklistItem label="STRAPPING BAND" checked={checklistState.strappingBand} />
              <ChecklistItem label="LEPAS / TIR" checked={checklistState.lepasTir} noBorder />
            </div>
          </div>
        </div>

        {/* Production Section */}
        <div style={{ border: '2px solid #000', padding: '3px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '3px 6px', borderBottom: '2px solid #000', marginBottom: '3px', backgroundColor: '#f0f0f0' }}>
            <span style={{ fontWeight: '600', fontSize: '10px' }}>PETUNJUK PRODUKSI</span>
            <span style={{ fontSize: '10px' }}>{currentOrder?.no_mc || "-"}</span>
            <span style={{ fontWeight: 'bold', fontSize: '10px' }}>PS-{currentOrder?.no_po?.split('-')[1] || "0001"}</span>
          </div>
          <BoxDiagram metrics={metrics} />
        </div>

        {/* Footer */}
        <div style={{ marginTop: '3px', padding: '4px 8px', border: '2px solid #000', backgroundColor: '#f9f9f9' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px' }}>
            <span><b>Order NO PO:</b> {currentOrder?.no_po || "-"}</span>
            <span><b>Harga:</b> Rp {currentOrder?.harga?.toLocaleString('id-ID') || 0}</span>
            <span><b>Total:</b> Rp {((currentOrder?.harga || 0) * (currentOrder?.qty || 0)).toLocaleString('id-ID')}</span>
          </div>
        </div>

        {/* Debug - Screen Only */}
        <div className="no-print" style={{ marginTop: '3px', padding: '3px', border: '1.5px solid #000', backgroundColor: '#fffbeb', fontSize: '8px' }}>
          <b>DEBUG:</b> {metrics.kodeFlute} | {metrics.typeBoxCode} | P1:{metrics.p1} L1:{metrics.l1} P2:{metrics.p2} L2:{metrics.l2}
        </div>
      </div>

      {/* Print Styles */}
      <style>{`
        @media print {
          @page { size: 330mm 210mm; margin: 2mm; }
          body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .no-print { display: none !important; }
          .print-page { box-shadow: none !important; margin: 0 !important; padding: 2mm !important; max-width: 100% !important; }
        }
      `}</style>
    </div>
  );
}