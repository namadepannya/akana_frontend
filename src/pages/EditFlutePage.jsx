// src/pages/EditFlutePage.jsx
import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getFluteById, updateFlute } from "../services/fluteServices";
import { getTypeBoxes } from "../services/typeBoxService";

export default function EditFlutePage() {
  const navigate = useNavigate();
  const { id } = useParams();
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
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    const fetchTypeBoxes = async () => {
      try {
        const data = await getTypeBoxes(token);
        const items = data.items || data.data || data;
        setTypeBoxes(Array.isArray(items) ? items : []);
      } catch (err) {
        console.error("Gagal fetch typebox:", err);
      }
    };
    fetchTypeBoxes();
  }, [token]);

  const fetchOnce = useRef(false);

  useEffect(() => {
    if (fetchOnce.current) return; // skip jika sudah fetch
    fetchOnce.current = true;

    const fetchFlute = async () => {
      try {
        const flute = await getFluteById(token, id); // returns data object
        // flute mungkin berupa object langsung
        const res = flute || {};
        setForm({
          kode_flute: res.kode_flute ?? "",
          type_box_id: res.type_box_id ?? "",
          joint: res.joint ?? "",
          plap: res.plap ?? "",
          p1: res.p1 ?? "",
          l1: res.l1 ?? "",
          p2: res.p2 ?? "",
          l2: res.l2 ?? "",
          tinggi: res.tinggi ?? "",
        });
      } catch (err) {
        console.error("Gagal fetch flute:", err);
      } finally {
        setLoadingData(false);
      }
    };

    fetchFlute();
  }, [id, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateFlute(token, id, form);
      alert("Flute berhasil diperbarui!");
      navigate("/flutes");
    } catch (err) {
      alert("Gagal mengupdate flute: " + (err.message || err));
    } finally {
      setLoading(false);
    }
  };

  if (loadingData) return <div className="p-6">Loading data...</div>;

  return (
    <div className="p-6">
      <div className="p-6 bg-white rounded-lg shadow">
        <h1 className="text-xl font-bold mb-4">Edit Flute</h1>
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
              {typeBoxes.map((tb) => (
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
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              {loading ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
