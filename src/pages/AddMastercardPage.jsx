// src/pages/AddMastercardPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMastercards } from "../hooks/useMastercards";
// import service tambahan untuk ambil data customer, typebox, flute, paper
import {
  getCustomers,
  getTypeBoxes,
  getFlutes,
  getPaperSpecs,
  JOINT_TYPE_OPTIONS, 
  TYPE_PACKING_OPTIONS, 
  WARNA_OPTIONS 
} from "../services/mastercardServices";

export default function AddMastercardPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const { addMastercard } = useMastercards(token);

  // state form
  const [form, setForm] = useState({
    nomc: "",
    customer_id: "",
    nama_barang: "",
    type_box_id: "",
    panjang: "",
    lebar: "",
    tinggi: "",
    flute_id: "",
    inner_paper_id: "",
    medium_paper_id: "",
    outer_paper_id: "",
    colors_count: 0,
    joint_type: '',
    type_packing: '',
    warna_1: '',
    warna_2: '',
    warna_3: '',
    warna_4: '',
    pcs_per_ikat: ""
  });

  // state dropdown
  const [customers, setCustomers] = useState([]);
  const [typeBoxes, setTypeBoxes] = useState([]);
  const [flutes, setFlutes] = useState([]);
  const [papers, setPapers] = useState([]);

  // ambil data dropdown
  useEffect(() => {
    (async () => {
      try {
        const customersResponse = await getCustomers(token);
        const typeBoxesResponse = await getTypeBoxes(token);
        const flutesResponse = await getFlutes(token);
        const papersResponse = await getPaperSpecs(token);

        // Handle response berdasarkan struktur controller
        // Customer & TypeBox: { status, message, data, pagination }
        setCustomers(customersResponse.data || []);
        setTypeBoxes(typeBoxesResponse.data || []);
        
        // Flute: { success, message, items }
        setFlutes(flutesResponse.items || []);
        
        // PaperSpec: array langsung
        setPapers(Array.isArray(papersResponse) ? papersResponse : []);

        console.log("Data loaded:", {
          customers: customersResponse,
          typeBoxes: typeBoxesResponse,
          flutes: flutesResponse,
          papers: papersResponse
        });
      } catch (err) {
        console.error("Gagal fetch dropdown:", err);
        setCustomers([]);
        setTypeBoxes([]);
        setFlutes([]);
        setPapers([]);
      }
    })();
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addMastercard(form, () => navigate("/mastercards"));
      alert("Master Card berhasil ditambahkan!");
    } catch (err) {
      alert("Gagal menambahkan Master Card. Cek console.");
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <div className="bg-white p-6 rounded shadow">
        <h1 className="text-xl font-bold mb-4">Tambah Master Card</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* NoMC */}
          <div>
            <label className="block font-medium">NoMC</label>
            <input
              type="text"
              name="nomc"
              value={form.nomc}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Customer */}
          <div>
            <label className="block font-medium">Customer</label>
            <select
              name="customer_id"
              value={form.customer_id}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            >
              <option value="">-- Pilih Customer --</option>
              {Array.isArray(customers) && customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Nama Barang */}
          <div>
            <label className="block font-medium">Nama Barang</label>
            <input
              type="text"
              name="nama_barang"
              value={form.nama_barang}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Type Box */}
          <div>
            <label className="block font-medium">Type Box</label>
            <select
              name="type_box_id"
              value={form.type_box_id}
              onChange={handleChange}
              className="border p-2 rounded w-full"
            >
              <option value="">-- Pilih Type Box --</option>
              {Array.isArray(typeBoxes) && typeBoxes.map((tb) => (
                <option key={tb.id} value={tb.id}>
                  {tb.code}
                </option>
              ))}
            </select>
          </div>

          {/* Ukuran */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block font-medium">Panjang</label>
              <input
                type="number"
                name="panjang"
                value={form.panjang}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>
            <div>
              <label className="block font-medium">Lebar</label>
              <input
                type="number"
                name="lebar"
                value={form.lebar}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>
            <div>
              <label className="block font-medium">Tinggi</label>
              <input
                type="number"
                name="tinggi"
                value={form.tinggi}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>
          </div>

          {/* Flute */}
          <div>
            <label className="block font-medium">Flute</label>
            <select
              name="flute_id"
              value={form.flute_id}
              onChange={handleChange}
              className="border p-2 rounded w-full"
            >
              <option value="">-- Pilih Flute --</option>
              {Array.isArray(flutes) && flutes.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.kode_flute}
                </option>
              ))}
            </select>
          </div>

          {/* Paper */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block font-medium">Inner Paper</label>
              <select
                name="inner_paper_id"
                value={form.inner_paper_id}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              >
                <option value="">-- Pilih Paper --</option>
                {Array.isArray(papers) && papers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code} - {p.paper_type}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium">Medium Paper</label>
              <select
                name="medium_paper_id"
                value={form.medium_paper_id}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              >
                <option value="">-- Pilih Paper --</option>
                {Array.isArray(papers) && papers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code} - {p.paper_type}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-medium">Outer Paper</label>
              <select
                name="outer_paper_id"
                value={form.outer_paper_id}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              >
                <option value="">-- Pilih Paper --</option>
                {Array.isArray(papers) && papers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code} - {p.paper_type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Colors Count */}
          <div>
            <label className="block font-medium">Jumlah Warna</label>
            <input
              type="number"
              name="colors_count"
              value={form.colors_count}
              onChange={handleChange}
              min="0"
              max="4"
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Warna 1-4 - Show based on colors_count */}
          {parseInt(form.colors_count) >= 1 && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-medium">Warna 1</label>
                <select
                  name="warna_1"
                  value={form.warna_1}
                  onChange={handleChange}
                  className="border p-2 rounded w-full"
                >
                  <option value="">-- Pilih Warna 1 --</option>
                  {WARNA_OPTIONS.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              
              {parseInt(form.colors_count) >= 2 && (
                <div>
                  <label className="block font-medium">Warna 2</label>
                  <select
                    name="warna_2"
                    value={form.warna_2}
                    onChange={handleChange}
                    className="border p-2 rounded w-full"
                  >
                    <option value="">-- Pilih Warna 2 --</option>
                    {WARNA_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {parseInt(form.colors_count) >= 3 && (
                <div>
                  <label className="block font-medium">Warna 3</label>
                  <select
                    name="warna_3"
                    value={form.warna_3}
                    onChange={handleChange}
                    className="border p-2 rounded w-full"
                  >
                    <option value="">-- Pilih Warna 3 --</option>
                    {WARNA_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {parseInt(form.colors_count) >= 4 && (
                <div>
                  <label className="block font-medium">Warna 4</label>
                  <select
                    name="warna_4"
                    value={form.warna_4}
                    onChange={handleChange}
                    className="border p-2 rounded w-full"
                  >
                    <option value="">-- Pilih Warna 4 --</option>
                    {WARNA_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {/* Joint Type - Now dropdown */}
          <div>
            <label className="block font-medium">Joint Type</label>
            <select
              name="joint_type"
              value={form.joint_type}
              onChange={handleChange}
              className="border p-2 rounded w-full"
            >
              <option value="">-- Pilih Joint Type --</option>
              {JOINT_TYPE_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Pcs per Ikat */}
          <div>
            <label className="block font-medium">Pcs per Ikat</label>
            <input
              type="number"
              name="pcs_per_ikat"
              value={form.pcs_per_ikat}
              onChange={handleChange}
              className="border p-2 rounded w-full"
            />
          </div>

          {/* Type Packing - Now dropdown */}
          <div>
            <label className="block font-medium">Type Packing</label>
            <select
              name="type_packing"
              value={form.type_packing}
              onChange={handleChange}
              className="border p-2 rounded w-full"
            >
              <option value="">-- Pilih Type Packing --</option>
              {TYPE_PACKING_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <div className="flex gap-4">
            <button
              type="submit"
              className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
            >
              Simpan
            </button>
            <button
              type="button"
              onClick={() => navigate("/mastercards")}
              className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}