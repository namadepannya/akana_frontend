    // src/pages/EditCustomerPage.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCustomerById, updateCustomer } from "../services/customerServices";

export default function EditCustomerPage() {
  const { id } = useParams();
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", address: "", npwp: "" });
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      const data = await getCustomerById(token, id);
      setFormData(data);
    };
    fetchData();
  }, [id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateCustomer(token, id, formData);
    navigate("/customers");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Edit Customer</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {["name", "phone", "email", "address", "npwp"].map((field) => (
          <div key={field}>
            <label className="block capitalize">{field}</label>
            <input
              type="text"
              value={formData[field] || ""}
              onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
              className="w-full border p-2 rounded"
            />
          </div>
        ))}
        <button className="bg-blue-500 text-white px-4 py-2 rounded">Update</button>
      </form>
    </div>
  );
}
