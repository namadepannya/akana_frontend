// src/pages/AddOrderPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { getMastercards } from "../services/mastercardServices";
import { createOrder, getNextNoPo } from "../services/orderServices";

// Custom styles untuk react-select dengan dark mode support
const getCustomSelectStyles = (isDark) => ({
  control: (base, state) => ({
    ...base,
    minHeight: '42px',
    borderColor: isDark ? (state.isFocused ? '#3b82f6' : '#4b5563') : (state.isFocused ? '#3b82f6' : '#d1d5db'),
    backgroundColor: isDark ? '#374151' : '#ffffff',
    color: isDark ? '#f3f4f6' : '#111827',
    '&:hover': {
      borderColor: isDark ? '#6b7280' : '#9ca3af'
    },
    boxShadow: state.isFocused ? (isDark ? '0 0 0 1px #3b82f6' : '0 0 0 1px #3b82f6') : 'none'
  }),
  menu: (base) => ({
    ...base,
    zIndex: 9999,
    backgroundColor: isDark ? '#374151' : '#ffffff',
    border: isDark ? '1px solid #4b5563' : '1px solid #e5e7eb'
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isSelected 
      ? (isDark ? '#3b82f6' : '#3b82f6')
      : state.isFocused 
      ? (isDark ? '#4b5563' : '#f3f4f6')
      : (isDark ? '#374151' : '#ffffff'),
    color: state.isSelected ? '#ffffff' : (isDark ? '#f3f4f6' : '#111827'),
    '&:active': {
      backgroundColor: isDark ? '#3b82f6' : '#3b82f6'
    }
  }),
  singleValue: (base) => ({
    ...base,
    color: isDark ? '#f3f4f6' : '#111827'
  }),
  input: (base) => ({
    ...base,
    color: isDark ? '#f3f4f6' : '#111827'
  }),
  placeholder: (base) => ({
    ...base,
    color: isDark ? '#9ca3af' : '#6b7280'
  })
});

export default function AddOrderPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    no_po: "",
    no_mc: "",
    harga: "",
    qty: ""
  });

  const [mastercardOptions, setMastercardOptions] = useState([]);
  const [selectedMastercard, setSelectedMastercard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // State modal sukses
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [createdNoPO, setCreatedNoPO] = useState("");

  // Detect dark mode
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check for dark mode
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    
    checkDarkMode();
    
    // Watch for changes
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    
    return () => observer.disconnect();
  }, []);

  // Fungsi close modal
  const closeSuccessModal = () => {
    setSuccessModalOpen(false);
    navigate("/orders");
  };

  // Fetch data saat component mount
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        
        // Fetch next NO_PO dan mastercards
        const [noPORes, mastercardsRes] = await Promise.all([
          getNextNoPo(token),
          getMastercards(token, { page: 1, limit: 1000, search: "" }) // Ambil semua
        ]);

        console.log("✅ Next NO_PO:", noPORes);
        console.log("✅ Mastercards Response:", mastercardsRes);

        // Set NO_PO
        setForm(prev => ({ ...prev, no_po: noPORes.no_po }));

        // Get mastercards array
        const mcArray = Array.isArray(mastercardsRes) ? mastercardsRes :
          mastercardsRes?.items ? mastercardsRes.items :
          mastercardsRes?.data ? mastercardsRes.data : [];

        console.log("✅ Mastercards Array:", mcArray);

        // 🔒 Filter hanya mastercard yang tidak terkunci (is_lock = false)
        const unlockedMastercards = mcArray.filter(mc => !mc.is_lock);
        console.log(`✅ Unlocked Mastercards: ${unlockedMastercards.length} dari ${mcArray.length} total`);

        // Generate options untuk react-select dengan format yang informatif
        const options = unlockedMastercards.map(mc => ({
          value: mc.nomc,
          label: `${mc.nomc} - ${mc.customer?.name || 'N/A'} - ${mc.nama_barang}`,
          data: mc // Simpan data lengkap untuk referensi
        }));

        setMastercardOptions(options);
        console.log("✅ Generated Options:", options.length, options);

      } catch (err) {
        console.error("❌ Error fetching data:", err);
        alert("Gagal memuat data: " + err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handler untuk mastercard selection
  const handleMastercardChange = (selected) => {
    if (selected) {
      setSelectedMastercard(selected.data);
      setForm(prev => ({ ...prev, no_mc: selected.value }));
    } else {
      setSelectedMastercard(null);
      setForm(prev => ({ ...prev, no_mc: "" }));
    }
  };

  // Calculate total
  const calculateTotal = () => {
    const harga = parseFloat(form.harga) || 0;
    const qty = parseInt(form.qty) || 0;
    return harga * qty;
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Validasi
      if (!form.no_mc) {
        alert("Pilih Mastercard terlebih dahulu!");
        return;
      }

      if (!form.harga || parseFloat(form.harga) <= 0) {
        alert("Harga harus lebih dari 0!");
        return;
      }

      if (!form.qty || parseInt(form.qty) <= 0) {
        alert("Quantity harus lebih dari 0!");
        return;
      }

      setSubmitting(true);

      const orderData = {
        no_mc: form.no_mc,
        harga: parseFloat(form.harga),
        qty: parseInt(form.qty)
      };

      console.log("Data yang dikirim:", orderData);

      const result = await createOrder(token, orderData);
      setCreatedNoPO(result.data.no_po);
      setSuccessModalOpen(true);
    } catch (err) {
      console.error("Error:", err);
      alert(`Gagal: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-500 mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      {/* Konten utama dengan blur effect saat modal terbuka */}
      <div 
        className="transition-all duration-300"
        style={{
          filter: successModalOpen ? 'blur(4px)' : 'none',
          pointerEvents: successModalOpen ? 'none' : 'auto'
        }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-colors">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate("/orders")}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                  title="Kembali"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </button>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Tambah Order</h1>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Buat order baru dari mastercard</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* NO_PO - INFO ONLY */}
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <label className="block text-sm font-semibold text-blue-900 dark:text-blue-200 mb-2">
                  NO PO (Auto-Generated)
                </label>
                <div className="text-gray-900 dark:text-white p-3 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 font-mono text-lg font-semibold">
                  {form.no_po || "Loading..."}
                </div>
                <p className="text-sm text-blue-700 dark:text-blue-300 mt-2 flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Nomor ini akan otomatis tersimpan saat Anda klik "Simpan Order"</span>
                </p>
              </div>

              {/* Pilih Mastercard - SEARCHABLE */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Pilih Mastercard <span className="text-red-500">*</span>
                </label>
                <Select
                  options={mastercardOptions}
                  value={mastercardOptions.find(opt => opt.value === form.no_mc) || null}
                  onChange={handleMastercardChange}
                  placeholder="Ketik untuk mencari NoMC, Customer, atau Nama Barang..."
                  isClearable
                  isSearchable
                  styles={getCustomSelectStyles(isDark)}
                  noOptionsMessage={() => "Tidak ada mastercard yang cocok"}
                />
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  <span>Tip: Ketik NoMC, nama customer, atau nama barang untuk mencari cepat | Total: {mastercardOptions.length} mastercard (hanya yang tidak terkunci 🔓)</span>
                </p>
              </div>

              {/* Detail Mastercard yang dipilih */}
              {selectedMastercard && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <h3 className="font-semibold text-green-900 dark:text-green-200 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Detail Mastercard Terpilih
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="bg-white dark:bg-gray-700 p-2 rounded">
                      <span className="font-medium text-gray-600 dark:text-gray-400">NoMC:</span>
                      <span className="ml-2 text-gray-900 dark:text-white">{selectedMastercard.nomc}</span>
                    </div>
                    <div className="bg-white dark:bg-gray-700 p-2 rounded">
                      <span className="font-medium text-gray-600 dark:text-gray-400">Customer:</span>
                      <span className="ml-2 text-gray-900 dark:text-white">{selectedMastercard.customer?.name || "-"}</span>
                    </div>
                    <div className="md:col-span-2 bg-white dark:bg-gray-700 p-2 rounded">
                      <span className="font-medium text-gray-600 dark:text-gray-400">Nama Barang:</span>
                      <span className="ml-2 text-gray-900 dark:text-white">{selectedMastercard.nama_barang}</span>
                    </div>
                    <div className="bg-white dark:bg-gray-700 p-2 rounded">
                      <span className="font-medium text-gray-600 dark:text-gray-400">Type Box:</span>
                      <span className="ml-2 text-gray-900 dark:text-white">{selectedMastercard.typeBox?.code || "-"}</span>
                    </div>
                    <div className="bg-white dark:bg-gray-700 p-2 rounded">
                      <span className="font-medium text-gray-600 dark:text-gray-400">Flute:</span>
                      <span className="ml-2 text-gray-900 dark:text-white">{selectedMastercard.flute?.kode_flute || "-"}</span>
                    </div>
                    <div className="md:col-span-2 bg-white dark:bg-gray-700 p-2 rounded">
                      <span className="font-medium text-gray-600 dark:text-gray-400">Ukuran:</span>
                      <span className="ml-2 text-gray-900 dark:text-white">{selectedMastercard.panjang} × {selectedMastercard.lebar} × {selectedMastercard.tinggi} mm</span>
                    </div>
                    {(selectedMastercard.innerPaper || selectedMastercard.mediumPaper || selectedMastercard.outerPaper) && (
                      <div className="md:col-span-2 bg-white dark:bg-gray-700 p-2 rounded">
                        <span className="font-medium text-gray-600 dark:text-gray-400">Paper:</span>
                        <div className="ml-4 text-xs text-gray-600 dark:text-gray-400 mt-1 space-y-1">
                          {selectedMastercard.innerPaper && (
                            <div>• Inner: {selectedMastercard.innerPaper.code || selectedMastercard.innerPaper.name || "-"}</div>
                          )}
                          {selectedMastercard.mediumPaper && (
                            <div>• Medium: {selectedMastercard.mediumPaper.code || selectedMastercard.mediumPaper.name || "-"}</div>
                          )}
                          {selectedMastercard.outerPaper && (
                            <div>• Outer: {selectedMastercard.outerPaper.code || selectedMastercard.outerPaper.name || "-"}</div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Harga */}
              <div>
                <label htmlFor="harga" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Harga (per unit) <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500 dark:text-gray-400 text-sm">Rp</span>
                  </div>
                  <input
                    type="number"
                    id="harga"
                    name="harga"
                    value={form.harga}
                    onChange={handleChange}
                    required
                    min="0"
                    step="0.01"
                    className="w-full pl-12 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
                    placeholder="Masukkan harga per unit"
                  />
                </div>
                {form.harga && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Format: {formatCurrency(form.harga)}
                  </p>
                )}
              </div>

              {/* Quantity */}
              <div>
                <label htmlFor="qty" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Quantity <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="qty"
                  name="qty"
                  value={form.qty}
                  onChange={handleChange}
                  required
                  min="1"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
                  placeholder="Masukkan jumlah"
                />
              </div>

              {/* Kalkulasi Total */}
              {form.harga && form.qty && (
                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-lg text-gray-900 dark:text-white">Total Harga:</span>
                    <span className="font-bold text-2xl text-orange-600 dark:text-orange-400">
                      {formatCurrency(calculateTotal())}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {form.qty} unit × {formatCurrency(form.harga)} = {formatCurrency(calculateTotal())}
                  </p>
                </div>
              )}

              {/* Info tambahan */}
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 dark:text-blue-200 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Informasi
                </h3>
                <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0">•</span>
                    <span>NO PO dibuat otomatis oleh sistem (Format: PO-0001, PO-0002, ...)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0">•</span>
                    <span>Data yang bertanda (*) merah wajib diisi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0">•</span>
                    <span>Pilih Mastercard dengan mengetik di dropdown untuk mencari cepat</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0">🔒</span>
                    <span>Hanya mastercard yang tidak terkunci yang dapat digunakan untuk order</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="flex-shrink-0">⚠️</span>
                    <span>Order yang sudah dibuat tidak bisa diubah (untuk mencegah manipulasi data)</span>
                  </li>
                </ul>
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => navigate("/orders")}
                  disabled={submitting}
                  className="w-full sm:w-auto px-6 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                      </svg>
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>Simpan Order</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* MODAL SUKSES */}
      {successModalOpen && createdNoPO && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" 
            onClick={closeSuccessModal}
          />
          
          <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full border border-gray-200 dark:border-gray-700 transition-colors">
            {/* Success Header */}
            <div className="p-6 text-center border-b border-gray-200 dark:border-gray-700">
              <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Order Berhasil Ditambahkan!</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Order telah berhasil dibuat</p>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 mb-6 border border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">Order dengan nomor:</p>
                <div className="bg-white dark:bg-gray-700 p-3 rounded border border-gray-200 dark:border-gray-600">
                  <p className="text-lg font-bold text-center text-blue-600 dark:text-blue-400 font-mono">{createdNoPO}</p>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 text-center">telah berhasil ditambahkan ke sistem</p>
              </div>

              <button
                onClick={closeSuccessModal}
                className="w-full bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-600 text-white py-2.5 px-4 rounded-lg font-medium transition-colors"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}