// src/pages/OrderPage.jsx
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useOrders } from "../hooks/useOrders";
import { uploadBuktiPenerimaan } from "../services/orderServices";

// Base URL backend - PORT 3001 sesuai dengan app.js
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export default function OrderPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const {
    orders,
    loading,
    removeOrder,
    pagination,
    page,
    limit,
    search,
    setPage,
    setSearch,
    fetchOrders,
    error,
  } = useOrders(token, 1, 10);

  const [q, setQ] = useState(search || "");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);

  // State untuk modal lihat bukti penerimaan
  const [buktiModalOpen, setBuktiModalOpen] = useState(false);
  const [selectedBukti, setSelectedBukti] = useState(null);
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  // State untuk modal sukses upload
  const [uploadSuccessOpen, setUploadSuccessOpen] = useState(false);
  const [uploadedOrderNoPo, setUploadedOrderNoPo] = useState("");

  // Fetch orders on mount and when params change
  useEffect(() => {
    fetchOrders({ page, limit, search });
  }, [page, limit, search, fetchOrders]);

  // Blur style untuk konten utama saat modal terbuka
  const isAnyModalOpen = confirmOpen || detailOpen || buktiModalOpen || uploadSuccessOpen;

  // Handler untuk modal delete
  const openDeleteConfirm = (order) => {
    setSelected(order);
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
      await removeOrder(selected.id);
      await fetchOrders({ page, limit, search });
      closeDeleteConfirm();
    } catch (err) {
      console.error("Gagal menghapus order:", err);
      alert("Gagal menghapus order. Cek console untuk detail.");
    } finally {
      setDeleting(false);
    }
  };

  // Handler untuk modal detail
  const openDetailModal = (order) => {
    setSelectedDetail(order);
    setDetailOpen(true);
  };

  const closeDetailModal = () => {
    setDetailOpen(false);
    setSelectedDetail(null);
  };

  // Handler untuk modal lihat bukti penerimaan
  const openBuktiModal = (order) => {
    setSelectedBukti(order);
    setBuktiModalOpen(true);
    setImageLoading(true);
    setImageError(false);
  };

  const closeBuktiModal = () => {
    setBuktiModalOpen(false);
    setSelectedBukti(null);
    setImageLoading(true);
    setImageError(false);
  };

  // Handler untuk modal sukses upload
  const closeUploadSuccessModal = () => {
    setUploadSuccessOpen(false);
    setUploadedOrderNoPo("");
  };

  // Fungsi untuk mendapatkan URL lengkap bukti penerimaan
  const getBuktiUrl = (buktiPath) => {
    if (!buktiPath) return null;
    
    if (buktiPath.startsWith('http://') || buktiPath.startsWith('https://')) {
      return buktiPath;
    }
    
    let cleanPath = buktiPath;
    
    if (!cleanPath.startsWith('/uploads') && !cleanPath.startsWith('uploads')) {
      cleanPath = `/uploads/${cleanPath}`;
    }
    
    if (!cleanPath.startsWith('/')) {
      cleanPath = `/${cleanPath}`;
    }
    
    return `${API_BASE_URL}${cleanPath}`;
  };

  // Cek apakah file adalah gambar berdasarkan extension
  const isImageFile = (url) => {
    if (!url) return false;
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp'];
    const lowerUrl = url.toLowerCase();
    return imageExtensions.some(ext => lowerUrl.includes(ext));
  };

  // Cek apakah file adalah PDF
  const isPdfFile = (url) => {
    if (!url) return false;
    return url.toLowerCase().includes('.pdf');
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

  const handleUploadBukti = async (order) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".jpg,.jpeg,.png,.pdf";

    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      try {
        await uploadBuktiPenerimaan(token, order.id, file);
        // Tampilkan modal sukses
        setUploadedOrderNoPo(order.no_po);
        setUploadSuccessOpen(true);
        fetchOrders({ page, limit, search });
      } catch (err) {
        console.error(err);
        alert("Gagal upload bukti");
      }
    };

    input.click();
  };

  // Calculate total
  const calculateTotal = (harga, qty) => {
    return parseFloat(harga) * parseInt(qty);
  };

  // Handler untuk set default print data dan navigate ke halaman print
  const handleSetPrintDefault = (order) => {
    localStorage.setItem('defaultPrintNoPo', order.no_po);
    navigate('/print');
  };

  // Render modal sukses upload bukti
  const renderUploadSuccessModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" 
        onClick={closeUploadSuccessModal}
      />
      
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full border border-gray-200 dark:border-gray-700 transition-colors">
        {/* Success Icon */}
        <div className="p-6 text-center border-b border-gray-200 dark:border-gray-700">
          <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Upload Berhasil</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Bukti penerimaan telah tersimpan</p>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 mb-6 border border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-1">Nomor PO</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">{uploadedOrderNoPo}</p>
          </div>

          <button
            onClick={closeUploadSuccessModal}
            className="w-full bg-green-600 dark:bg-green-700 hover:bg-green-700 dark:hover:bg-green-600 text-white py-2.5 px-4 rounded-lg font-medium transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );

  // Render modal detail
  const renderDetailModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" 
        onClick={closeDetailModal}
      />
      
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-700 transition-colors">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Detail Order</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Informasi lengkap pesanan</p>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {/* NO PO */}
            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Nomor PO</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{selectedDetail.no_po}</p>
            </div>

            {/* NO MC */}
            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Nomor MC</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{selectedDetail.no_mc}</p>
            </div>
          </div>

          {/* Customer & Product Info */}
          <div className="space-y-4 mb-6">
            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Customer</p>
              <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedDetail.mastercard?.customer?.name || "-"}</p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Nama Barang</p>
              <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedDetail.mastercard?.nama_barang || "-"}</p>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Harga Satuan</p>
              <p className="text-base font-semibold text-gray-900 dark:text-white">{formatCurrency(selectedDetail.harga)}</p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Quantity</p>
              <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedDetail.qty} <span className="text-sm text-gray-500 dark:text-gray-400">pcs</span></p>
            </div>

            <div className="bg-green-50 dark:bg-green-900/30 rounded-lg p-4 border border-green-200 dark:border-green-800">
              <p className="text-xs text-green-700 dark:text-green-400 uppercase tracking-wider font-medium mb-2">Total Harga</p>
              <p className="text-base font-semibold text-green-700 dark:text-green-400">{formatCurrency(calculateTotal(selectedDetail.harga, selectedDetail.qty))}</p>
            </div>
          </div>

          {/* Status & Creator */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Status</p>
              <span className={`inline-block px-3 py-1 rounded-md text-sm font-medium ${
                selectedDetail.status === 'berhasil'
                  ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                  : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
              }`}>
                {selectedDetail.status || 'pending'}
              </span>
            </div>

            <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Dibuat Oleh</p>
              <p className="font-semibold text-gray-900 dark:text-white">{selectedDetail.creator?.name || '-'}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{selectedDetail.creator?.email || '-'}</p>
            </div>
          </div>
        </div>
      </div>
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
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">Anda yakin ingin menghapus order ini?</p>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">NO PO:</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{selected?.no_po}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">NO MC:</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{selected?.no_mc}</span>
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

  // Render modal bukti penerimaan
  const renderBuktiModal = () => {
    const buktiUrl = getBuktiUrl(selectedBukti.bukti_penerimaan);
    const isImage = isImageFile(buktiUrl);
    const isPdf = isPdfFile(buktiUrl);

    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div 
          className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" 
          onClick={closeBuktiModal}
        />
        
        <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-700 transition-colors">
          {/* Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Bukti Penerimaan</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">NO PO: {selectedBukti.no_po}</p>
              </div>
              <button
                onClick={closeBuktiModal}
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
            {isImage ? (
              <div className="relative rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700">
                {imageLoading && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                  </div>
                )}
                {imageError && (
                  <div className="p-8 text-center">
                    <p className="text-red-600 dark:text-red-400 font-semibold">Gagal memuat gambar</p>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">URL: {buktiUrl}</p>
                  </div>
                )}
                <img
                  src={buktiUrl}
                  alt="Bukti Penerimaan"
                  onLoad={() => setImageLoading(false)}
                  onError={() => {
                    setImageLoading(false);
                    setImageError(true);
                  }}
                  className={`w-full h-auto ${imageLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
                />
              </div>
            ) : isPdf ? (
              <div className="rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                <iframe
                  src={buktiUrl}
                  className="w-full h-[600px] bg-white dark:bg-gray-900"
                  title="Bukti Penerimaan PDF"
                />
              </div>
            ) : (
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-8 text-center border border-gray-200 dark:border-gray-700">
                <svg className="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <p className="text-gray-700 dark:text-gray-300 font-semibold mb-2">Preview tidak tersedia</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">File: {selectedBukti.bukti_penerimaan}</p>
                <a
                  href={buktiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 dark:bg-blue-700 text-white py-2 px-6 rounded-lg font-medium hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
                >
                  Download File
                </a>
              </div>
            )}

            {/* Download Button for Images */}
            {isImage && !imageError && (
              <div className="mt-4 text-center">
                <a
                  href={buktiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-600 text-white py-2.5 px-6 rounded-lg font-medium transition-colors"
                >
                  Buka di Tab Baru
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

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
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Orders</h1>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Manajemen pesanan dan order</p>
                </div>
                <button
                  onClick={() => navigate("/orders/add")}
                  className="bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Tambah Order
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
                  placeholder="Cari NO PO / NO MC..."
                  value={q}
                  onChange={(e) => {
                    setPage(1);
                    setQ(e.target.value);
                    setSearch(e.target.value);
                  }}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
                />
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-500 mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-400">Memuat data...</p>
                </div>
              ) : error ? (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                  <p className="text-red-700 dark:text-red-400">Error: {error}</p>
                </div>
              ) : null}

              {/* Desktop Table View */}
              <div className="hidden lg:block overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">No.</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">NO PO</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">NO MC</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Customer</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Nama Barang</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Harga</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Qty</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Total</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Status</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Dibuat Oleh</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {orders.length === 0 && !loading ? (
                      <tr>
                        <td colSpan="11" className="p-8 text-center">
                          <div className="flex flex-col items-center gap-3">
                            <svg className="w-12 h-12 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                            </svg>
                            <p className="text-gray-500 dark:text-gray-400 font-medium">Belum ada data Order</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      orders.map((order, index) => (
                        <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{(pagination.currentPage - 1) * limit + index + 1}</td>
                          <td className="p-3">
                            <span className="text-sm font-medium text-gray-900 dark:text-white">{order.no_po}</span>
                          </td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{order.no_mc}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{order.mastercard?.customer?.name || "-"}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{order.mastercard?.nama_barang || "-"}</td>
                          <td className="p-3 text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(order.harga)}</td>
                          <td className="p-3 text-sm font-medium text-gray-900 dark:text-white">{order.qty}</td>
                          <td className="p-3 text-sm font-semibold text-green-600 dark:text-green-400">{formatCurrency(calculateTotal(order.harga, order.qty))}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                order.status === 'berhasil'
                                  ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                                  : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                              }`}
                            >
                              {order.status || 'pending'}
                            </span>
                          </td>
                          <td className="p-3">
                            <div className="text-xs">
                              <div className="font-medium text-gray-900 dark:text-white">{order.creator?.name || '-'}</div>
                              <div className="text-gray-500 dark:text-gray-400">{order.creator?.email || '-'}</div>
                            </div>
                          </td>
                          <td className="p-3">
                            <div className="flex gap-1">
                              <button
                                onClick={() => openDetailModal(order)}
                                className="p-1.5 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30 rounded transition-colors"
                                title="Detail"
                              >
                                👁️
                              </button>
                              <button
                                onClick={() => handleSetPrintDefault(order)}
                                className="p-1.5 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded transition-colors"
                                title="Cetak"
                              >
                                🖨️
                              </button>
                              <button
                                onClick={() => handleUploadBukti(order)}
                                disabled={order.status === 'berhasil'}
                                className="p-1.5 text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/30 disabled:opacity-40 disabled:cursor-not-allowed rounded transition-colors"
                                title="Upload Bukti"
                              >
                                📎
                              </button>
                              <button
                                onClick={() => openBuktiModal(order)}
                                disabled={!order.bukti_penerimaan}
                                className={`p-1.5 rounded transition-colors ${
                                  order.bukti_penerimaan
                                    ? 'text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30'
                                    : 'text-gray-300 dark:text-gray-700 cursor-not-allowed'
                                }`}
                                title={order.bukti_penerimaan ? "Lihat Bukti" : "Belum ada bukti"}
                              >
                                📄
                              </button>
                              <button
                                onClick={() => openDeleteConfirm(order)}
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
                {orders.length === 0 && !loading ? (
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center border border-gray-200 dark:border-gray-700">
                    <svg className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Belum ada data Order</p>
                  </div>
                ) : (
                  orders.map((order, index) => (
                    <div key={order.id} className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
                      {/* Card Header */}
                      <div className="bg-gray-50 dark:bg-gray-700 p-4 border-b border-gray-200 dark:border-gray-600">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">#{(pagination.currentPage - 1) * limit + index + 1}</span>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            order.status === 'berhasil'
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                              : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                          }`}>
                            {order.status || 'pending'}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-gray-500 dark:text-gray-400">NO PO</div>
                          <div className="text-base font-semibold text-gray-900 dark:text-white">{order.no_po}</div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-4 space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">NO MC</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{order.no_mc}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Qty</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{order.qty} pcs</p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Customer</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{order.mastercard?.customer?.name || "-"}</p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Nama Barang</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{order.mastercard?.nama_barang || "-"}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Harga</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(order.harga)}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Total</p>
                            <p className="text-sm font-semibold text-green-600 dark:text-green-400">{formatCurrency(calculateTotal(order.harga, order.qty))}</p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Dibuat Oleh</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{order.creator?.name || '-'}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{order.creator?.email || '-'}</p>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="p-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => openDetailModal(order)}
                            className="bg-green-600 dark:bg-green-700 hover:bg-green-700 dark:hover:bg-green-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
                          >
                            👁️ Detail
                          </button>
                          <button
                            onClick={() => handleSetPrintDefault(order)}
                            className="bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
                          >
                            🖨️ Cetak
                          </button>
                          <button
                            onClick={() => handleUploadBukti(order)}
                            disabled={order.status === 'berhasil'}
                            className="bg-purple-600 dark:bg-purple-700 hover:bg-purple-700 dark:hover:bg-purple-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1"
                          >
                            📎 Upload
                          </button>
                          <button
                            onClick={() => openBuktiModal(order)}
                            disabled={!order.bukti_penerimaan}
                            className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1 ${
                              order.bukti_penerimaan
                                ? 'bg-indigo-600 dark:bg-indigo-700 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white'
                                : 'bg-gray-200 dark:bg-gray-600 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                            }`}
                          >
                            📄 {order.bukti_penerimaan ? 'Lihat' : 'Kosong'}
                          </button>
                          <button
                            onClick={() => openDeleteConfirm(order)}
                            className="col-span-2 bg-red-600 dark:bg-red-700 hover:bg-red-700 dark:hover:bg-red-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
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
                  Menampilkan {((pagination.currentPage - 1) * limit) + 1} - {Math.min(pagination.currentPage * limit, pagination.totalItems)} dari {pagination.totalItems} data
                </span>
                <div className="flex gap-2">
                  <button
                    disabled={pagination.currentPage <= 1}
                    onClick={() => setPage(pagination.currentPage - 1)}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                  >
                    Prev
                  </button>
                  <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg font-medium">
                    {pagination.currentPage} / {pagination.totalPages}
                  </span>
                  <button
                    disabled={pagination.currentPage >= pagination.totalPages}
                    onClick={() => setPage(pagination.currentPage + 1)}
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
      {detailOpen && selectedDetail && renderDetailModal()}

      {/* Modal Konfirmasi Hapus */}
      {confirmOpen && renderDeleteModal()}

      {/* Modal Lihat Bukti Penerimaan */}
      {buktiModalOpen && selectedBukti && renderBuktiModal()}

      {/* Modal Sukses Upload */}
      {uploadSuccessOpen && renderUploadSuccessModal()}
    </div>
  );
}