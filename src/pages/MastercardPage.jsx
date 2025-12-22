// src/pages/MastercardPage.jsx
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import { useMastercards } from "../hooks/useMastercards";
import { 
  getLayersByNomc, 
  deleteLayer,
  getPadsByNomc, 
  deletePad,
  getPartisiPanjangByNomc, 
  deletePartisiPanjang,
  getPartisiLebarByNomc, 
  deletePartisiLebar
} from "../services/mastercardServices";

// Dummy data untuk development ketika backend offline
const dummyMastercards = [
  {
    nomc: "MC001",
    nama_barang: "Sample Box Kecil",
    customer: { name: "PT. Customer Demo" },
    typeBox: { code: "A1" },
    flute: { kode_flute: "B" },
    panjang: 30,
    lebar: 20,
    tinggi: 15,
    warna_1: "Merah",
    warna_2: "Biru",
    joint_type: "Glue",
    type_packing: "Tali Rapia",
    pcs_per_ikat: 50,
    is_lock: false,
    layers: [],
    pads: [],
    partisiPanjang: [],
    partisiLebar: []
  },
  {
    nomc: "MC002", 
    nama_barang: "Sample Box Besar",
    customer: { name: "CV. Contoh Customer" },
    typeBox: { code: "A2" },
    flute: { kode_flute: "BC" },
    panjang: 60,
    lebar: 40,
    tinggi: 30,
    warna_1: "Hijau",
    joint_type: "Stitch", 
    type_packing: "Straping Band",
    pcs_per_ikat: 25,
    is_lock: true,
    layers: [{ id: 1, ukuran: 10, qty: 5 }],
    pads: [{ id: 1, ukuran: 15, qty: 3 }],
    partisiPanjang: [],
    partisiLebar: [{ id: 1, ukuran: 20, qty: 2 }]
  }
];

export default function MastercardPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const {
    mastercards,
    loading,
    removeMastercard,
    pagination,
    page,
    limit,
    search,
    setPage,
    setSearch,
    fetchMastercards,
    error,
  } = useMastercards(token, 1, 10);

  const [q, setQ] = useState(search || "");

  // State untuk menampung data yang akan ditampilkan (real atau dummy)
  const [displayData, setDisplayData] = useState([]);
  const [displayPagination, setDisplayPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0
  });

  // State untuk modal dan data
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);

  // State untuk additional data dengan struktur yang lebih baik
  const [additionalData, setAdditionalData] = useState({
    layers: [],
    pads: [],
    partisiPanjang: [],
    partisiLebar: [],
    loading: false,
    error: null
  });

  // Effect untuk mengatur data tampilan berdasarkan ketersediaan data real
  useEffect(() => {
    if (error) {
      // Jika ada error, gunakan dummy data
      console.log('Backend offline, using dummy data for development');
      setDisplayData(dummyMastercards);
      setDisplayPagination({
        currentPage: 1,
        totalPages: 1,
        totalItems: dummyMastercards.length
      });
    } else {
      // Jika tidak ada error, gunakan data real
      setDisplayData(mastercards);
      setDisplayPagination(pagination);
    }
  }, [mastercards, pagination, error]);

  // Effect untuk fetch data mastercards
  useEffect(() => {
    fetchMastercards({ page, limit, search });
  }, [page, limit, search, fetchMastercards]);

  // Fungsi untuk load additional data
  const loadAdditionalData = useCallback(async (nomc) => {
    if (!nomc) return;
    
    setAdditionalData(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      // Jika backend offline, kita tidak bisa load additional data
      if (error) {
        throw new Error('Backend offline');
      }

      const [layersRes, padsRes, partisiPanjangRes, partisiLebarRes] = await Promise.all([
        getLayersByNomc(token, nomc),
        getPadsByNomc(token, nomc),
        getPartisiPanjangByNomc(token, nomc),
        getPartisiLebarByNomc(token, nomc)
      ]);
      
      setAdditionalData({
        layers: layersRes.data || layersRes || [],
        pads: padsRes.data || padsRes || [],
        partisiPanjang: partisiPanjangRes.data || partisiPanjangRes || [],
        partisiLebar: partisiLebarRes.data || partisiLebarRes || [],
        loading: false,
        error: null
      });
    } catch (err) {
      console.error("Error loading additional data:", err);
      // Untuk dummy data, kita bisa set additional data dari selectedDetail jika ada
      if (selectedDetail) {
        setAdditionalData({
          layers: selectedDetail.layers || [],
          pads: selectedDetail.pads || [],
          partisiPanjang: selectedDetail.partisiPanjang || [],
          partisiLebar: selectedDetail.partisiLebar || [],
          loading: false,
          error: err.message
        });
      } else {
        setAdditionalData({
          layers: [],
          pads: [],
          partisiPanjang: [],
          partisiLebar: [],
          loading: false,
          error: err.message
        });
      }
    }
  }, [token, error, selectedDetail]);

  // Handler untuk modal delete
  const openDeleteConfirm = (mc) => {
    setSelected(mc);
    setConfirmOpen(true);
  };

  const closeDeleteConfirm = () => {
    setConfirmOpen(false);
    setSelected(null);
    setDeleting(false);
  };

  const handleConfirmDelete = async () => {
    if (!selected) return;
    
    try {
      setDeleting(true);
      await removeMastercard(selected.nomc);
      await fetchMastercards({ page, limit, search });
      closeDeleteConfirm();
    } catch (err) {
      console.error("Gagal menghapus mastercard:", err);
      alert("Gagal menghapus mastercard. Cek console untuk detail.");
    } finally {
      setDeleting(false);
    }
  };

  // Handler untuk modal detail
  const openDetailModal = async (mc) => {
    setSelectedDetail(mc);
    setDetailOpen(true);
    await loadAdditionalData(mc.nomc);
  };

  const closeDetailModal = () => {
    setDetailOpen(false);
    setSelectedDetail(null);
    setAdditionalData({
      layers: [],
      pads: [],
      partisiPanjang: [],
      partisiLebar: [],
      loading: false,
      error: null
    });
  };

  // Handler untuk delete additional items
  const handleDeleteAdditional = async (type, id) => {
    if (!confirm(`Hapus ${type}?`)) return;

    try {
      switch(type) {
        case 'layer':
          await deleteLayer(token, id);
          break;
        case 'pad':
          await deletePad(token, id);
          break;
        case 'partisi_panjang':
          await deletePartisiPanjang(token, id);
          break;
        case 'partisi_lebar':
          await deletePartisiLebar(token, id);
          break;
      }
      // Reload additional data
      await loadAdditionalData(selectedDetail.nomc);
    } catch (err) {
      console.error(`Error deleting ${type}:`, err);
      alert(`Gagal menghapus ${type}`);
    }
  };

  // Render item detail helper
  const renderItemDetail = (item, isPartisi = false) => (
    <div className="bg-gray-50 dark:bg-gray-900/50 p-3 rounded border border-gray-200 dark:border-gray-700">
      {isPartisi ? (
        <>
          <div className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-medium">Ukuran Panjang:</span> {item.ukuran_panjang || '-'} cm
          </div>
          <div className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-medium">Ukuran Lebar:</span> {item.ukuran_lebar || '-'} cm
          </div>
          <div className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-medium">Qty:</span> {item.qty || '-'}
          </div>
        </>
      ) : (
        <>
          <div className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-medium">Ukuran:</span> {item.ukuran || '-'} cm
          </div>
          <div className="text-sm text-gray-700 dark:text-gray-300">
            <span className="font-medium">Qty:</span> {item.qty || '-'}
          </div>
        </>
      )}
    </div>
  );

  // Render modal delete
  const renderDeleteModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" 
        onClick={closeDeleteConfirm}
      />
      
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full border border-gray-200 dark:border-gray-700 transition-colors">
        {/* Warning Header */}
        <div className="p-6 text-center border-b border-gray-200 dark:border-gray-700">
          <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Konfirmasi Hapus</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Tindakan ini tidak dapat dibatalkan</p>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 mb-6 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">Anda yakin ingin menghapus mastercard ini?</p>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">NO MC:</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{selected?.nomc}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Nama Barang:</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{selected?.nama_barang}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={closeDeleteConfirm}
              disabled={deleting}
              className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2.5 px-4 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
            >
              Batal
            </button>
            <button
              onClick={handleConfirmDelete}
              disabled={deleting}
              className="flex-1 bg-red-600 dark:bg-red-700 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-red-700 dark:hover:bg-red-600 transition-colors disabled:opacity-50"
            >
              {deleting ? "Menghapus..." : "Ya, Hapus"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Blur style untuk konten utama saat modal terbuka
  const isAnyModalOpen = confirmOpen || detailOpen;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      {/* Konten utama dengan blur effect saat modal terbuka */}
      <div 
        className="transition-all duration-300"
        style={{
          filter: isAnyModalOpen ? 'blur(4px)' : 'none',
          pointerEvents: isAnyModalOpen ? 'none' : 'auto'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-colors">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mastercards</h1>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Manajemen mastercard produk</p>
                </div>
                <button
                  onClick={() => navigate("/mastercards/add")}
                  className="bg-green-600 dark:bg-green-700 hover:bg-green-700 dark:hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Tambah Mastercard
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="relative max-w-md">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Cari NO MC / Nama Barang..."
                  value={q}
                  onChange={(e) => {
                    setPage(1);
                    setQ(e.target.value);
                    setSearch(e.target.value);
                  }}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
                />
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 dark:border-green-500 mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-400">Memuat data...</p>
                </div>
              ) : error ? (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <p className="text-yellow-700 dark:text-yellow-400">⚠️ Backend offline - Menggunakan data dummy untuk development</p>
                </div>
              ) : null}

              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">No.</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">NO MC</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Nama Barang</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Customer</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Ukuran</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Type Box</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Flute</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Status</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {displayData.length === 0 && !loading ? (
                      <tr>
                        <td colSpan="9" className="p-8 text-center">
                          <div className="flex flex-col items-center gap-3">
                            <svg className="w-12 h-12 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <p className="text-gray-500 dark:text-gray-400 font-medium">Belum ada data Mastercard</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      displayData.map((mc, index) => (
                        <tr key={mc.nomc} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{(displayPagination.currentPage - 1) * limit + index + 1}</td>
                          <td className="p-3">
                            <span className="text-sm font-medium text-gray-900 dark:text-white">{mc.nomc}</span>
                          </td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{mc.nama_barang}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{mc.customer?.name || "-"}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">
                            {mc.panjang} × {mc.lebar} × {mc.tinggi}
                          </td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{mc.typeBox?.code || "-"}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{mc.flute?.kode_flute || "-"}</td>
                          <td className="p-3">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              mc.is_lock
                                ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                                : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                            }`}>
                              {mc.is_lock ? '🔒 Locked' : '🔓 Active'}
                            </span>
                          </td>
                          <td className="p-3">
                            <div className="flex gap-1">
                              <button
                                onClick={() => openDetailModal(mc)}
                                className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded transition-colors"
                                title="Detail"
                              >
                                👁️
                              </button>
                              <button
                                onClick={() => navigate(`/mastercards/clone/${mc.nomc}`)}
                                className="p-1.5 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 rounded transition-colors"
                                title="Edit"
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() => openDeleteConfirm(mc)}
                                className="p-1.5 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
                                title="Hapus"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Mobile/Tablet Card View */}
              <div className="lg:hidden space-y-4">
                {displayData.length === 0 && !loading ? (
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center border border-gray-200 dark:border-gray-700">
                    <svg className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Belum ada data Mastercard</p>
                  </div>
                ) : (
                  displayData.map((mc, index) => (
                    <div key={mc.nomc} className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
                      {/* Card Header */}
                      <div className="bg-gray-50 dark:bg-gray-700 p-4 border-b border-gray-200 dark:border-gray-600">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">#{(displayPagination.currentPage - 1) * limit + index + 1}</span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            mc.is_lock
                              ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                              : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                          }`}>
                            {mc.is_lock ? '🔒 Locked' : '🔓 Active'}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-gray-500 dark:text-gray-400">NO MC</div>
                          <div className="text-base font-semibold text-gray-900 dark:text-white">{mc.nomc}</div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-4 space-y-3">
                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Nama Barang</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{mc.nama_barang}</p>
                        </div>

                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Customer</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{mc.customer?.name || "-"}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Ukuran</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{mc.panjang} × {mc.lebar} × {mc.tinggi}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Type Box</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{mc.typeBox?.code || "-"}</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Flute</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{mc.flute?.kode_flute || "-"}</p>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="p-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            onClick={() => openDetailModal(mc)}
                            className="bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
                          >
                            👁️ Detail
                          </button>
                          <button
                            onClick={() => navigate(`/mastercards/clone/${mc.nomc}`)}
                            className="bg-yellow-600 dark:bg-yellow-700 hover:bg-yellow-700 dark:hover:bg-yellow-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
                          >
                            ✏️ Edit
                          </button>
                          <button
                            onClick={() => openDeleteConfirm(mc)}
                            className="bg-red-600 dark:bg-red-700 hover:bg-red-700 dark:hover:bg-red-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
                          >
                            🗑️ Hapus
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Pagination */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Menampilkan {((displayPagination.currentPage - 1) * limit) + 1} - {Math.min(displayPagination.currentPage * limit, displayPagination.totalItems)} dari {displayPagination.totalItems} data
                </span>
                <div className="flex gap-2">
                  <button
                    disabled={displayPagination.currentPage <= 1}
                    onClick={() => setPage(displayPagination.currentPage - 1)}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                  >
                    Prev
                  </button>
                  <span className="px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg font-medium">
                    {displayPagination.currentPage} / {displayPagination.totalPages}
                  </span>
                  <button
                    disabled={displayPagination.currentPage >= displayPagination.totalPages}
                    onClick={() => setPage(displayPagination.currentPage + 1)}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Detail */}
      {detailOpen && selectedDetail && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" 
            onClick={closeDetailModal}
          />
          
          <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-700 transition-colors">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Detail Mastercard</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">NO MC: {selectedDetail.nomc}</p>
                </div>
                <button
                  onClick={closeDetailModal}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Nama Barang</p>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedDetail.nama_barang}</p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Customer</p>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedDetail.customer?.name || "-"}</p>
                </div>
              </div>

              {/* Dimensions & Type */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Ukuran (P×L×T)</p>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">
                    {selectedDetail.panjang} × {selectedDetail.lebar} × {selectedDetail.tinggi}
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Type Box</p>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedDetail.typeBox?.code || "-"}</p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Flute</p>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedDetail.flute?.kode_flute || "-"}</p>
                </div>
              </div>

              {/* Colors */}
              {(selectedDetail.warna_1 || selectedDetail.warna_2 || selectedDetail.warna_3 || selectedDetail.warna_4) && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Warna:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedDetail.warna_1 && (
                      <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-3 py-1.5 rounded-lg text-sm font-medium">
                        Warna 1: {selectedDetail.warna_1}
                      </span>
                    )}
                    {selectedDetail.warna_2 && (
                      <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1.5 rounded-lg text-sm font-medium">
                        Warna 2: {selectedDetail.warna_2}
                      </span>
                    )}
                    {selectedDetail.warna_3 && (
                      <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-3 py-1.5 rounded-lg text-sm font-medium">
                        Warna 3: {selectedDetail.warna_3}
                      </span>
                    )}
                    {selectedDetail.warna_4 && (
                      <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-3 py-1.5 rounded-lg text-sm font-medium">
                        Warna 4: {selectedDetail.warna_4}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Paper Specs */}
              {(selectedDetail.innerPaper || selectedDetail.mediumPaper || selectedDetail.outerPaper) && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Paper Specification:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedDetail.innerPaper && (
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-200 dark:border-blue-800">
                        <div className="font-medium text-blue-700 dark:text-blue-400 text-sm">Inner Paper</div>
                        <div className="text-sm text-gray-900 dark:text-white mt-1">{selectedDetail.innerPaper.code || selectedDetail.innerPaper.name || '-'}</div>
                        {selectedDetail.innerPaper.paper_type && (
                          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{selectedDetail.innerPaper.paper_type}</div>
                        )}
                      </div>
                    )}
                    {selectedDetail.mediumPaper && (
                      <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-800">
                        <div className="font-medium text-green-700 dark:text-green-400 text-sm">Medium Paper</div>
                        <div className="text-sm text-gray-900 dark:text-white mt-1">{selectedDetail.mediumPaper.code || selectedDetail.mediumPaper.name || '-'}</div>
                        {selectedDetail.mediumPaper.paper_type && (
                          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{selectedDetail.mediumPaper.paper_type}</div>
                        )}
                      </div>
                    )}
                    {selectedDetail.outerPaper && (
                      <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg border border-orange-200 dark:border-orange-800">
                        <div className="font-medium text-orange-700 dark:text-orange-400 text-sm">Outer Paper</div>
                        <div className="text-sm text-gray-900 dark:text-white mt-1">{selectedDetail.outerPaper.code || selectedDetail.outerPaper.name || '-'}</div>
                        {selectedDetail.outerPaper.paper_type && (
                          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{selectedDetail.outerPaper.paper_type}</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Additional Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Joint Type</p>
                  <p className="text-sm text-gray-900 dark:text-white">{selectedDetail.joint_type || "-"}</p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Type Packing</p>
                  <p className="text-sm text-gray-900 dark:text-white">{selectedDetail.type_packing || "-"}</p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Pcs per Ikat</p>
                  <p className="text-sm text-gray-900 dark:text-white">{selectedDetail.pcs_per_ikat || "-"}</p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Status</p>
                  <span className={`inline-block px-3 py-1 rounded-md text-sm font-medium ${
                    selectedDetail.is_lock
                      ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                      : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                  }`}>
                    {selectedDetail.is_lock ? '🔒 Locked' : '🔓 Active'}
                  </span>
                </div>
              </div>

              {/* Data Tambahan */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Data Tambahan</h4>
                
                {additionalData.loading ? (
                  <div className="text-center py-8">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
                    <p className="mt-2 text-gray-600 dark:text-gray-400 text-sm">Memuat data tambahan...</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* LAYERS */}
                    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 dark:text-white mb-3 text-sm">Layers</h5>
                      {additionalData.layers.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Belum ada data layer</p>
                      ) : (
                        <div className="space-y-2">
                          {additionalData.layers.map((item, idx) => (
                            <div key={item.id || idx} className="relative">
                              {renderItemDetail(item)}
                              {!error && (
                                <button
                                  onClick={() => handleDeleteAdditional('layer', item.id)}
                                  className="absolute top-2 right-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-1 rounded text-sm"
                                  title="Hapus"
                                >
                                  🗑️
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* PADS */}
                    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 dark:text-white mb-3 text-sm">Pads</h5>
                      {additionalData.pads.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Belum ada data pad</p>
                      ) : (
                        <div className="space-y-2">
                          {additionalData.pads.map((item, idx) => (
                            <div key={item.id || idx} className="relative">
                              {renderItemDetail(item)}
                              {!error && (
                                <button
                                  onClick={() => handleDeleteAdditional('pad', item.id)}
                                  className="absolute top-2 right-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-1 rounded text-sm"
                                  title="Hapus"
                                >
                                  🗑️
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* PARTISI PANJANG */}
                    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 dark:text-white mb-3 text-sm">Partisi Panjang</h5>
                      {additionalData.partisiPanjang.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Belum ada data partisi panjang</p>
                      ) : (
                        <div className="space-y-2">
                          {additionalData.partisiPanjang.map((item, idx) => (
                            <div key={item.id || idx} className="relative">
                              {renderItemDetail(item, true)}
                              {!error && (
                                <button
                                  onClick={() => handleDeleteAdditional('partisi_panjang', item.id)}
                                  className="absolute top-2 right-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-1 rounded text-sm"
                                  title="Hapus"
                                >
                                  🗑️
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* PARTISI LEBAR */}
                    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                      <h5 className="font-medium text-gray-900 dark:text-white mb-3 text-sm">Partisi Lebar</h5>
                      {additionalData.partisiLebar.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Belum ada data partisi lebar</p>
                      ) : (
                        <div className="space-y-2">
                          {additionalData.partisiLebar.map((item, idx) => (
                            <div key={item.id || idx} className="relative">
                              {renderItemDetail(item, true)}
                              {!error && (
                                <button
                                  onClick={() => handleDeleteAdditional('partisi_lebar', item.id)}
                                  className="absolute top-2 right-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 p-1 rounded text-sm"
                                  title="Hapus"
                                >
                                  🗑️
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {additionalData.error && (
                  <div className="mt-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3">
                    <p className="text-red-700 dark:text-red-400 text-sm">
                      ⚠️ Error loading data tambahan: {additionalData.error}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Hapus */}
      {confirmOpen && renderDeleteModal()}
    </div>
  );
}