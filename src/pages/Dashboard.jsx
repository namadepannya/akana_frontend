import { useNavigate } from "react-router-dom";
import { useTypeBoxes } from "../hooks/useTypeBoxes";

export default function Dashboard() {
  const navigate = useNavigate();
  const { typeBoxes, loading } = useTypeBoxes(navigate);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="p-6">
      <div className="p-6 bg-white rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">Type box</h1>
          <button className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">
            + Tambah Type Box
          </button>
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
                    <button className="text-blue-500 mr-2">✏️</button>
                    <button className="text-red-500">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="mt-4 flex justify-end">
          <span>Halaman 1 dari 1</span>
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
