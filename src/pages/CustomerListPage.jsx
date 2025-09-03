// src/pages/CustomerListPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCustomers } from "../hooks/useCustomer";

export default function CustomerListPage() {
  const navigate = useNavigate();
  const {
    customers,
    loading,
    removeCustomer,
    pagination,
    search,
    setSearch,
    page,
    setPage,
  } = useCustomers(navigate);

  // state konfirmasi hapus
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [selected, setSelected] = useState(null); // { id, name }

  const openDeleteConfirm = (cust) => {
    setSelected(cust);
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
      await removeCustomer(selected.id);
      closeDeleteConfirm();
    } catch (err) {
      console.error("Gagal menghapus customer:", err);
      alert("Gagal menghapus customer. Cek console untuk detail.");
      setDeleting(false);
    }
  };

  const prevPage = () => {
    if ((pagination.page || page) > 1) setPage((pagination.page || page) - 1);
  };
  const nextPage = () => {
    if ((pagination.page || page) < (pagination.totalPages || 1))
      setPage((pagination.page || page) + 1);
  };

  // blur style applied to main content when modal open
  const contentBlurStyle = {
    transition: "filter 200ms ease, opacity 200ms ease",
    filter: confirmOpen ? "blur(4px) brightness(0.85)" : "none",
    pointerEvents: confirmOpen ? "none" : "auto", // prevent clicks when modal open
    userSelect: confirmOpen ? "none" : "auto",
  };

  return (
    <div className="relative">
      {/* MAIN CONTENT - akan diburamkan saat confirmOpen = true */}
      <div style={contentBlurStyle}>
        <div className="p-6">
          <div className="p-6 bg-white rounded-lg shadow">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-xl font-bold">Customer</h1>
              <button
                onClick={() => navigate("/customers/add")}
                className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
              >
                + Tambah Customer
              </button>
            </div>

            {/* Search Bar */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Cari ID / Nama / Phone..."
                value={search}
                onChange={(e) => {
                  setPage(1);
                  setSearch(e.target.value);
                }}
                className="border p-2 rounded w-64"
              />
            </div>

            {/* Table */}
            {loading ? (
              <p>Loading...</p>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead className="bg-orange-200">
                  <tr>
                    <th className="p-2">No.</th>
                    <th className="p-2">ID</th>
                    <th className="p-2">Name</th>
                    <th className="p-2">Phone</th>
                    <th className="p-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center p-4 text-gray-500">
                        Tidak ada data
                      </td>
                    </tr>
                  ) : (
                    customers.map((c, idx) => (
                      <tr
                        key={c.id}
                        className={idx % 2 === 0 ? "bg-orange-50" : "bg-orange-100"}
                      >
                        <td className="p-2">
                          {(page - 1) * (pagination.limit || 10) + idx + 1}
                        </td>
                        <td className="p-2">{c.id}</td>
                        <td className="p-2">{c.name}</td>
                        <td className="p-2">{c.phone}</td>
                        <td className="p-2">
                          <button
                            onClick={() => navigate(`/customers/edit/${c.id}`)}
                            className="text-blue-500 mr-2"
                            title="Edit"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => openDeleteConfirm({ id: c.id, name: c.name })}
                            className="text-red-500"
                            title="Hapus"
                          >
                            🗑️
                          </button>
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
                Halaman {pagination.page || page} dari {pagination.totalPages || 1}
              </span>
              <div className="flex gap-2">
                <button
                  disabled={(pagination.page || page) <= 1}
                  onClick={() => setPage((pagination.page || page) - 1)}
                  className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                >
                  Prev
                </button>
                <button
                  disabled={(pagination.page || page) >= (pagination.totalPages || 1)}
                  onClick={() => setPage((pagination.page || page) + 1)}
                  className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/");
            }}
            className="bg-red-500 text-white px-4 py-2 rounded mt-4"
          >
            Logout
          </button>
        </div>
      </div>

      {/* MODAL KONFIRMASI HAPUS */}
      {confirmOpen && selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          aria-modal="true"
          role="dialog"
        >
          {/* overlay semi-transparent (di atas blur) */}
          <div
            className="absolute inset-0 bg-black opacity-30"
            onClick={closeDeleteConfirm}
          />

          {/* dialog */}
          <div
            className="relative bg-white rounded-lg shadow-lg w-96 p-5 z-10"
            role="document"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-desc"
          >
            <h3 id="confirm-title" className="text-lg font-semibold mb-2">
              Hapus Customer yang dipilih?
            </h3>
            <p id="confirm-desc" className="text-sm text-gray-600 mb-4">
              Customer dengan nama{" "}
              <span className="font-medium">"{selected.name}"</span> akan dihapus
              secara permanen.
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
