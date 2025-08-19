import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePaperSpecs } from "../hooks/usePaperSpec";

export default function PaperSpecPage() {
  const navigate = useNavigate();
  const { paperSpecs, loading, addSpec, editSpec, removeSpec } = usePaperSpecs(navigate);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ id: "", code: "", paper_type: "", thickness: "" });
  const [isEdit, setIsEdit] = useState(false);

  const handleAdd = () => {
    setFormData({ id: "", code: "", paper_type: "", thickness: "" });
    setIsEdit(false);
    setShowModal(true);
  };

  const handleEdit = (spec) => {
    setFormData(spec);
    setIsEdit(true);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Yakin hapus data ini?")) {
      removeSpec(id);
    }
  };

  const handleSubmit = () => {
    if (isEdit) {
      editSpec(formData.id, {
        code: formData.code,
        paper_type: formData.paper_type,
        thickness: formData.thickness,
      });
    } else {
      addSpec({
        code: formData.code,
        paper_type: formData.paper_type,
        thickness: formData.thickness,
      });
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
          <h1 className="text-xl font-bold">Paper Spec</h1>
          <button
            onClick={handleAdd}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
          >
            + Tambah Paper Spec
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-orange-200">
              <tr>
                <th className="p-2">No.</th>
                <th className="p-2">Kode</th>
                <th className="p-2">Jenis Paper</th>
                <th className="p-2">Ketebalan</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {paperSpecs.map((spec, index) => (
                <tr key={spec.id} className={index % 2 === 0 ? "bg-orange-50" : "bg-orange-100"}>
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2">{spec.code}</td>
                  <td className="p-2">{spec.paper_type}</td>
                  <td className="p-2">{spec.thickness}</td>
                  <td className="p-2">
                    <button onClick={() => handleEdit(spec)} className="text-blue-500 mr-2">✏️</button>
                    <button onClick={() => handleDelete(spec.id)} className="text-red-500">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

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
              {isEdit ? "Edit Paper Spec" : "Tambah Paper Spec"}
            </h2>

            <div className="mb-3">
              <label className="block text-sm font-medium">Kode</label>
              <input
                type="text"
                value={formData.code}
                disabled={isEdit}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                className="w-full border p-2 rounded mt-1"
              />
            </div>

            <div className="mb-3">
              <label className="block text-sm font-medium">Jenis Paper</label>
              <input
                type="text"
                value={formData.paper_type}
                onChange={(e) => setFormData({ ...formData, paper_type: e.target.value })}
                className="w-full border p-2 rounded mt-1"
              />
            </div>

            <div className="mb-3">
              <label className="block text-sm font-medium">Ketebalan</label>
              <input
                type="text"
                value={formData.thickness}
                onChange={(e) => setFormData({ ...formData, thickness: e.target.value })}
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
