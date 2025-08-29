// src/pages/EditCustomerPage.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCustomerById, updateCustomer } from "../services/customerServices";

export default function EditCustomerPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    npwp: "",
  });

  const [loading, setLoading] = useState(true);

  // Fetch data customer by ID
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCustomerById(token, id);

        // Jika API mengembalikan { data: {...} }
        const customerData = res?.data ? res.data : res;

        setFormData({
          name: customerData.name || "",
          phone: customerData.phone || "",
          email: customerData.email || "",
          address: customerData.address || "",
          npwp: customerData.npwp || "",
        });
      } catch (error) {
        console.error("Error fetching customer:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, token]);

  // Update customer
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateCustomer(token, id, formData);
      navigate("/customers");
    } catch (error) {
      console.error("Error updating customer:", error);
    }
  };

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Edit Customer</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {["name", "phone", "email", "address", "npwp"].map((field) => (
          <div key={field}>
            <label className="block capitalize mb-1">{field}</label>
            <input
              type="text"
              value={formData[field] || ""}
              onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
              className="w-full border p-2 rounded"
            />
          </div>
        ))}
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Update
        </button>
      </form>
    </div>
  );
}
