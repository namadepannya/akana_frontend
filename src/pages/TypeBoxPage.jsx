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

  useEffect(() => {
    fetchBoxes(page, limit, search);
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

  const handleDelete = (id) => {
    if (window.confirm("Yakin hapus data ini?")) {
      removeBox(id, () => fetchBoxes(page, limit, search)); // refresh setelah delete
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

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="p-6">
      <div className="p-6 bg-white rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">Type Box</h1>
          <button
            onClick={handleAdd}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
          >
            + Tambah Type Box
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Cari kode / deskripsi..."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            className="border p-2 rounded w-64"
          />
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-orange-200">
              <tr>
                <th className="p-2">No.</th>
                <th className="p-2">Kode Type</th>
                <th className="p-2">Deskripsi</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {typeBoxes.map((box, index) => (
                <tr key={box.code} className={index % 2 === 0 ? "bg-orange-50" : "bg-orange-100"}>
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2">{box.code}</td>
                  <td className="p-2">{box.description}</td>
                  <td className="p-2">
                    <button onClick={() => handleEdit(box)} className="text-blue-500 mr-2">✏️</button>
                    <button onClick={() => handleDelete(box.id)} className="text-red-500">🗑️</button>
                  </td>
                </tr>
              ))}
              {typeBoxes.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center p-4 text-gray-500">
                    Tidak ada data
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}

        {/* Pagination */}
        <div className="mt-4 flex justify-between items-center">
          <span>
            Halaman {pagination.currentPage} dari {pagination.totalPages}
          </span>
          <div className="flex gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            >
              Prev
            </button>
            <button
              disabled={page >= pagination.totalPages}
              onClick={() => setPage(page + 1)}
              className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded mt-4"
      >
        Logout
      </button>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h2 className="text-lg font-bold mb-4">
              {isEdit ? "Edit Type Box" : "Tambah Type Box"}
            </h2>

            <div className="mb-3">
              <label className="block text-sm font-medium">Kode Type</label>
              <input
                type="text"
                value={formData.code}
                disabled={isEdit}
                onChange={(e) =>
                  setFormData({ ...formData, code: e.target.value })
                }
                className="w-full border p-2 rounded mt-1"
              />
            </div>

            <div className="mb-3">
              <label className="block text-sm font-medium">Deskripsi</label>
              <input
                type="text"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="w-full border p-2 rounded mt-1"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Batal
              </button>
              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
