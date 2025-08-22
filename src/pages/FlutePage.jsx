// src/pages/FlutePage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFlutes } from "../hooks/useFlutes";

export default function FlutePage() {
  const navigate = useNavigate();
  const { flutes, pagination, loading, fetchFlutes, removeFlute } =
    useFlutes(localStorage.getItem("token"));

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchFlutes(page, limit, search);
  }, [page, limit, search]);

  const handleDelete = (id) => {
    if (window.confirm("Yakin hapus Flute ini?")) {
      removeFlute(id, () => fetchFlutes(page, limit, search));
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="p-6">
      <div className="p-6 bg-white rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">Flutes</h1>
          <button
            onClick={() => navigate("/flutes/add")}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
          >
            + Tambah Flute
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Cari kode flute / type box..."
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
                    key={flute.id}
                    className={
                      index % 2 === 0 ? "bg-orange-50" : "bg-orange-100"
                    }
                  >
                    <td className="p-2">{index + 1}</td>
                    <td className="p-2">{flute.kode_flute || "-"}</td>
                    <td className="p-2">
                      {flute.typeBox ? flute.typeBox.code : "-"}
                    </td>
                    <td className="p-2">{flute.joint || "-"}</td>
                    <td className="p-2">{flute.plap || "-"}</td>
                    <td className="p-2">{flute.p1 || "-"}</td>
                    <td className="p-2">{flute.l1 || "-"}</td>
                    <td className="p-2">{flute.p2 || "-"}</td>
                    <td className="p-2">{flute.l2 || "-"}</td>
                    <td className="p-2">{flute.tinggi || "-"}</td>
                    <td className="p-2">
                      <button
                        onClick={() => navigate(`/flutes/edit/${flute.id}`)}
                        className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(flute.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded"
                      >
                        Hapus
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

      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-4 py-2 rounded mt-4"
      >
        Logout
      </button>
    </div>
  );
}
