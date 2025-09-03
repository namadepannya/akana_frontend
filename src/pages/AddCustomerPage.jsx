// src/pages/AddCustomerPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCustomer } from "../services/customerServices";

export default function AddCustomerPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // tetap sesuai field asli: name, phone, email, address, npwp
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    npwp: "",
  });

  const [submitting, setSubmitting] = useState(false);

  // warna/style sesuai tampilan (ubah hex bila mau disesuaikan)
  const labelColor = "#8B6F56";   // warna teks label
  const borderColor = "#CBB69A";  // warna border input
  const buttonColor = "#6B4F36";  // warna tombol bulat

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSubmitting(true);
      await createCustomer(token, formData);
      navigate("/customers");
    } catch (err) {
      console.error("Gagal membuat customer:", err);
      alert("Gagal menyimpan customer. Cek console untuk detail.");
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6">
      {/* Header: back arrow + title */}
      <div className="mb-6 flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-1 rounded-full border"
          style={{ borderColor }}
          aria-label="Kembali"
        >
          <span style={{ color: labelColor, fontSize: 18 }}>‹</span>
        </button>
        <h1 className="text-2xl font-semibold" style={{ color: labelColor }}>
          Customer
        </h1>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <form onSubmit={handleSubmit} className="relative">
          {/* grid 2 kolom responsive */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                Customer
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="Nama pelanggan / perusahaan"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                No Telepon
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="0859xxxxxxx"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="email@company.com"
              />
            </div>

            {/* Address */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                Address
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="Alamat lengkap"
              />
            </div>

            {/* NPWP (letakkan pada kolom pertama baris bawah agar rapi) */}
            <div className="md:col-span-1">
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                No NPWP
              </label>
              <input
                type="text"
                value={formData.npwp}
                onChange={(e) => setFormData({ ...formData, npwp: e.target.value })}
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="02.345.678.9-012.000"
              />
            </div>

            {/* spacer kanan (kosong) untuk menjaga tata letak simetris */}
            <div className="md:col-span-1" />
          </div>

          {/* tombol Tambah di pojok kanan bawah */}
          <div className="mt-8 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full px-6 py-3 text-white shadow-lg"
              style={{
                background: buttonColor,
                opacity: submitting ? 0.7 : 1,
                minWidth: 120,
              }}
            >
              {submitting ? "Menambahkan..." : "Tambah"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
