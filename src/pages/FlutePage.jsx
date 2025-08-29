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

  // Fetch ketika page / limit / search berubah
  useEffect(() => {
    fetchFlutes({ page, limit, search });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit, search]);

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin hapus Flute ini?")) return;
    try {
      await removeFlute(id);
      fetchFlutes({ page, limit, search });
    } catch (err) {
      alert("Gagal menghapus flute: " + (err.message || err));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="p-6">
      <div className="p-6 bg-white rounded-lg shadow">
        {/* Header + Tambah */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">Flute</h1>
          <button
            onClick={() => navigate("/flutes/add")}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
          >
            + Tambah Flute
          </button>
        </div>

        {/* Search bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Cari kode flute..."
            value={q}
            onChange={(e) => {
              setPage(1);
              setQ(e.target.value);
              setSearch(e.target.value);
            }}
            className="border p-2 rounded w-64"
          />
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-orange-200">
              <tr>
                <th className="p-2">No.</th>
                <th className="p-2">Kode Flute</th>
                <th className="p-2">Type Box</th>
                <th className="p-2">Joint</th>
                <th className="p-2">Plap</th>
                <th className="p-2">P1</th>
                <th className="p-2">L1</th>
                <th className="p-2">P2</th>
                <th className="p-2">L2</th>
                <th className="p-2">Tinggi</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {flutes.length === 0 ? (
                <tr>
                  <td
                    colSpan="11"
                    className="text-center p-4 text-gray-500 italic"
                  >
                    Belum ada data Flute
                  </td>
                </tr>
              ) : (
                flutes.map((flute, index) => (
                  <tr
                    key={flute.id || index}
                    className={
                      index % 2 === 0 ? "bg-orange-50" : "bg-orange-100"
                    }
                  >
                    <td className="p-2">
                      {(pagination.currentPage - 1) * limit + index + 1}
                    </td>
                    <td className="p-2">{flute.kode_flute || "-"}</td>
                    <td className="p-2">
                      {flute.typeBox ? flute.typeBox.code : "-"}
                    </td>
                    <td className="p-2">{flute.joint ?? "-"}</td>
                    <td className="p-2">{flute.plap ?? "-"}</td>
                    <td className="p-2">{flute.p1 ?? "-"}</td>
                    <td className="p-2">{flute.l1 ?? "-"}</td>
                    <td className="p-2">{flute.p2 ?? "-"}</td>
                    <td className="p-2">{flute.l2 ?? "-"}</td>
                    <td className="p-2">{flute.tinggi ?? "-"}</td>
                    <td className="p-2">
                      <button
                        onClick={() => navigate(`/flutes/edit/${flute.id}`)}
                        className="text-blue-500 mr-2"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(flute.id)}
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

        {/* Pagination simple seperti customer */}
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
    </div>
  );
}
