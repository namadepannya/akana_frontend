// src/pages/OrderPage.jsx
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useOrders } from "../hooks/useOrders";
import { uploadBuktiPenerimaan } from "../services/orderServices";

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
  const [buktiModalOpen, setBuktiModalOpen] = useState(false);
  const [selectedBukti, setSelectedBukti] = useState(null);
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [uploadSuccessOpen, setUploadSuccessOpen] = useState(false);
  const [uploadedOrderNoPo, setUploadedOrderNoPo] = useState("");

  useEffect(() => {
    fetchOrders({ page, limit, search });
  }, [page, limit, search, fetchOrders]);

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

  const openDetailModal = (order) => {
    setSelectedDetail(order);
    setDetailOpen(true);
  };

  const closeDetailModal = () => {
    setDetailOpen(false);
    setSelectedDetail(null);
  };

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

  const closeUploadSuccessModal = () => {
    setUploadSuccessOpen(false);
    setUploadedOrderNoPo("");
  };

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

  const isImageFile = (url) => {
    if (!url) return false;
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp'];
    const lowerUrl = url.toLowerCase();
    return imageExtensions.some(ext => lowerUrl.includes(ext));
  };

  const isPdfFile = (url) => {
    if (!url) return false;
    return url.toLowerCase().includes('.pdf');
  };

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

  const calculateTotal = (harga, qty) => {
    return parseFloat(harga) * parseInt(qty);
  };

  const handleSetPrintDefault = (order) => {
    localStorage.setItem('defaultPrintNoPo', order.no_po);
    navigate('/print');
  };

  // Modal Upload Success
  const renderUploadSuccessModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" onClick={closeUploadSuccessModal} />
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full border border-gray-200 dark:border-gray-700 transition-colors">
        <div className="p-6 text-center">
          <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Bukti Berhasil Diupload!</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            Bukti penerimaan untuk order <span className="font-medium">"{uploadedOrderNoPo}"</span> telah berhasil diupload.
          </p>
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

  // Modal Delete
  const renderDeleteModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" onClick={closeDeleteConfirm} />
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full border border-gray-200 dark:border-gray-700 transition-colors">
        <div className="p-6 text-center border-b border-gray-200 dark:border-gray-700">
          <div className="mx-auto w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-4">
            <svg className="w-10 h-10 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Konfirmasi Hapus</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Tindakan ini tidak dapat dibatalkan</p>
        </div>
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
              className="flex-1 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-700 dark:text-white py-2.5 px-4 rounded-lg font-medium transition-colors disabled:opacity-50"
            >
              Batal
            </button>
            <button
              onClick={handleConfirmDelete}
              disabled={deleting}
              className="flex-1 bg-red-600 dark:bg-red-700 hover:bg-red-700 dark:hover:bg-red-600 text-white py-2.5 px-4 rounded-lg font-medium transition-colors disabled:opacity-50"
            >
              {deleting ? 'Menghapus...' : 'Hapus'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Modal Detail - SESUAI DENGAN MASTERCARDPAGE
  const renderDetailModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" onClick={closeDetailModal} />
      
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-700 transition-colors">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Detail Order</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">NO PO: {selectedDetail.no_po} | NO MC: {selectedDetail.no_mc}</p>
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
          {/* Order Info */}
          <div className="mb-6">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 border-b border-gray-200 dark:border-gray-700 pb-2">Informasi Order</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Status</p>
                <span className={`inline-block px-3 py-1.5 rounded-lg text-sm font-medium ${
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

          {/* Mastercard Info - SAMA DENGAN MASTERCARDPAGE */}
          {selectedDetail?.mastercard && (
            <div>
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 border-b border-gray-200 dark:border-gray-700 pb-2">Informasi Mastercard</h4>

              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Nama Barang</p>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedDetail.mastercard.nama_barang}</p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Customer</p>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedDetail.mastercard.customer?.name || "-"}</p>
                </div>
              </div>

              {/* Dimensions & Type */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Ukuran (P×L×T)</p>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">
                    {selectedDetail.mastercard.panjang} × {selectedDetail.mastercard.lebar} × {selectedDetail.mastercard.tinggi}
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Type Box</p>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedDetail.mastercard.typeBox?.code || "-"}</p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Flute</p>
                  <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedDetail.mastercard.flute?.kode_flute || "-"}</p>
                </div>
              </div>

              {/* Colors */}
              {(selectedDetail.mastercard.warna_1 || selectedDetail.mastercard.warna_2 || selectedDetail.mastercard.warna_3 || selectedDetail.mastercard.warna_4) && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Warna:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedDetail.mastercard.warna_1 && (
                      <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-3 py-1.5 rounded-lg text-sm font-medium">
                        Warna 1: {selectedDetail.mastercard.warna_1}
                      </span>
                    )}
                    {selectedDetail.mastercard.warna_2 && (
                      <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1.5 rounded-lg text-sm font-medium">
                        Warna 2: {selectedDetail.mastercard.warna_2}
                      </span>
                    )}
                    {selectedDetail.mastercard.warna_3 && (
                      <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-3 py-1.5 rounded-lg text-sm font-medium">
                        Warna 3: {selectedDetail.mastercard.warna_3}
                      </span>
                    )}
                    {selectedDetail.mastercard.warna_4 && (
                      <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 px-3 py-1.5 rounded-lg text-sm font-medium">
                        Warna 4: {selectedDetail.mastercard.warna_4}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Paper Specs */}
              {(selectedDetail.mastercard.innerPaper || selectedDetail.mastercard.mediumPaper || selectedDetail.mastercard.outerPaper) && (
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Paper Specification:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {selectedDetail.mastercard.innerPaper && (
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-200 dark:border-blue-800">
                        <div className="font-medium text-blue-700 dark:text-blue-400 text-sm">Inner Paper</div>
                        <div className="text-sm text-gray-900 dark:text-white mt-1">{selectedDetail.mastercard.innerPaper.code || selectedDetail.mastercard.innerPaper.name || '-'}</div>
                        {selectedDetail.mastercard.innerPaper.paper_type && (
                          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{selectedDetail.mastercard.innerPaper.paper_type}</div>
                        )}
                      </div>
                    )}
                    {selectedDetail.mastercard.mediumPaper && (
                      <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-800">
                        <div className="font-medium text-green-700 dark:text-green-400 text-sm">Medium Paper</div>
                        <div className="text-sm text-gray-900 dark:text-white mt-1">{selectedDetail.mastercard.mediumPaper.code || selectedDetail.mastercard.mediumPaper.name || '-'}</div>
                        {selectedDetail.mastercard.mediumPaper.paper_type && (
                          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{selectedDetail.mastercard.mediumPaper.paper_type}</div>
                        )}
                      </div>
                    )}
                    {selectedDetail.mastercard.outerPaper && (
                      <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg border border-orange-200 dark:border-orange-800">
                        <div className="font-medium text-orange-700 dark:text-orange-400 text-sm">Outer Paper</div>
                        <div className="text-sm text-gray-900 dark:text-white mt-1">{selectedDetail.mastercard.outerPaper.code || selectedDetail.mastercard.outerPaper.name || '-'}</div>
                        {selectedDetail.mastercard.outerPaper.paper_type && (
                          <div className="text-xs text-gray-600 dark:text-gray-400 mt-1">{selectedDetail.mastercard.outerPaper.paper_type}</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Additional Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Joint Type</p>
                  <p className="text-sm text-gray-900 dark:text-white">{selectedDetail.mastercard.joint_type || "-"}</p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Type Packing</p>
                  <p className="text-sm text-gray-900 dark:text-white">{selectedDetail.mastercard.type_packing || "-"}</p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Pcs per Ikat</p>
                  <p className="text-sm text-gray-900 dark:text-white">{selectedDetail.mastercard.pcs_per_ikat || "-"}</p>
                </div>
              </div>

              {/* Data Tambahan */}
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6">
                <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Data Tambahan</h4>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* LAYERS */}
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/30">
                    <h5 className="font-medium text-gray-900 dark:text-white mb-3 text-sm">Layers</h5>
                    {!selectedDetail.mastercard.layers || selectedDetail.mastercard.layers.length === 0 ? (
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Belum ada data layer</p>
                    ) : (
                      <div className="space-y-2">
                        {selectedDetail.mastercard.layers.map((item, idx) => (
                          <div key={item.id || idx} className="bg-white dark:bg-gray-800 p-3 rounded border border-gray-200 dark:border-gray-700">
                            <div className="text-sm text-gray-700 dark:text-gray-300">
                              <span className="font-medium">Ukuran:</span> {item.ukuran || '-'} mm
                            </div>
                            <div className="text-sm text-gray-700 dark:text-gray-300">
                              <span className="font-medium">Qty:</span> {item.qty || '-'}
                            </div>
                            {item.flute && (
                              <div className="text-sm text-gray-700 dark:text-gray-300">
                                <span className="font-medium">Flute:</span> {item.flute.kode_flute || '-'}
                              </div>
                            )}
                            <div className="flex flex-wrap gap-1 mt-2 text-xs">
                              {item.innerPaper && (
                                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded">
                                  I: {item.innerPaper.code || item.innerPaper.name}
                                </span>
                              )}
                              {item.mediumPaper && (
                                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded">
                                  M: {item.mediumPaper.code || item.mediumPaper.name}
                                </span>
                              )}
                              {item.outerPaper && (
                                <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-0.5 rounded">
                                  O: {item.outerPaper.code || item.outerPaper.name}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* PADS */}
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/30">
                    <h5 className="font-medium text-gray-900 dark:text-white mb-3 text-sm">Pads</h5>
                    {!selectedDetail.mastercard.pads || selectedDetail.mastercard.pads.length === 0 ? (
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Belum ada data pad</p>
                    ) : (
                      <div className="space-y-2">
                        {selectedDetail.mastercard.pads.map((item, idx) => (
                          <div key={item.id || idx} className="bg-white dark:bg-gray-800 p-3 rounded border border-gray-200 dark:border-gray-700">
                            <div className="text-sm text-gray-700 dark:text-gray-300">
                              <span className="font-medium">Ukuran:</span> {item.ukuran || '-'} mm
                            </div>
                            <div className="text-sm text-gray-700 dark:text-gray-300">
                              <span className="font-medium">Qty:</span> {item.qty || '-'}
                            </div>
                            {item.flute && (
                              <div className="text-sm text-gray-700 dark:text-gray-300">
                                <span className="font-medium">Flute:</span> {item.flute.kode_flute || '-'}
                              </div>
                            )}
                            <div className="flex flex-wrap gap-1 mt-2 text-xs">
                              {item.innerPaper && (
                                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded">
                                  I: {item.innerPaper.code || item.innerPaper.name}
                                </span>
                              )}
                              {item.mediumPaper && (
                                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded">
                                  M: {item.mediumPaper.code || item.mediumPaper.name}
                                </span>
                              )}
                              {item.outerPaper && (
                                <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-0.5 rounded">
                                  O: {item.outerPaper.code || item.outerPaper.name}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* PARTISI PANJANG */}
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/30">
                    <h5 className="font-medium text-gray-900 dark:text-white mb-3 text-sm">Partisi Panjang</h5>
                    {!selectedDetail.mastercard.partisiPanjang || selectedDetail.mastercard.partisiPanjang.length === 0 ? (
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Belum ada data partisi panjang</p>
                    ) : (
                      <div className="space-y-2">
                        {selectedDetail.mastercard.partisiPanjang.map((item, idx) => (
                          <div key={item.id || idx} className="bg-white dark:bg-gray-800 p-3 rounded border border-gray-200 dark:border-gray-700">
                            <div className="text-sm text-gray-700 dark:text-gray-300">
                              <span className="font-medium">Ukuran:</span> {item.ukuran || '-'} mm
                            </div>
                            <div className="text-sm text-gray-700 dark:text-gray-300">
                              <span className="font-medium">Qty:</span> {item.qty || '-'}
                            </div>
                            {item.jumlah_lubang && (
                              <div className="text-sm text-gray-700 dark:text-gray-300">
                                <span className="font-medium">Jumlah Lubang:</span> {item.jumlah_lubang}
                              </div>
                            )}
                            {item.flute && (
                              <div className="text-sm text-gray-700 dark:text-gray-300">
                                <span className="font-medium">Flute:</span> {item.flute.kode_flute || '-'}
                              </div>
                            )}
                            <div className="flex flex-wrap gap-1 mt-2 text-xs">
                              {item.innerPaper && (
                                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded">
                                  I: {item.innerPaper.code || item.innerPaper.name}
                                </span>
                              )}
                              {item.mediumPaper && (
                                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded">
                                  M: {item.mediumPaper.code || item.mediumPaper.name}
                                </span>
                              )}
                              {item.outerPaper && (
                                <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-0.5 rounded">
                                  O: {item.outerPaper.code || item.outerPaper.name}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* PARTISI LEBAR */}
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-900/30">
                    <h5 className="font-medium text-gray-900 dark:text-white mb-3 text-sm">Partisi Lebar</h5>
                    {!selectedDetail.mastercard.partisiLebar || selectedDetail.mastercard.partisiLebar.length === 0 ? (
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Belum ada data partisi lebar</p>
                    ) : (
                      <div className="space-y-2">
                        {selectedDetail.mastercard.partisiLebar.map((item, idx) => (
                          <div key={item.id || idx} className="bg-white dark:bg-gray-800 p-3 rounded border border-gray-200 dark:border-gray-700">
                            <div className="text-sm text-gray-700 dark:text-gray-300">
                              <span className="font-medium">Ukuran:</span> {item.ukuran || '-'} mm
                            </div>
                            <div className="text-sm text-gray-700 dark:text-gray-300">
                              <span className="font-medium">Qty:</span> {item.qty || '-'}
                            </div>
                            {item.jumlah_lubang && (
                              <div className="text-sm text-gray-700 dark:text-gray-300">
                                <span className="font-medium">Jumlah Lubang:</span> {item.jumlah_lubang}
                              </div>
                            )}
                            {item.flute && (
                              <div className="text-sm text-gray-700 dark:text-gray-300">
                                <span className="font-medium">Flute:</span> {item.flute.kode_flute || '-'}
                              </div>
                            )}
                            <div className="flex flex-wrap gap-1 mt-2 text-xs">
                              {item.innerPaper && (
                                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-0.5 rounded">
                                  I: {item.innerPaper.code || item.innerPaper.name}
                                </span>
                              )}
                              {item.mediumPaper && (
                                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-0.5 rounded">
                                  M: {item.mediumPaper.code || item.mediumPaper.name}
                                </span>
                              )}
                              {item.outerPaper && (
                                <span className="bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 px-2 py-0.5 rounded">
                                  O: {item.outerPaper.code || item.outerPaper.name}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Modal Bukti
  const renderBuktiModal = () => {
    const buktiPath = selectedBukti?.bukti_penerimaan;
    const buktiUrl = getBuktiUrl(buktiPath);
    
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" onClick={closeBuktiModal} />
        <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden border border-gray-200 dark:border-gray-700 transition-colors">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Bukti Penerimaan</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">Order: {selectedBukti?.no_po}</p>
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

          <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
            {buktiUrl ? (
              <div className="flex flex-col items-center">
                {isImageFile(buktiPath) ? (
                  <div className="w-full flex flex-col items-center">
                    {imageLoading && !imageError && (
                      <div className="flex flex-col items-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                        <p className="text-gray-500 dark:text-gray-400">Memuat gambar...</p>
                      </div>
                    )}
                    
                    {imageError && (
                      <div className="text-center py-8 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900 rounded-lg w-full">
                        <div className="text-5xl mb-4">⚠️</div>
                        <p className="text-red-600 dark:text-red-400 font-medium mb-4">Gagal memuat gambar</p>
                        <a
                          href={buktiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
                        >
                          Coba Buka Manual
                        </a>
                      </div>
                    )}
                    
                    <img
                      src={buktiUrl}
                      alt={`Bukti - ${selectedBukti?.no_po}`}
                      className={`max-w-full h-auto rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 ${imageLoading || imageError ? 'hidden' : 'block'}`}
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
                  <div className="w-full">
                    <iframe
                      src={buktiUrl}
                      title={`Bukti PDF - ${selectedBukti?.no_po}`}
                      className="w-full rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
                      style={{ height: '60vh' }}
                    />
                  </div>
                ) : (
                  <div className="text-center py-8 bg-gray-50 dark:bg-gray-900/50 rounded-lg w-full">
                    <div className="text-6xl mb-4">📎</div>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">File bukti penerimaan tersedia</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4 opacity-50">📭</div>
                <p className="text-gray-500 dark:text-gray-400 text-lg">Belum ada bukti penerimaan</p>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
            <div className="flex flex-col sm:flex-row justify-end gap-3">
              {buktiUrl && (
                <a
                  href={buktiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  <span>🔗</span>
                  <span>Buka di Tab Baru</span>
                </a>
              )}
              <button
                onClick={closeBuktiModal}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 text-gray-700 dark:text-white rounded-lg transition-colors"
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-colors">
          {/* Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Orders</h1>
              <button
                onClick={() => navigate("/orders/add")}
                className="px-4 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors font-medium"
              >
                + Tambah Order
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <input
              type="text"
              placeholder="Cari NO PO / NO MC..."
              value={q}
              onChange={(e) => {
                setPage(1);
                setQ(e.target.value);
                setSearch(e.target.value);
              }}
              className="w-64 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            />
          </div>

          {/* Content */}
          <div className="p-6">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">Memuat data...</p>
              </div>
            ) : error ? (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900 rounded-lg p-4">
                <p className="text-red-700 dark:text-red-400">Error: {error}</p>
              </div>
            ) : null}

            {/* Table - Desktop */}
            <div className="hidden lg:block overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="p-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">No.</th>
                    <th className="p-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">NO PO</th>
                    <th className="p-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">NO MC</th>
                    <th className="p-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Customer</th>
                    <th className="p-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Nama Barang</th>
                    <th className="p-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Harga</th>
                    <th className="p-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Qty</th>
                    <th className="p-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Total</th>
                    <th className="p-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Status</th>
                    <th className="p-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Dibuat Oleh</th>
                    <th className="p-3 text-left text-xs font-medium text-gray-700 dark:text-gray-300">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.length === 0 && !loading ? (
                    <tr>
                      <td colSpan="11" className="p-8 text-center text-gray-500 dark:text-gray-400">
                        Belum ada data Order
                      </td>
                    </tr>
                  ) : (
                    orders.map((order, index) => (
                      <tr key={order.id} className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30">
                        <td className="p-3 text-sm text-gray-900 dark:text-gray-100">{(pagination.currentPage - 1) * limit + index + 1}</td>
                        <td className="p-3 text-sm font-medium text-gray-900 dark:text-gray-100">{order.no_po}</td>
                        <td className="p-3 text-sm text-gray-900 dark:text-gray-100">{order.no_mc}</td>
                        <td className="p-3 text-sm text-gray-900 dark:text-gray-100">{order.mastercard?.customer?.name || "-"}</td>
                        <td className="p-3 text-sm text-gray-900 dark:text-gray-100">{order.mastercard?.nama_barang || "-"}</td>
                        <td className="p-3 text-sm text-gray-900 dark:text-gray-100">{formatCurrency(order.harga)}</td>
                        <td className="p-3 text-sm text-gray-900 dark:text-gray-100">{order.qty}</td>
                        <td className="p-3 text-sm font-semibold text-gray-900 dark:text-gray-100">{formatCurrency(calculateTotal(order.harga, order.qty))}</td>
                        <td className="p-3">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${order.status === 'berhasil' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'}`}>
                            {order.status || 'pending'}
                          </span>
                        </td>
                        <td className="p-3">
                          <div className="text-xs">
                            <div className="font-medium text-gray-900 dark:text-gray-100">{order.creator?.name || '-'}</div>
                            <div className="text-gray-500 dark:text-gray-400">{order.creator?.email || '-'}</div>
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="flex gap-1">
                            <button onClick={() => openDetailModal(order)} className="p-1 text-green-600 dark:text-green-400" title="Detail">👁️</button>
                            <button onClick={() => handleSetPrintDefault(order)} className="p-1 text-blue-600 dark:text-blue-400" title="Cetak">🖨️</button>
                            <button onClick={() => handleUploadBukti(order)} disabled={order.status === 'berhasil'} className="p-1 text-purple-600 dark:text-purple-400 disabled:opacity-40" title="Upload">📎</button>
                            <button onClick={() => openBuktiModal(order)} disabled={!order.bukti_penerimaan} className={`p-1 ${order.bukti_penerimaan ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-300 dark:text-gray-600'}`} title="Lihat Bukti">📄</button>
                            <button onClick={() => openDeleteConfirm(order)} className="p-1 text-red-600 dark:text-red-400" title="Hapus">🗑️</button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Cards - Mobile */}
            <div className="lg:hidden space-y-3">
              {orders.length === 0 && !loading ? (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">Belum ada data Order</div>
              ) : (
                orders.map((order, index) => (
                  <div key={order.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">#{(pagination.currentPage - 1) * limit + index + 1}</div>
                        <div className="font-bold text-gray-900 dark:text-white">{order.no_po}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{order.no_mc}</div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${order.status === 'berhasil' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'}`}>
                        {order.status || 'pending'}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm mb-3">
                      <div><span className="text-gray-600 dark:text-gray-400">Customer:</span> <span className="text-gray-900 dark:text-white">{order.mastercard?.customer?.name || "-"}</span></div>
                      <div><span className="text-gray-600 dark:text-gray-400">Barang:</span> <span className="text-gray-900 dark:text-white">{order.mastercard?.nama_barang || "-"}</span></div>
                      <div><span className="text-gray-600 dark:text-gray-400">Harga:</span> <span className="text-gray-900 dark:text-white">{formatCurrency(order.harga)}</span></div>
                      <div><span className="text-gray-600 dark:text-gray-400">Qty:</span> <span className="text-gray-900 dark:text-white">{order.qty}</span></div>
                      <div><span className="text-gray-600 dark:text-gray-400">Total:</span> <span className="font-bold text-green-600 dark:text-green-400">{formatCurrency(calculateTotal(order.harga, order.qty))}</span></div>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-3 border-t border-gray-200 dark:border-gray-700">
                      <button onClick={() => openDetailModal(order)} className="flex-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded text-sm">👁️ Detail</button>
                      <button onClick={() => handleSetPrintDefault(order)} className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm">🖨️ Cetak</button>
                      <button onClick={() => handleUploadBukti(order)} disabled={order.status === 'berhasil'} className="flex-1 px-3 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded text-sm disabled:opacity-40">📎 Upload</button>
                      <button onClick={() => openBuktiModal(order)} disabled={!order.bukti_penerimaan} className={`flex-1 px-3 py-2 rounded text-sm ${order.bukti_penerimaan ? 'bg-indigo-500 hover:bg-indigo-600 text-white' : 'bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400'}`}>📄 Bukti</button>
                      <button onClick={() => openDeleteConfirm(order)} className="flex-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded text-sm">🗑️ Hapus</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-6">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {((pagination.currentPage - 1) * limit) + 1} - {Math.min(pagination.currentPage * limit, pagination.totalItems)} dari {pagination.totalItems}
              </span>
              <div className="flex gap-2">
                <button disabled={pagination.currentPage <= 1} onClick={() => setPage(pagination.currentPage - 1)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded disabled:opacity-50">Prev</button>
                <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded">{pagination.currentPage} / {pagination.totalPages}</span>
                <button disabled={pagination.currentPage >= pagination.totalPages} onClick={() => setPage(pagination.currentPage + 1)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded disabled:opacity-50">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {detailOpen && selectedDetail && renderDetailModal()}
      {confirmOpen && renderDeleteModal()}
      {buktiModalOpen && selectedBukti && renderBuktiModal()}
      {uploadSuccessOpen && renderUploadSuccessModal()}
    </div>
  );
}