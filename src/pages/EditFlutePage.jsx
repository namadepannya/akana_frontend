// src/pages/EditFlutePage.jsx - MINIMALIST WITH DARK MODE
import { useState, useEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getFluteById, updateFlute } from "../services/fluteServices";
import { getTypeBoxes } from "../services/typeBoxService";

export default function EditFlutePage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const token = localStorage.getItem("token");

  // Detect dark mode
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    
    checkDarkMode();
    
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    return () => observer.disconnect();
  }, []);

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
        setTypeBoxes([]);
      }
    };
    fetchTypeBoxes();
  }, [token]);

  const fetchOnce = useRef(false);

  useEffect(() => {
    if (fetchOnce.current) return;
    fetchOnce.current = true;

    const fetchFlute = async () => {
      try {
        const flute = await getFluteById(token, id);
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
        alert("Gagal memuat data flute: " + (err.message || err));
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

  if (loadingData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center transition-colors">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading data flute...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Header with back button */}
        <div className="mb-4 sm:mb-6 flex items-center gap-3 sm:gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 sm:p-2.5 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
            aria-label="Kembali"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Edit Flute
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 text-xs sm:text-sm">
              Perbarui informasi flute
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden transition-colors">
          <form onSubmit={handleSubmit}>
            <div className="p-4 sm:p-5 md:p-6 lg:p-8">
              {/* Grid 2 kolom responsive */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                {/* Kode Flute */}
                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Kode Flute <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="kode_flute"
                    value={form.kode_flute}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="Masukkan kode flute"
                  />
                </div>

                {/* Type Box */}
                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Type Box <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="type_box_id"
                    value={form.type_box_id}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">-- Pilih Type Box --</option>
                    {typeBoxes.map((tb) => (
                      <option key={tb.id} value={tb.id}>
                        {tb.code ?? tb.kode ?? tb.name ?? `#${tb.id}`}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Joint */}
                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Joint
                  </label>
                  <input
                    type="text"
                    name="joint"
                    value={form.joint}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="Joint"
                  />
                </div>

                {/* Plap */}
                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Plap
                  </label>
                  <input
                    type="text"
                    name="plap"
                    value={form.plap}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="Plap"
                  />
                </div>

                {/* P1 */}
                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    P1
                  </label>
                  <input
                    type="number"
                    name="p1"
                    value={form.p1}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="P1"
                  />
                </div>

                {/* L1 */}
                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    L1
                  </label>
                  <input
                    type="number"
                    name="l1"
                    value={form.l1}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="L1"
                  />
                </div>

                {/* P2 */}
                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    P2
                  </label>
                  <input
                    type="number"
                    name="p2"
                    value={form.p2}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="P2"
                  />
                </div>

                {/* L2 */}
                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    L2
                  </label>
                  <input
                    type="number"
                    name="l2"
                    value={form.l2}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="L2"
                  />
                </div>

                {/* Tinggi */}
                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Tinggi
                  </label>
                  <input
                    type="number"
                    name="tinggi"
                    value={form.tinggi}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="Tinggi"
                  />
                </div>

                {/* Spacer untuk menjaga layout */}
                <div className="hidden md:block" />
              </div>
            </div>

            {/* Submit Button Section */}
            <div className="bg-gray-50 dark:bg-gray-800/50 px-4 sm:px-5 md:px-6 lg:px-8 py-4 sm:py-5 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-end gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => navigate("/flutes")}
                className="px-6 py-3 sm:py-2.5 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium transition-colors order-2 sm:order-1 w-full sm:w-auto"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 sm:py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg order-1 sm:order-2 w-full sm:w-auto"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                    </svg>
                    <span>Menyimpan...</span>
                  </span>
                ) : (
                  "Simpan Perubahan"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}