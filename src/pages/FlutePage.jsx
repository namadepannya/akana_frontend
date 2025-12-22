// src/pages/FlutePage.jsx
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useFlutes } from "../hooks/useFlutes";

export default function FlutePage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const {
    flutes,
    loading,
    removeFlute,
    pagination,
    page,
    limit,
    search,
    setPage,
    setSearch,
    fetchFlutes,
    error,
  } = useFlutes(token, 1, 10);

  const [q, setQ] = useState(search || "");

  // confirmation modal state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selected, setSelected] = useState(null); // { id, kode_flute }
  const [deleting, setDeleting] = useState(false);

  // Fetch ketika page / limit / search berubah
  useEffect(() => {
    fetchFlutes({ page, limit, search });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit, search]);

  const openDeleteConfirm = (flute) => {
    setSelected(flute);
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
      // support both promise-returning or callback-style removeFlute
      const maybePromise = removeFlute(selected.id, () => fetchFlutes({ page, limit, search }));
      if (maybePromise && typeof maybePromise.then === "function") await maybePromise;
      // ensure list refreshed (some hooks auto-refresh, some expect callback)
       await fetchFlutes({ page, limit, search });
      closeDeleteConfirm();
    } catch (err) {
      console.error("Gagal menghapus flute:", err);
      alert("Gagal menghapus flute. Cek console untuk detail.");
      setDeleting(false);
    }
  };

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
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">Anda yakin ingin menghapus flute ini?</p>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Kode Flute:</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{selected?.kode_flute || selected?.id}</span>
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
  const isModalOpen = confirmOpen;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      {/* Konten utama dengan blur effect saat modal terbuka */}
      <div 
        className="transition-all duration-300"
        style={{
          filter: isModalOpen ? 'blur(4px)' : 'none',
          pointerEvents: isModalOpen ? 'none' : 'auto'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-colors">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Flute</h1>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Manajemen data flute</p>
                </div>
                <button
                  onClick={() => navigate("/flutes/add")}
                  className="bg-green-600 dark:bg-green-700 hover:bg-green-700 dark:hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Tambah Flute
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
                  placeholder="Cari Kode Flute..."
                  value={q}
                  onChange={(e) => {
                    setPage(1);
                    setQ(e.target.value);
                    setSearch(e.target.value);
                  }}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
                />
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 dark:border-purple-500 mb-4"></div>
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
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Kode Flute</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Type Box</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Joint</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">P1</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">L1</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">P2</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">L2</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Tinggi</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Plap</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {flutes.length === 0 && !loading ? (
                      <tr>
                        <td colSpan="11" className="p-8 text-center">
                          <div className="flex flex-col items-center gap-3">
                            <svg className="w-12 h-12 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <p className="text-gray-500 dark:text-gray-400 font-medium">Belum ada data Flute</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      flutes.map((flute, index) => (
                        <tr key={flute.id || index} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{(pagination.currentPage - 1) * limit + index + 1}</td>
                          <td className="p-3">
                            <span className="text-sm font-medium text-gray-900 dark:text-white">{flute.kode_flute || "-"}</span>
                          </td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{flute.typeBox ? flute.typeBox.code : "-"}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{flute.joint ?? "-"}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{flute.p1 ?? "-"}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{flute.l1 ?? "-"}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{flute.p2 ?? "-"}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{flute.l2 ?? "-"}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{flute.tinggi ?? "-"}</td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{flute.plap ?? "-"}</td>
                          <td className="p-3">
                            <div className="flex gap-1">
                              <button
                                onClick={() => navigate(`/flutes/edit/${flute.id}`)}
                                className="p-1.5 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 rounded transition-colors"
                                title="Edit"
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() => openDeleteConfirm({ id: flute.id, kode_flute: flute.kode_flute })}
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
                {flutes.length === 0 && !loading ? (
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center border border-gray-200 dark:border-gray-700">
                    <svg className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Belum ada data Flute</p>
                  </div>
                ) : (
                  flutes.map((flute, index) => (
                    <div key={flute.id || index} className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
                      {/* Card Header */}
                      <div className="bg-gray-50 dark:bg-gray-700 p-4 border-b border-gray-200 dark:border-gray-600">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">#{(pagination.currentPage - 1) * limit + index + 1}</span>
                        </div>
                        <div className="space-y-1">
                          <div className="text-xs text-gray-500 dark:text-gray-400">Kode Flute</div>
                          <div className="text-base font-semibold text-gray-900 dark:text-white">{flute.kode_flute || "-"}</div>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-4 space-y-3">
                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Type Box</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{flute.typeBox ? flute.typeBox.code : "-"}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Joint</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{flute.joint ?? "-"}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Tinggi</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{flute.tinggi ?? "-"}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">P1</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{flute.p1 ?? "-"}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">L1</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{flute.l1 ?? "-"}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">P2</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{flute.p2 ?? "-"}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">L2</p>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{flute.l2 ?? "-"}</p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Plap</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{flute.plap ?? "-"}</p>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="p-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => navigate(`/flutes/edit/${flute.id}`)}
                            className="bg-yellow-600 dark:bg-yellow-700 hover:bg-yellow-700 dark:hover:bg-yellow-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
                          >
                            ✏️ Edit
                          </button>
                          <button
                            onClick={() => openDeleteConfirm({ id: flute.id, kode_flute: flute.kode_flute })}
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
                  Halaman {pagination.currentPage} dari {pagination.totalPages}
                </span>
                <div className="flex gap-2">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage(page - 1)}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                  >
                    ← Prev
                  </button>
                  <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-lg font-medium">
                    {pagination.currentPage} / {pagination.totalPages}
                  </span>
                  <button
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage(page + 1)}
                    className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Konfirmasi Hapus */}
      {confirmOpen && selected && renderDeleteModal()}
    </div>
  );
}