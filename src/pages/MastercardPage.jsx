// src/pages/MastercardPage.jsx
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useMastercards } from "../hooks/useMastercards";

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

  // state modal delete
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // state modal detail
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);

  useEffect(() => {
    fetchMastercards({ page, limit, search });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit, search]);

  const openDeleteConfirm = (mc) => {
    setSelected(mc);
    setConfirmOpen(true);
  };

  const closeDeleteConfirm = () => {
    setConfirmOpen(false);
    setSelected(null);
    setDeleting(false);
  };

  const openDetailModal = (mc) => {
    setSelectedDetail(mc);
    setDetailOpen(true);
  };

  const closeDetailModal = () => {
    setDetailOpen(false);
    setSelectedDetail(null);
  };

  const handleConfirmDelete = async () => {
    if (!selected) return;
    try {
      setDeleting(true);
      const maybePromise = removeMastercard(selected.nomc, () =>
        fetchMastercards({ page, limit, search })
      );
      if (maybePromise && typeof maybePromise.then === "function")
        await maybePromise;
      await fetchMastercards({ page, limit, search });
      closeDeleteConfirm();
    } catch (err) {
      console.error("Gagal menghapus master card:", err);
      alert("Gagal menghapus master card. Cek console untuk detail.");
      setDeleting(false);
    }
  };

  // Helper function untuk menampilkan warna
  const displayColors = (mc) => {
    const colors = [];
    if (mc.warna_1) colors.push(mc.warna_1);
    if (mc.warna_2) colors.push(mc.warna_2);
    if (mc.warna_3) colors.push(mc.warna_3);
    if (mc.warna_4) colors.push(mc.warna_4);
    return colors.length > 0 ? colors.join(", ") : "-";
  };

  return (
    <div className="relative">
      <div className="p-6">
        <div className="p-6 bg-white rounded-lg shadow">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-xl font-bold">Master Card</h1>
            <button
              onClick={() => navigate("/mastercards/add")}
              className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
            >
              + Tambah Master Card
            </button>
          </div>

          {/* Search */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="Cari NoMC / Nama Barang..."
              value={q}
              onChange={(e) => {
                setPage(1);
                setQ(e.target.value);
                setSearch(e.target.value);
              }}
              className="border p-2 rounded w-64"
            />
          </div>

          {/* Table */}
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-max">
                <thead className="bg-orange-200">
                  <tr>
                    <th className="p-2 whitespace-nowrap">No.</th>
                    <th className="p-2 whitespace-nowrap">NoMC</th>
                    <th className="p-2 whitespace-nowrap">Customer</th>
                    <th className="p-2 whitespace-nowrap">Nama Barang</th>
                    <th className="p-2 whitespace-nowrap">Type Box</th>
                    <th className="p-2 whitespace-nowrap">Flute</th>
                    <th className="p-2 whitespace-nowrap">Ukuran (P x L x T)</th>
                    <th className="p-2 whitespace-nowrap">Warna</th>
                    <th className="p-2 whitespace-nowrap">Joint</th>
                    <th className="p-2 whitespace-nowrap">Packing</th>
                    <th className="p-2 whitespace-nowrap">Pcs/Ikat</th>
                    <th className="p-2 whitespace-nowrap">Lock</th>
                    <th className="p-2 whitespace-nowrap">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {mastercards.length === 0 ? (
                    <tr>
                      <td
                        colSpan="13"
                        className="text-center p-4 text-gray-500 italic"
                      >
                        Belum ada data Master Card
                      </td>
                    </tr>
                  ) : (
                    mastercards.map((mc, index) => (
                      <tr
                        key={mc.nomc || index}
                        className={
                          index % 2 === 0 ? "bg-orange-50" : "bg-orange-100"
                        }
                      >
                        <td className="p-2">
                          {(pagination.currentPage - 1) * limit + index + 1}
                        </td>
                        <td className="p-2 font-medium">{mc.nomc}</td>
                        <td className="p-2">
                          {mc.customer ? mc.customer.name : "-"}
                        </td>
                        <td className="p-2">{mc.nama_barang}</td>
                        <td className="p-2">
                          {mc.typeBox ? mc.typeBox.code : "-"}
                        </td>
                        <td className="p-2">
                          {mc.flute ? mc.flute.kode_flute : "-"}
                        </td>
                        <td className="p-2">
                          {mc.panjang || 0} x {mc.lebar || 0} x {mc.tinggi || 0}
                        </td>
                        <td className="p-2 max-w-24 truncate" title={displayColors(mc)}>
                          {displayColors(mc)}
                        </td>
                        <td className="p-2">{mc.joint_type || "-"}</td>
                        <td className="p-2">{mc.type_packing || "-"}</td>
                        <td className="p-2">{mc.pcs_per_ikat || "-"}</td>
                        <td className="p-2 text-center">
                          {mc.is_lock ? "🔒" : "🔓"}
                        </td>
                        <td className="p-2">
                          <div className="flex gap-1">
                            <button
                              onClick={() => openDetailModal(mc)}
                              className="text-green-600 hover:text-green-800 p-1"
                              title="Detail"
                            >
                              👁️
                            </button>
                            <button
                              onClick={() =>
                                navigate(`/mastercards/edit/${mc.nomc}`)
                              }
                              className="text-blue-600 hover:text-blue-800 p-1"
                              title="Edit"
                            >
                              ✏️
                            </button>
                            <button
                              onClick={() =>
                                openDeleteConfirm({
                                  nomc: mc.nomc,
                                  nama_barang: mc.nama_barang,
                                })
                              }
                              className="text-red-600 hover:text-red-800 p-1"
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
          )}

          {/* Pagination */}
          <div className="mt-4 flex justify-between items-center">
            <span className="text-sm text-gray-600">
              Menampilkan {((pagination.currentPage - 1) * limit) + 1} - {Math.min(pagination.currentPage * limit, pagination.totalItems)} dari {pagination.totalItems} data
            </span>
            <div className="flex gap-2">
              <button
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
              >
                Prev
              </button>
              <span className="px-3 py-1 bg-orange-100 rounded">
                {pagination.currentPage} / {pagination.totalPages}
              </span>
              <button
                disabled={page >= pagination.totalPages}
                onClick={() => setPage(page + 1)}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Detail */}
      {detailOpen && selectedDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black opacity-30"
            onClick={closeDetailModal}
          />
          <div className="relative bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 z-10 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Detail Master Card</h3>
              <button
                onClick={closeDetailModal}
                className="text-gray-500 hover:text-gray-700 text-xl"
              >
                ×
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <strong>NoMC:</strong> {selectedDetail.nomc}
              </div>
              <div>
                <strong>Customer:</strong> {selectedDetail.customer?.name || "-"}
              </div>
              <div className="md:col-span-2">
                <strong>Nama Barang:</strong> {selectedDetail.nama_barang}
              </div>
              <div>
                <strong>Type Box:</strong> {selectedDetail.typeBox?.code || "-"}
              </div>
              <div>
                <strong>Flute:</strong> {selectedDetail.flute?.kode_flute || "-"}
              </div>
              <div>
                <strong>Ukuran:</strong> {selectedDetail.panjang || 0} x {selectedDetail.lebar || 0} x {selectedDetail.tinggi || 0}
              </div>
              <div>
                <strong>Jumlah Warna:</strong> {selectedDetail.colors_count || 0}
              </div>
              
              {/* Detail Warna */}
              {selectedDetail.colors_count > 0 && (
                <div className="md:col-span-2">
                  <strong>Detail Warna:</strong>
                  <div className="mt-1 grid grid-cols-2 gap-2">
                    {selectedDetail.warna_1 && (
                      <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                        Warna 1: {selectedDetail.warna_1}
                      </span>
                    )}
                    {selectedDetail.warna_2 && (
                      <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                        Warna 2: {selectedDetail.warna_2}
                      </span>
                    )}
                    {selectedDetail.warna_3 && (
                      <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                        Warna 3: {selectedDetail.warna_3}
                      </span>
                    )}
                    {selectedDetail.warna_4 && (
                      <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                        Warna 4: {selectedDetail.warna_4}
                      </span>
                    )}
                  </div>
                </div>
              )}
              
              {/* Paper Details */}
              <div>
                <strong>Inner Paper:</strong> {selectedDetail.innerPaper?.code || "-"}
              </div>
              <div>
                <strong>Medium Paper:</strong> {selectedDetail.mediumPaper?.code || "-"}
              </div>
              <div>
                <strong>Outer Paper:</strong> {selectedDetail.outerPaper?.code || "-"}
              </div>
              <div>
                <strong>Joint Type:</strong> {selectedDetail.joint_type || "-"}
              </div>
              <div>
                <strong>Type Packing:</strong> {selectedDetail.type_packing || "-"}
              </div>
              <div>
                <strong>Pcs per Ikat:</strong> {selectedDetail.pcs_per_ikat || "-"}
              </div>
              <div>
                <strong>Status Lock:</strong> {selectedDetail.is_lock ? "🔒 Terkunci" : "🔓 Tidak Terkunci"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Delete */}
      {confirmOpen && selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black opacity-30"
            onClick={closeDeleteConfirm}
          />
          <div className="relative bg-white rounded-lg shadow-lg w-96 p-5 z-10">
            <h3 className="text-lg font-semibold mb-2">
              Hapus Master Card yang dipilih?
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Master Card <span className="font-medium">"{selected.nomc}"</span>{" "}
              akan dihapus secara permanen.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={closeDeleteConfirm}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                disabled={deleting}
              >
                Batal
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                disabled={deleting}
              >
                {deleting ? "Menghapus..." : "Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}