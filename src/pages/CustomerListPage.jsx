import { useNavigate } from "react-router-dom";
import { useCustomers } from "../hooks/useCustomer";

export default function CustomerPage() {
  const navigate = useNavigate();
  const { customers, loading, removeCustomer } = useCustomers(navigate);

  const handleDelete = (id) => {
    if (window.confirm("Yakin hapus data ini?")) {
      removeCustomer(id);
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
          <h1 className="text-xl font-bold">Customer</h1>
          <button
            onClick={() => navigate("/customers/add")}
            className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
          >
            + Tambah Customer
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="bg-orange-200">
              <tr>
                <th className="p-2">No.</th>
                <th className="p-2">Nama</th>
                <th className="p-2">Alamat</th>
                <th className="p-2">Telepon</th>
                <th className="p-2">NPWP</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((cust, index) => (
                <tr
                  key={cust.id}
                  className={index % 2 === 0 ? "bg-orange-50" : "bg-orange-100"}
                >
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2">{cust.name}</td>
                  <td className="p-2">{cust.address}</td>
                  <td className="p-2">{cust.phone}</td>
                  <td className="p-2">
                    {cust.npwp && cust.npwp.trim() !== "" ? (
                      <span className="text-black">{cust.npwp}</span>
                    ) : (
                      <span className="text-gray-400 italic">
                        000000000000000
                      </span>
                    )}
                  </td>
                  <td className="p-2">
                    <button
                      onClick={() => navigate(`/customers/edit/${cust.id}`)}
                      className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cust.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Hapus
                    </button>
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
