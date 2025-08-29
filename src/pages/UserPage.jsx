import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUsers } from "../hooks/useUser";


export default function UserPage() {
  const navigate = useNavigate();
  const { users, pagination, loading, fetchUsers, addUser, editUser, removeUser } =
    useUsers(navigate);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "user" });
  const [isEdit, setIsEdit] = useState(false);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers(page, limit, search);
  }, [page, limit, search, fetchUsers]);

// handleAdd
const handleAdd = () => {
  setFormData({ name: "", email: "", password: "", role: "user" });
  setIsEdit(false);
  setShowModal(true);
};

// handleEdit
const handleEdit = (user) => {
  setFormData({ id: user.id, name: user.name, email: user.email, password: "", role: user.role });
  setIsEdit(true);
  setShowModal(true);
};

// handleDelete
const handleDelete = (id) => {
  if (window.confirm("Yakin hapus user ini?")) {
    removeUser(id, () => fetchUsers(page, limit, search));
  }
};

// handleSubmit
const handleSubmit = () => {
if (isEdit) {
  const payload = {
    name: formData.name,
    email: formData.email,
    role: formData.role,
  };

  // hanya kirim password kalau ada isinya
  if (formData.password.trim() !== "") {
    payload.password = formData.password;
  }

  editUser(formData.id, payload, () => fetchUsers(page, limit, search));
} else {
  addUser(formData, () => fetchUsers(page, limit, search));
}

  setShowModal(false);
};


  return (
    <div className="p-6">
      <div className="p-6 bg-white rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">User List</h1>
          <button
            onClick={handleAdd}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
          >
            + Tambah User
          </button>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Cari nama / email..."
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
                <th className="p-2">Nama</th>
                <th className="p-2">Email</th>
                <th className="p-2">Role</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.id} className={index % 2 === 0 ? "bg-orange-50" : "bg-orange-100"}>
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2">{user.name}</td>
                  <td className="p-2">{user.email}</td>
                  <td className="p-2">{user.role}</td>
                  <td className="p-2">
                    <button onClick={() => handleEdit(user)} className="text-orange-500 mr-2">✏️</button>
                    <button onClick={() => handleDelete(user.id)} className="text-red-500">🗑️</button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h2 className="text-lg font-bold mb-4">
              {isEdit ? "Edit User" : "Tambah User"}
            </h2>

            <div className="mb-3">
              <label className="block text-sm font-medium">Nama</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border p-2 rounded mt-1"
              />
            </div>

            <div className="mb-3">
              <label className="block text-sm font-medium">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full border p-2 rounded mt-1"
              />
            </div>

            <div className="mb-3">
              <label className="block text-sm font-medium">
                Password {isEdit && <span className="text-gray-500 text-xs">(kosongkan jika tidak diubah)</span>}
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full border p-2 rounded mt-1"
                placeholder={isEdit ? "Biarkan kosong jika tidak ingin ubah" : ""}
              />
            </div>

              {/* Role */}
            <div className="mb-3">
              <label className="block text-sm font-medium">Role</label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full border p-2 rounded mt-1"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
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
