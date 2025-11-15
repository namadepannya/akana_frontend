// src/pages/UserPage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUsers } from "../hooks/useUser"; // pastikan path & nama hook konsisten

// helper simple time-ago
function timeAgo(iso) {
  if (!iso) return 'tidak diketahui';
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return `${seconds} detik lalu`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)} menit lalu`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} jam lalu`;
  return `${Math.floor(seconds / 86400)} hari lalu`;
}

export default function UserPage() {
  const navigate = useNavigate();
  const { users, pagination, loading, fetchUsers, addUser, editUser, removeUser } =
    useUsers(navigate);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "user" });
  const [isEdit, setIsEdit] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState("");

  // delete confirm state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selected, setSelected] = useState(null); // { id, name }
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchUsers(page, limit, search);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit, search]);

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

  // open confirm
  const openDeleteConfirm = (user) => {
    setSelected(user);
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
      await removeUser(selected.id, () => fetchUsers(page, limit, search));
      await fetchUsers(page, limit, search);
      closeDeleteConfirm();
    } catch (err) {
      console.error("Gagal menghapus user:", err);
      alert("Gagal menghapus user: " + err.message);
      setDeleting(false);
    }
  };

  // Validasi form
  const validateForm = () => {
    if (!formData.name || !formData.name.trim()) {
      alert("Nama harus diisi!");
      return false;
    }
    if (!formData.email || !formData.email.trim()) {
      alert("Email harus diisi!");
      return false;
    }
    // Validasi format email sederhana
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Format email tidak valid!");
      return false;
    }
    // Untuk user baru, password wajib diisi
    if (!isEdit && (!formData.password || !formData.password.trim())) {
      alert("Password harus diisi untuk user baru!");
      return false;
    }
    // Jika password diisi, minimal 6 karakter
    if (formData.password && formData.password.length < 6) {
      alert("Password minimal 6 karakter!");
      return false;
    }
    return true;
  };

  // handleSubmit
  const handleSubmit = async () => {
    // Validasi form
    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    try {
      if (isEdit) {
        const payload = {
          name: formData.name.trim(),
          email: formData.email.trim(),
          role: formData.role,
        };

        // hanya kirim password kalau ada isinya
        if (formData.password && formData.password.trim() !== "") {
          payload.password = formData.password;
        }

        console.log("Submitting edit with payload:", payload);
        await editUser(formData.id, payload, () => fetchUsers(page, limit, search));
        alert("User berhasil diupdate!");
      } else {
        const payload = {
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
          role: formData.role,
        };

        console.log("Submitting create with payload:", payload);
        await addUser(payload, () => fetchUsers(page, limit, search));
        alert("User berhasil ditambahkan!");
      }

      await fetchUsers(page, limit, search);
      setShowModal(false);
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Gagal menyimpan user: " + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const contentBlurStyle = {
    transition: "filter 200ms ease, opacity 200ms ease",
    filter: confirmOpen ? "blur(4px) brightness(0.85)" : "none",
    pointerEvents: confirmOpen ? "none" : "auto",
    userSelect: confirmOpen ? "none" : "auto",
  };

  return (
    <div className="relative">
      <div style={contentBlurStyle}>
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
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center p-4 text-gray-500">
                        Tidak ada data
                      </td>
                    </tr>
                  ) : (
                    users.map((user, index) => (
                      <tr key={user.id} className={index % 2 === 0 ? "bg-orange-50" : "bg-orange-100"}>
                        <td className="p-2">{(page - 1) * limit + index + 1}</td>

                        {/* NAME with online indicator */}
                        <td className="p-2">
                          <div className="flex items-center">
                            <span
                              title={user.online ? `Online – aktif ${timeAgo(user.last_active)}` : `Offline – terakhir aktif ${user.last_active ? timeAgo(user.last_active) : 'tidak diketahui'}`}
                              className={`inline-block w-3 h-3 rounded-full mr-3`}
                              style={{
                                backgroundColor: user.online ? "#16a34a" : "#dc2626",
                                boxShadow: user.online ? '0 0 6px rgba(16,185,129,0.25)' : 'none'
                              }}
                            />
                            <span>{user.name}</span>
                          </div>
                        </td>

                        <td className="p-2">{user.email}</td>
                        <td className="p-2">{user.role}</td>
                        <td className="p-2">
                          <button onClick={() => handleEdit(user)} className="text-orange-500 mr-2">✏️</button>
                          <button onClick={() => openDeleteConfirm(user)} className="text-red-500">🗑️</button>
                        </td>
                      </tr>
                    ))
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

          {/* Modal add/edit */}
          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center z-40">
              <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
                <h2 className="text-lg font-bold mb-4">
                  {isEdit ? "Edit User" : "Tambah User"}
                </h2>

                <div className="mb-3">
                  <label className="block text-sm font-medium">
                    Nama <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border p-2 rounded mt-1"
                    placeholder="Masukkan nama"
                    disabled={submitting}
                  />
                </div>

                <div className="mb-3">
                  <label className="block text-sm font-medium">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border p-2 rounded mt-1"
                    placeholder="user@example.com"
                    disabled={submitting}
                  />
                </div>

                <div className="mb-3">
                  <label className="block text-sm font-medium">
                    Password {!isEdit && <span className="text-red-500">*</span>}
                    {isEdit && <span className="text-gray-500 text-xs">(kosongkan jika tidak diubah)</span>}
                  </label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full border p-2 rounded mt-1"
                    placeholder={isEdit ? "Biarkan kosong jika tidak ingin ubah" : "Minimal 6 karakter"}
                    disabled={submitting}
                  />
                </div>

                <div className="mb-3">
                  <label className="block text-sm font-medium">Role</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full border p-2 rounded mt-1"
                    disabled={submitting}
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                    <option value="sales">Sales</option>
                    <option value="dll">DLL</option>
                  </select>
                </div>

                <div className="flex justify-end gap-2 mt-6">
                  <button
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    disabled={submitting}
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 disabled:opacity-50"
                    disabled={submitting}
                  >
                    {submitting ? "Menyimpan..." : "Simpan"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CONFIRM DELETE MODAL */}
      {confirmOpen && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black opacity-30" onClick={closeDeleteConfirm} />
          <div className="relative bg-white rounded-lg shadow-lg w-96 p-5 z-10">
            <h3 className="text-lg font-semibold mb-2">Hapus User yang dipilih?</h3>
            <p className="text-sm text-gray-600 mb-4">
              User dengan nama <span className="font-medium">"{selected.name || selected.email}"</span> akan dihapus secara permanen.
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