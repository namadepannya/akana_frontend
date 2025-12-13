// src/pages/AddOrderPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { getMastercards } from "../services/mastercardServices";
import { createOrder, getNextNoPo } from "../services/orderServices";

// Custom styles untuk react-select
const customSelectStyles = {
  control: (base) => ({
    ...base,
    minHeight: '42px',
    borderColor: '#d1d5db',
    '&:hover': {
      borderColor: '#9ca3af'
    }
  }),
  menu: (base) => ({
    ...base,
    zIndex: 9999
  })
};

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

  // Fungsi close modal
  const closeSuccessModal = () => {
    setSuccessModalOpen(false);
    navigate("/orders");
  };

  // Blur style untuk konten utama saat modal terbuka
  const contentBlurStyle = {
    transition: "filter 200ms ease, opacity 200ms ease",
    filter: successModalOpen ? "blur(4px) brightness(0.85)" : "none",
    pointerEvents: successModalOpen ? "none" : "auto",
    userSelect: successModalOpen ? "none" : "auto",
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
      <div className="p-6">
        <div className="bg-white p-6 rounded shadow">
          <p>Loading data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div style={contentBlurStyle}>
        <div className="p-6">
      <div className="bg-white p-6 rounded shadow">
        <h1 className="text-xl font-bold mb-4">Tambah Order</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* NO_PO - INFO ONLY */}
          <div className="bg-blue-50 border border-blue-300 rounded p-4">
            <label className="block font-medium text-blue-800">
              NO PO (Auto-Generated)
            </label>
            <div className="text-gray-700 p-2 bg-white rounded border mt-1 font-mono text-lg">
              {form.no_po || "Loading..."}
            </div>
            <p className="text-sm text-blue-600 mt-1">
              Nomor ini akan otomatis tersimpan saat Anda klik "Simpan Order"
            </p>
          </div>

          {/* Pilih Mastercard - SEARCHABLE */}
          <div>
            <label className="block font-medium mb-1">
              Pilih Mastercard <span className="text-red-500">*</span>
            </label>
            <Select
              options={mastercardOptions}
              value={mastercardOptions.find(opt => opt.value === form.no_mc) || null}
              onChange={handleMastercardChange}
              placeholder="Ketik untuk mencari NoMC, Customer, atau Nama Barang..."
              isClearable
              isSearchable
              styles={customSelectStyles}
              noOptionsMessage={() => "Tidak ada mastercard yang cocok"}
            />
            <p className="text-sm text-gray-500 mt-1">
              💡 Tip: Ketik NoMC, nama customer, atau nama barang untuk mencari cepat | Total: {mastercardOptions.length} mastercard (hanya yang tidak terkunci 🔓)
            </p>
          </div>

          {/* Detail Mastercard yang dipilih */}
          {selectedMastercard && (
            <div className="bg-green-50 border border-green-300 rounded p-4">
              <h3 className="font-semibold text-green-800 mb-3">Detail Mastercard Terpilih</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="font-medium">NoMC:</span> {selectedMastercard.nomc}
                </div>
                <div>
                  <span className="font-medium">Customer:</span> {selectedMastercard.customer?.name || "-"}
                </div>
                <div className="md:col-span-2">
                  <span className="font-medium">Nama Barang:</span> {selectedMastercard.nama_barang}
                </div>
                <div>
                  <span className="font-medium">Type Box:</span> {selectedMastercard.typeBox?.code || "-"}
                </div>
                <div>
                  <span className="font-medium">Flute:</span> {selectedMastercard.flute?.kode_flute || "-"}
                </div>
                <div className="md:col-span-2">
                  <span className="font-medium">Ukuran:</span> {selectedMastercard.panjang} × {selectedMastercard.lebar} × {selectedMastercard.tinggi} mm
                </div>
                {(selectedMastercard.innerPaper || selectedMastercard.mediumPaper || selectedMastercard.outerPaper) && (
                  <div className="md:col-span-2">
                    <span className="font-medium">Paper:</span>
                    <div className="ml-4 text-xs text-gray-600 mt-1">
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
            <label className="block font-medium mb-1">
              Harga (per unit) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="harga"
              value={form.harga}
              onChange={handleChange}
              required
              min="0"
              step="0.01"
              className="border p-2 rounded w-full"
              placeholder="Masukkan harga per unit (contoh: 5000)"
            />
            {form.harga && (
              <p className="text-sm text-gray-600 mt-1">
                Format: {formatCurrency(form.harga)}
              </p>
            )}
          </div>

          {/* Quantity */}
          <div>
            <label className="block font-medium mb-1">
              Quantity <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="qty"
              value={form.qty}
              onChange={handleChange}
              required
              min="1"
              className="border p-2 rounded w-full"
              placeholder="Masukkan jumlah (contoh: 100)"
            />
          </div>

          {/* Kalkulasi Total */}
          {form.harga && form.qty && (
            <div className="bg-yellow-50 border border-yellow-300 rounded p-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-lg">Total Harga:</span>
                <span className="font-bold text-2xl text-orange-600">
                  {formatCurrency(calculateTotal())}
                </span>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                {form.qty} unit × {formatCurrency(form.harga)} = {formatCurrency(calculateTotal())}
              </p>
            </div>
          )}

          {/* Info tambahan */}
          <div className="bg-blue-50 p-4 rounded">
            <h3 className="font-medium text-blue-800 mb-2">Informasi:</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• NO PO dibuat otomatis oleh sistem (Format: PO-0001, PO-0002, ...)</li>
              <li>• Data yang bertanda (*) merah wajib diisi</li>
              <li>• Pilih Mastercard dengan mengetik di dropdown untuk mencari cepat</li>
              <li>• 🔒 Hanya mastercard yang tidak terkunci yang dapat digunakan untuk order</li>
              <li>• ⚠️ Order yang sudah dibuat tidak bisa diubah (untuk mencegah manipulasi data)</li>
            </ul>
          </div>

          {/* Submit */}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              disabled={submitting}
              className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Menyimpan..." : "Simpan Order"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/orders")}
              disabled={submitting}
              className="bg-gray-300 px-6 py-2 rounded hover:bg-gray-400 font-medium disabled:opacity-50"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
        </div>
      </div>

      {/* MODAL SUKSES */}
      {successModalOpen && createdNoPO && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          aria-modal="true"
          role="dialog"
        >
          <div
            className="absolute inset-0 bg-black opacity-30"
            onClick={closeSuccessModal}
          />

          <div
            className="relative bg-white rounded-lg shadow-lg w-96 p-5 z-10"
            role="document"
            aria-labelledby="success-title"
            aria-describedby="success-desc"
          >
            <h3 id="success-title" className="text-lg font-semibold mb-2">
              Order Berhasil Ditambahkan!
            </h3>
            <p id="success-desc" className="text-sm text-gray-600 mb-4">
              Order dengan NO PO{" "}
              <span className="font-medium">"{createdNoPO}"</span> telah
              berhasil ditambahkan.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={closeSuccessModal}
                className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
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