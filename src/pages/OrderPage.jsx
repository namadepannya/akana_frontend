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
  const contentBlurStyle = {
    transition: "filter 200ms ease, opacity 200ms ease",
    filter: isAnyModalOpen ? "blur(4px) brightness(0.85)" : "none",
    pointerEvents: isAnyModalOpen ? "none" : "auto",
    userSelect: isAnyModalOpen ? "none" : "auto",
  };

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      aria-modal="true"
      role="dialog"
    >
      <div className="absolute inset-0 bg-black opacity-30" onClick={closeUploadSuccessModal} />
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md p-6 z-10">
        {/* Icon Sukses */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
        </div>
        
        <h3 className="text-lg font-semibold text-center text-gray-800 mb-2">
          Bukti Berhasil Diupload!
        </h3>
        <p className="text-sm text-gray-600 text-center mb-6">
          Bukti penerimaan untuk order <span className="font-medium">"{uploadedOrderNoPo}"</span> telah berhasil diupload.
        </p>
        
        <div className="flex justify-center">
          <button
            onClick={closeUploadSuccessModal}
            className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );

  // Render modal konfirmasi delete
  const renderDeleteModal = () => (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      aria-modal="true"
      role="dialog"
    >
      <div className="absolute inset-0 bg-black opacity-30" onClick={closeDeleteConfirm} />
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md p-6 z-10">
        <h3 className="text-lg font-semibold text-red-600 mb-2">Konfirmasi Hapus</h3>
        <p className="mb-4">
          Hapus Order <strong>{selected?.no_po}</strong>?
        </p>
        <div className="flex gap-2">
          <button
            onClick={handleConfirmDelete}
            disabled={deleting}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 disabled:opacity-50"
          >
            {deleting ? 'Menghapus...' : 'Hapus'}
          </button>
          <button
            onClick={closeDeleteConfirm}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );

  // Render modal detail
  const renderDetailModal = () => (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      aria-modal="true"
      role="dialog"
    >
      <div className="absolute inset-0 bg-black opacity-30" onClick={closeDetailModal} />
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto z-10">
        <div className="sticky top-0 bg-white border-b p-6 z-20">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Detail Order - {selectedDetail?.no_po}</h2>
            <button
              onClick={closeDetailModal}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Data Order */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div><strong>NO PO:</strong> {selectedDetail?.no_po}</div>
            <div><strong>NO MC:</strong> {selectedDetail?.no_mc}</div>
            <div><strong>Harga:</strong> {formatCurrency(selectedDetail?.harga || 0)}</div>
            <div><strong>Quantity:</strong> {selectedDetail?.qty || 0}</div>
            <div className="md:col-span-2">
              <strong>Total:</strong> {formatCurrency(calculateTotal(selectedDetail?.harga || 0, selectedDetail?.qty || 0))}
            </div>
          </div>

          {/* Data Mastercard */}
          {selectedDetail?.mastercard && (
            <div className="border-t pt-6">
              <h3 className="font-semibold mb-4 text-lg">Informasi Mastercard</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div><strong>Customer:</strong> {selectedDetail.mastercard.customer?.name || "-"}</div>
                <div><strong>Nama Barang:</strong> {selectedDetail.mastercard.nama_barang}</div>
                <div><strong>Type Box:</strong> {selectedDetail.mastercard.typeBox?.code || "-"}</div>
                <div><strong>Flute:</strong> {selectedDetail.mastercard.flute?.kode_flute || "-"}</div>
                <div>
                  <strong>Ukuran:</strong> {selectedDetail.mastercard.panjang} × {selectedDetail.mastercard.lebar} × {selectedDetail.mastercard.tinggi} mm
                </div>
                <div><strong>Joint Type:</strong> {selectedDetail.mastercard.joint_type || "-"}</div>
                <div><strong>Type Packing:</strong> {selectedDetail.mastercard.type_packing || "-"}</div>
                <div><strong>Pcs per Ikat:</strong> {selectedDetail.mastercard.pcs_per_ikat || "-"}</div>
              </div>

              {/* Paper Specs */}
              {(selectedDetail.mastercard.innerPaper || selectedDetail.mastercard.mediumPaper || selectedDetail.mastercard.outerPaper) && (
                <div className="mb-4">
                  <h4 className="font-medium mb-2">Paper Specification:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {selectedDetail.mastercard.innerPaper && (
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="font-medium text-blue-800">Inner Paper</div>
                        <div className="text-sm">{selectedDetail.mastercard.innerPaper.code || selectedDetail.mastercard.innerPaper.name || '-'}</div>
                      </div>
                    )}
                    {selectedDetail.mastercard.mediumPaper && (
                      <div className="bg-green-50 p-3 rounded">
                        <div className="font-medium text-green-800">Medium Paper</div>
                        <div className="text-sm">{selectedDetail.mastercard.mediumPaper.code || selectedDetail.mastercard.mediumPaper.name || '-'}</div>
                      </div>
                    )}
                    {selectedDetail.mastercard.outerPaper && (
                      <div className="bg-orange-50 p-3 rounded">
                        <div className="font-medium text-orange-800">Outer Paper</div>
                        <div className="text-sm">{selectedDetail.mastercard.outerPaper.code || selectedDetail.mastercard.outerPaper.name || '-'}</div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Warna */}
              {(selectedDetail.mastercard.warna_1 || selectedDetail.mastercard.warna_2 || selectedDetail.mastercard.warna_3 || selectedDetail.mastercard.warna_4) && (
                <div>
                  <h4 className="font-medium mb-2">Warna:</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {selectedDetail.mastercard.warna_1 && <span className="bg-gray-100 px-3 py-1 rounded text-sm">Warna 1: {selectedDetail.mastercard.warna_1}</span>}
                    {selectedDetail.mastercard.warna_2 && <span className="bg-gray-100 px-3 py-1 rounded text-sm">Warna 2: {selectedDetail.mastercard.warna_2}</span>}
                    {selectedDetail.mastercard.warna_3 && <span className="bg-gray-100 px-3 py-1 rounded text-sm">Warna 3: {selectedDetail.mastercard.warna_3}</span>}
                    {selectedDetail.mastercard.warna_4 && <span className="bg-gray-100 px-3 py-1 rounded text-sm">Warna 4: {selectedDetail.mastercard.warna_4}</span>}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Render modal lihat bukti penerimaan (disederhanakan)
  const renderBuktiModal = () => {
    const buktiPath = selectedBukti?.bukti_penerimaan;
    const buktiUrl = getBuktiUrl(buktiPath);
    
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        aria-modal="true"
        role="dialog"
      >
        <div className="absolute inset-0 bg-black opacity-30" onClick={closeBuktiModal} />
        <div className="relative bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] overflow-hidden z-10">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b p-4 z-20">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold">Bukti Penerimaan</h2>
                <p className="text-sm text-gray-600">Order: <span className="font-medium">{selectedBukti?.no_po}</span></p>
              </div>
              <button
                onClick={closeBuktiModal}
                className="text-gray-500 hover:text-gray-700 text-2xl leading-none p-1"
              >
                ×
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
            {buktiUrl ? (
              <div className="flex flex-col items-center">
                {isImageFile(buktiPath) ? (
                  // Tampilkan Gambar
                  <div className="w-full flex flex-col items-center">
                    {/* Loading indicator */}
                    {imageLoading && !imageError && (
                      <div className="flex flex-col items-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mb-4"></div>
                        <p className="text-gray-500">Memuat gambar...</p>
                      </div>
                    )}
                    
                    {/* Error state */}
                    {imageError && (
                      <div className="text-center py-8 bg-red-50 rounded-lg w-full">
                        <div className="text-5xl mb-4">⚠️</div>
                        <p className="text-red-600 font-medium mb-4">Gagal memuat gambar</p>
                        <a
                          href={buktiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                        >
                          Coba Buka Manual
                        </a>
                      </div>
                    )}
                    
                    {/* Gambar */}
                    <img
                      src={buktiUrl}
                      alt={`Bukti Penerimaan - ${selectedBukti?.no_po}`}
                      className={`max-w-full h-auto rounded-lg shadow-lg border ${imageLoading || imageError ? 'hidden' : 'block'}`}
                      style={{ maxHeight: '60vh' }}
                      onLoad={() => {
                        setImageLoading(false);
                        setImageError(false);
                      }}
                      onError={() => {
                        setImageLoading(false);
                        setImageError(true);
                      }}
                    />
                  </div>
                ) : isPdfFile(buktiPath) ? (
                  // Tampilkan PDF
                  <div className="w-full">
                    <div className="bg-gray-100 rounded-lg p-2">
                      <iframe
                        src={buktiUrl}
                        title={`Bukti Penerimaan PDF - ${selectedBukti?.no_po}`}
                        className="w-full rounded border bg-white"
                        style={{ height: '60vh' }}
                      />
                    </div>
                  </div>
                ) : (
                  // File lainnya
                  <div className="text-center py-8 bg-gray-50 rounded-lg w-full">
                    <div className="text-6xl mb-4">📎</div>
                    <p className="text-gray-600 mb-2">File bukti penerimaan tersedia</p>
                  </div>
                )}
              </div>
            ) : (
              // Tidak ada bukti
              <div className="text-center py-12">
                <div className="text-6xl mb-4 opacity-50">📭</div>
                <p className="text-gray-500 text-lg">Belum ada bukti penerimaan yang diupload</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-gray-50 border-t p-4">
            <div className="flex justify-end gap-3">
              {buktiUrl && (
                <a
                  href={buktiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                >
                  <span>🔗</span>
                  <span>Buka di Tab Baru</span>
                </a>
              )}
              <button
                onClick={closeBuktiModal}
                className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative">
      {/* Konten utama dengan blur effect saat modal terbuka */}
      <div style={contentBlurStyle}>
        <div className="p-6">
          <div className="bg-white rounded-lg shadow">
            {/* Header */}
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
                <button
                  onClick={() => navigate("/orders/add")}
                  className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                >
                  + Tambah Order
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="p-6 border-b">
              <input
                type="text"
                placeholder="Cari NO PO / NO MC..."
                value={q}
                onChange={(e) => {
                  setPage(1);
                  setQ(e.target.value);
                  setSearch(e.target.value);
                }}
                className="border border-gray-300 p-2 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              {loading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
                  <p className="mt-2 text-gray-600">Memuat data...</p>
                </div>
              ) : error ? (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-700">Error: {error}</p>
                </div>
              ) : null}

              {/* Table */}
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="w-full text-left">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-3 font-semibold">No.</th>
                      <th className="p-3 font-semibold">NO PO</th>
                      <th className="p-3 font-semibold">NO MC</th>
                      <th className="p-3 font-semibold">Customer</th>
                      <th className="p-3 font-semibold">Nama Barang</th>
                      <th className="p-3 font-semibold">Harga</th>
                      <th className="p-3 font-semibold">Qty</th>
                      <th className="p-3 font-semibold">Total</th>
                      <th className="p-3 font-semibold">Status</th>
                      <th className="p-3 font-semibold">Dibuat Oleh</th>
                      <th className="p-3 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.length === 0 && !loading ? (
                      <tr>
                        <td colSpan="11" className="p-4 text-center text-gray-500">
                          Belum ada data Order
                        </td>
                      </tr>
                    ) : (
                      orders.map((order, index) => (
                        <tr key={order.id} className="border-t hover:bg-gray-50">
                          <td className="p-3">{(pagination.currentPage - 1) * limit + index + 1}</td>
                          <td className="p-3 font-medium">{order.no_po}</td>
                          <td className="p-3">{order.no_mc}</td>
                          <td className="p-3">{order.mastercard?.customer?.name || "-"}</td>
                          <td className="p-3">{order.mastercard?.nama_barang || "-"}</td>
                          <td className="p-3">{formatCurrency(order.harga)}</td>
                          <td className="p-3">{order.qty}</td>
                          <td className="p-3 font-semibold">{formatCurrency(calculateTotal(order.harga, order.qty))}</td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-1 rounded text-sm font-medium
                                ${order.status === 'berhasil'
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-yellow-100 text-yellow-700'
                                }`}
                            >
                              {order.status || 'pending'}
                            </span>
                          </td>
                          <td className="p-3">
                            <div className="text-sm">
                              <div className="font-medium text-gray-900">
                                {order.creator?.name || '-'}
                              </div>
                              <div className="text-gray-500 text-xs">
                                {order.creator?.email || '-'}
                              </div>
                            </div>
                          </td>
                          <td className="p-3">
                            <div className="flex gap-1">
                              <button
                                onClick={() => openDetailModal(order)}
                                className="p-1 text-green-600 hover:text-green-800 transition-colors"
                                title="Detail"
                              >
                                👁️
                              </button>
                              <button
                                onClick={() => handleSetPrintDefault(order)}
                                className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
                                title="Cetak - Buka halaman print untuk order ini"
                              >
                                🖨️
                              </button>
                              <button
                                onClick={() => handleUploadBukti(order)}
                                disabled={order.status === 'berhasil'}
                                className="p-1 text-purple-600 hover:text-purple-800 disabled:opacity-40"
                                title="Upload Bukti Penerimaan"
                              >
                                📎
                              </button>
                              {/* Tombol Lihat Bukti Penerimaan */}
                              <button
                                onClick={() => openBuktiModal(order)}
                                disabled={!order.bukti_penerimaan}
                                className={`p-1 transition-colors ${
                                  order.bukti_penerimaan
                                    ? 'text-indigo-600 hover:text-indigo-800'
                                    : 'text-gray-300 cursor-not-allowed'
                                }`}
                                title={order.bukti_penerimaan ? "Lihat Bukti Penerimaan" : "Belum ada bukti penerimaan"}
                              >
                                📄
                              </button>
                              {/* ❌ NO EDIT BUTTON - Order tidak bisa diubah */}
                              <button
                                onClick={() => openDeleteConfirm(order)}
                                className="p-1 text-red-600 hover:text-red-800 transition-colors"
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

              {/* Pagination */}
              <div className="flex justify-between items-center mt-4">
                <span className="text-sm text-gray-600">
                  Menampilkan {((pagination.currentPage - 1) * limit) + 1} - {Math.min(pagination.currentPage * limit, pagination.totalItems)} dari {pagination.totalItems} data
                </span>
                <div className="flex gap-2">
                  <button
                    disabled={pagination.currentPage <= 1}
                    onClick={() => setPage(pagination.currentPage - 1)}
                    className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
                  >
                    Prev
                  </button>
                  <span className="px-3 py-1 bg-orange-100 rounded">
                    {pagination.currentPage} / {pagination.totalPages}
                  </span>
                  <button
                    disabled={pagination.currentPage >= pagination.totalPages}
                    onClick={() => setPage(pagination.currentPage + 1)}
                    className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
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