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

  // style colors (sesuai gaya Customer)
  const labelColor = "#8B6F56";
  const borderColor = "#CBB69A";
  const buttonColor = "#6B4F36";

  useEffect(() => {
    const fetchTypeBoxes = async () => {
      try {
        const data = await getTypeBoxes(token);
        const items = data?.items || data?.data || data || [];
        setTypeBoxes(Array.isArray(items) ? items : []);
      } catch (err) {
        console.error("Gagal fetch typebox:", err);
      }
    };
    fetchTypeBoxes();
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createFlute(token, form);
      // optional: show toast / alert
      // alert("Flute berhasil ditambahkan!");
      navigate("/flutes");
    } catch (err) {
      console.error("Gagal menambah flute:", err);
      alert("Gagal menambah flute: " + (err.message || err));
    } finally {
      setLoading(false);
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
          Tambah Flute
        </h1>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <form onSubmit={handleSubmit} className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Kode Flute */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                Kode Flute
              </label>
              <input
                name="kode_flute"
                value={form.kode_flute}
                onChange={handleChange}
                type="text"
                required
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="Masukkan kode flute"
              />
            </div>

            {/* Type Box */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                Type Box
              </label>
              <select
                name="type_box_id"
                value={form.type_box_id}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
              >
                <option value="">-- Pilih Type Box --</option>
                {Array.isArray(typeBoxes) &&
                  typeBoxes.map((tb) => (
                    <option key={tb.id} value={tb.id}>
                      {tb.code ?? tb.kode ?? tb.name ?? `#${tb.id}`}
                    </option>
                  ))}
              </select>
            </div>

            {/* Joint */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                Joint
              </label>
              <input
                name="joint"
                value={form.joint}
                onChange={handleChange}
                type="text"
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="Joint"
              />
            </div>

            {/* Plap */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                Plap
              </label>
              <input
                name="plap"
                value={form.plap}
                onChange={handleChange}
                type="text"
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="Plap"
              />
            </div>

            {/* P1 */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                P1
              </label>
              <input
                name="p1"
                value={form.p1}
                onChange={handleChange}
                type="number"
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="P1"
              />
            </div>

            {/* L1 */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                L1
              </label>
              <input
                name="l1"
                value={form.l1}
                onChange={handleChange}
                type="number"
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="L1"
              />
            </div>

            {/* P2 */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                P2
              </label>
              <input
                name="p2"
                value={form.p2}
                onChange={handleChange}
                type="number"
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="P2"
              />
            </div>

            {/* L2 */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                L2
              </label>
              <input
                name="l2"
                value={form.l2}
                onChange={handleChange}
                type="number"
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="L2"
              />
            </div>

            {/* Tinggi */}
            <div>
              <label className="text-xs mb-2 block" style={{ color: labelColor }}>
                Tinggi
              </label>
              <input
                name="tinggi"
                value={form.tinggi}
                onChange={handleChange}
                type="number"
                className="w-full p-3 rounded-lg focus:outline-none"
                style={{ border: `1px solid ${borderColor}`, background: "white" }}
                placeholder="Tinggi"
              />
            </div>

            {/* spacer untuk menjaga layout simetris */}
            <div />
          </div>

          {/* tombol Simpan bulat di kanan bawah */}
          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => navigate("/flutes")}
              className="rounded-full px-6 py-3 text-white shadow-lg mr-3"
              style={{ background: "#9CA3AF", minWidth: 120 }}
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-full px-6 py-3 text-white shadow-lg"
              style={{
                background: buttonColor,
                opacity: loading ? 0.7 : 1,
                minWidth: 120,
              }}
            >
              {loading ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
