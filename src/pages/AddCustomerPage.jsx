// src/pages/AddCustomerPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCustomer } from "../services/customerServices";

export default function AddCustomerPage() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", address: "", npwp: "" });
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createCustomer(token, formData);
    navigate("/customers");
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Tambah Customer</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {["name", "phone", "email", "address", "npwp"].map((field) => (
          <div key={field}>
            <label className="block capitalize">{field}</label>
            <input
              type="text"
              value={formData[field]}
              onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
              className="w-full border p-2 rounded"
            />
          </div>
        ))}
        <button className="bg-green-500 text-white px-4 py-2 rounded">Simpan</button>
      </form>
    </div>
  );
}
