// src/pages/AddFlutePage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createFlute } from "../services/fluteServices";
import { getTypeBoxes } from "../services/typeBoxService";

export default function AddFlutePage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [typeBoxes, setTypeBoxes] = useState([]);
  const [form, setForm] = useState({
    kode_flute: "",
    type_box_id: "",
    joint: "",
    plap: "",
    p1: "",
    l1: "",
    p2: "",
    l2: "",
    tinggi: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTypeBoxes = async () => {
      try {
        const data = await getTypeBoxes(token);
        // toleransi terhadap beberapa bentuk respons
        const items = data.items || data.data || data;
        setTypeBoxes(Array.isArray(items) ? items : []);
      } catch (err) {
        console.error("Gagal fetch typebox:", err);
      }
    };
    fetchTypeBoxes();
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // nama saat ini sudah snake_case pada input => langsung pakai
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createFlute(token, form);
      alert("Flute berhasil ditambahkan!");
      navigate("/flutes");
    } catch (err) {
      alert("Gagal menambah flute: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="p-6 bg-white rounded-lg shadow">
        <h1 className="text-xl font-bold mb-4">Tambah Flute</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1">Kode Flute</label>
            <input
              type="text"
              name="kode_flute"
              value={form.kode_flute}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />
          </div>

          <div>
            <label className="block mb-1">Type Box</label>
            <select
              name="type_box_id"
              value={form.type_box_id}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            >
              <option value="">-- Pilih Type Box --</option>
              {Array.isArray(typeBoxes) &&
                typeBoxes.map((tb) => (
                  <option key={tb.id} value={tb.id}>
                    {tb.code}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label className="block mb-1">Joint</label>
            <input
              type="text"
              name="joint"
              value={form.joint}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>

          <div>
            <label className="block mb-1">Plap</label>
            <input
              type="text"
              name="plap"
              value={form.plap}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">P1</label>
              <input
                type="number"
                name="p1"
                value={form.p1}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>
            <div>
              <label className="block mb-1">L1</label>
              <input
                type="number"
                name="l1"
                value={form.l1}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>
            <div>
              <label className="block mb-1">P2</label>
              <input
                type="number"
                name="p2"
                value={form.p2}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>
            <div>
              <label className="block mb-1">L2</label>
              <input
                type="number"
                name="l2"
                value={form.l2}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </div>
          </div>

          <div>
            <label className="block mb-1">Tinggi</label>
            <input
              type="number"
              name="tinggi"
              value={form.tinggi}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => navigate("/flutes")}
              className="px-4 py-2 bg-gray-400 text-white rounded"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              {loading ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
