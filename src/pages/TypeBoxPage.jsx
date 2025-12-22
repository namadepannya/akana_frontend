// src/pages/TypeBoxPage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTypeBoxes } from "../hooks/useTypeBoxes";

export default function TypeBoxPage() {
  const navigate = useNavigate();
  const { typeBoxes, pagination, loading, fetchBoxes, addBox, editBox, removeBox } =
    useTypeBoxes(navigate);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ code: "", description: "" });
  const [isEdit, setIsEdit] = useState(false);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState("");

  // delete confirm state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selected, setSelected] = useState(null); // { id, code }
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchBoxes(page, limit, search);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit, search]);

  const handleAdd = () => {
    setFormData({ code: "", description: "" });
    setIsEdit(false);
    setShowModal(true);
  };

  const handleEdit = (box) => {
    setFormData({ id: box.id, code: box.code, description: box.description });
    setIsEdit(true);
    setShowModal(true);
  };

  const openDeleteConfirm = (box) => {
    setSelected(box);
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
      const maybePromise = removeBox(selected.id, () => fetchBoxes(page, limit, search));
      if (maybePromise && typeof maybePromise.then === "function") await maybePromise;
      try { await fetchBoxes(page, limit, search); } catch (e) {}
      closeDeleteConfirm();
    } catch (err) {
      console.error("Gagal menghapus typebox:", err);
      alert("Gagal menghapus typebox. Cek console.");
      setDeleting(false);
    }
  };

  const handleSubmit = () => {
    if (isEdit) {
      editBox(formData.id, { description: formData.description }, () =>
        fetchBoxes(page, limit, search)
      );
    } else {
      addBox(formData, () => fetchBoxes(page, limit, search));
    }
    setShowModal(false);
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
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">Anda yakin ingin menghapus Type Box ini?</p>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Kode:</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">{selected?.code || selected?.id}</span>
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

  // Render modal add/edit
  const renderFormModal = () => (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" 
        onClick={() => setShowModal(false)}
      />
      
      <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full border border-gray-200 dark:border-gray-700 transition-colors">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {isEdit ? "Edit Type Box" : "Tambah Type Box"}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {isEdit ? "Perbarui informasi type box" : "Masukkan data type box baru"}
          </p>
        </div>

        {/* Form */}
        <div className="p-6 space-y-4">
          <div>
            <label htmlFor="code" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Kode Type {!isEdit && <span className="text-red-500">*</span>}
            </label>
            <input
              type="text"
              id="code"
              value={formData.code}
              disabled={isEdit}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="Masukkan kode type"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Deskripsi
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors resize-none"
              placeholder="Masukkan deskripsi"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex gap-3">
          <button
            onClick={() => setShowModal(false)}
            className="flex-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 py-2.5 px-4 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            Batal
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 bg-cyan-600 dark:bg-cyan-700 hover:bg-cyan-700 dark:hover:bg-cyan-600 text-white py-2.5 px-4 rounded-lg font-medium transition-colors"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>
  );

  // Blur style untuk konten utama saat modal terbuka
  const isAnyModalOpen = confirmOpen || showModal;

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
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Type Box</h1>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Manajemen tipe box</p>
                </div>
                <button
                  onClick={handleAdd}
                  className="bg-green-600 dark:bg-green-700 hover:bg-green-700 dark:hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Tambah Type Box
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
                  placeholder="Cari kode / deskripsi..."
                  value={search}
                  onChange={(e) => {
                    setPage(1);
                    setSearch(e.target.value);
                  }}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 dark:focus:ring-cyan-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
                />
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {loading ? (
                <div className="text-center py-12">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 dark:border-cyan-500 mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-400">Memuat data...</p>
                </div>
              ) : null}

              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">No.</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Kode Type</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Deskripsi</th>
                      <th className="p-3 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {typeBoxes.length === 0 && !loading ? (
                      <tr>
                        <td colSpan="4" className="p-8 text-center">
                          <div className="flex flex-col items-center gap-3">
                            <svg className="w-12 h-12 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                            <p className="text-gray-500 dark:text-gray-400 font-medium">Belum ada data Type Box</p>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      typeBoxes.map((box, index) => (
                        <tr key={box.code} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{(page - 1) * limit + index + 1}</td>
                          <td className="p-3">
                            <span className="text-sm font-medium text-gray-900 dark:text-white">{box.code}</span>
                          </td>
                          <td className="p-3 text-sm text-gray-700 dark:text-gray-300">{box.description || "-"}</td>
                          <td className="p-3">
                            <div className="flex gap-1">
                              <button
                                onClick={() => handleEdit(box)}
                                className="p-1.5 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 rounded transition-colors"
                                title="Edit"
                              >
                                ✏️
                              </button>
                              <button
                                onClick={() => openDeleteConfirm({ id: box.id, code: box.code })}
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
              <div className="md:hidden space-y-4">
                {typeBoxes.length === 0 && !loading ? (
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-8 text-center border border-gray-200 dark:border-gray-700">
                    <svg className="w-12 h-12 text-gray-400 dark:text-gray-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">Belum ada data Type Box</p>
                  </div>
                ) : (
                  typeBoxes.map((box, index) => (
                    <div key={box.code} className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-hidden transition-colors">
                      {/* Card Header */}
                      <div className="bg-gray-50 dark:bg-gray-700 p-4 border-b border-gray-200 dark:border-gray-600">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">#{(page - 1) * limit + index + 1}</span>
                        </div>
                        <div className="text-base font-semibold text-gray-900 dark:text-white">{box.code}</div>
                      </div>

                      {/* Card Body */}
                      <div className="p-4 space-y-3">
                        <div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Deskripsi</p>
                          <p className="text-sm text-gray-700 dark:text-gray-300">{box.description || "-"}</p>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="p-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => handleEdit(box)}
                            className="bg-yellow-600 dark:bg-yellow-700 hover:bg-yellow-700 dark:hover:bg-yellow-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
                          >
                            ✏️ Edit
                          </button>
                          <button
                            onClick={() => openDeleteConfirm({ id: box.id, code: box.code })}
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
                    Prev
                  </button>
                  <span className="px-4 py-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 rounded-lg font-medium">
                    {page} / {pagination.totalPages}
                  </span>
                  <button
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage(page + 1)}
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

      {/* Modal Form Add/Edit */}
      {showModal && renderFormModal()}

      {/* Modal Konfirmasi Hapus */}
      {confirmOpen && selected && renderDeleteModal()}
    </div>
  );
}