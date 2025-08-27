// src/pages/CustomerListPage.jsx
import React from "react";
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

  const handleDelete = (id) => {
    if (window.confirm("Yakin hapus data ini?")) {
      removeCustomer(id);
    }
  };

  return (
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
                    <td className="p-2">{(page - 1) * (pagination.limit || 10) + idx + 1}</td>
                    <td className="p-2">{c.id}</td>
                    <td className="p-2">{c.name}</td>
                    <td className="p-2">{c.phone}</td>
                    <td className="p-2">
                      <button
                        onClick={() => navigate(`/customers/edit/${c.id}`)}
                        className="text-blue-500 mr-2"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(c.id)}
                        className="text-red-500"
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
  );
}
