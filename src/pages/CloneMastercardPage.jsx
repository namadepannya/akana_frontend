// src/pages/CloneMastercardPage.jsx - MINIMALIST WITH DARK MODE
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getCustomers,
  getTypeBoxes,
  getFlutes,
  getPaperSpecs,
  cloneMastercard,
  getMastercardByNomc,
  getLayersByNomc,
  getPadsByNomc,
  getPartisiPanjangByNomc,
  getPartisiLebarByNomc,
  JOINT_TYPE_OPTIONS, 
  TYPE_PACKING_OPTIONS, 
  WARNA_OPTIONS 
} from "../services/mastercardServices";

// Component untuk form item opsional - MINIMALIST DARK MODE
const OptionalItemForm = ({ 
  items, 
  onAdd, 
  onRemove, 
  onUpdate,
  title,
  flutes,
  papers,
  isDark
}) => {
  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 sm:p-4 bg-gray-50 dark:bg-gray-800/50 transition-colors">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-4">
        <h3 className="text-sm sm:text-base font-medium text-gray-700 dark:text-gray-300">{title}</h3>
        <button
          type="button"
          onClick={onAdd}
          className="px-4 py-2 text-sm sm:text-base bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors w-full sm:w-auto"
        >
          + Tambah {title}
        </button>
      </div>
      
      {items.length === 0 ? (
        <p className="text-xs sm:text-sm text-center py-4 text-gray-500 dark:text-gray-400">
          Belum ada data {title.toLowerCase()}. Klik "Tambah {title}" jika diperlukan.
        </p>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          {items.map((item, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 sm:p-4 rounded-lg transition-colors">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-3">
                <span className="text-sm sm:text-base font-medium text-gray-900 dark:text-gray-100">{title} #{index + 1}</span>
                <button
                  type="button"
                  onClick={() => onRemove(index)}
                  className="px-4 py-2 text-xs sm:text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors w-full sm:w-auto"
                >
                  Hapus
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                    Ukuran (mm)
                  </label>
                  <input
                    type="number"
                    value={item.ukuran}
                    onChange={(e) => onUpdate(index, 'ukuran', e.target.value)}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="Contoh: 150"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                    Quantity
                  </label>
                  <input
                    type="number"
                    value={item.qty}
                    onChange={(e) => onUpdate(index, 'qty', e.target.value)}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="Jumlah per box"
                    min="0"
                  />
                </div>

                {(title === "Partisi Panjang" || title === "Partisi Lebar") && (
                  <div>
                    <label className="block text-xs sm:text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                      Jumlah Lubang
                    </label>
                    <input
                      type="number"
                      value={item.jumlah_lubang || ''}
                      onChange={(e) => onUpdate(index, 'jumlah_lubang', e.target.value)}
                      className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      placeholder="Jumlah lubang"
                      min="0"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                    Flute
                  </label>
                  <select
                    value={item.flutes_id || ''}
                    onChange={(e) => onUpdate(index, 'flutes_id', e.target.value)}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">-- Pilih Flute --</option>
                    {flutes.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.kode_flute}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                    Inner Paper
                  </label>
                  <select
                    value={item.inner_paper_id || ''}
                    onChange={(e) => onUpdate(index, 'inner_paper_id', e.target.value)}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">-- Pilih Paper --</option>
                    {papers.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.code ? `${p.code} - ${p.paper_type || ''}` : p.name || `Paper ${p.id}`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                    Medium Paper
                  </label>
                  <select
                    value={item.medium_paper_id || ''}
                    onChange={(e) => onUpdate(index, 'medium_paper_id', e.target.value)}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">-- Pilih Paper --</option>
                    {papers.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.code ? `${p.code} - ${p.paper_type || ''}` : p.name || `Paper ${p.id}`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                    Outer Paper
                  </label>
                  <select
                    value={item.outer_paper_id || ''}
                    onChange={(e) => onUpdate(index, 'outer_paper_id', e.target.value)}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">-- Pilih Paper --</option>
                    {papers.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.code ? `${p.code} - ${p.paper_type || ''}` : p.name || `Paper ${p.id}`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default function CloneMastercardPage() {
  const navigate = useNavigate();
  const { nomc } = useParams();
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
    pcs_per_ikat: "",
    notes: ""
  });

  const [layers, setLayers] = useState([]);
  const [pads, setPads] = useState([]);
  const [partisiPanjang, setPartisiPanjang] = useState([]);
  const [partisiLebar, setPartisiLebar] = useState([]);

  const [customers, setCustomers] = useState([]);
  const [typeBoxes, setTypeBoxes] = useState([]);
  const [flutes, setFlutes] = useState([]);
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [originalNomc, setOriginalNomc] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);

        const [customersRes, typeBoxesRes, flutesRes, papersRes] = await Promise.all([
          getCustomers(token),
          getTypeBoxes(token),
          getFlutes(token),
          getPaperSpecs(token)
        ]);

        setCustomers(Array.isArray(customersRes) ? customersRes : customersRes.data || []);
        setTypeBoxes(Array.isArray(typeBoxesRes) ? typeBoxesRes : typeBoxesRes.data || []);
        setFlutes(Array.isArray(flutesRes) ? flutesRes : flutesRes.items || flutesRes.data || []);
        setPapers(Array.isArray(papersRes) ? papersRes : papersRes.data || []);

        if (nomc) {
          const mastercardData = await getMastercardByNomc(token, nomc);
          setOriginalNomc(mastercardData.nomc);

          setForm({
            nomc: "",
            customer_id: mastercardData.customer_id || "",
            nama_barang: mastercardData.nama_barang || "",
            type_box_id: mastercardData.type_box_id || "",
            panjang: mastercardData.panjang || "",
            lebar: mastercardData.lebar || "",
            tinggi: mastercardData.tinggi || "",
            flute_id: mastercardData.flute_id || "",
            inner_paper_id: mastercardData.inner_paper_id || "",
            medium_paper_id: mastercardData.medium_paper_id || "",
            outer_paper_id: mastercardData.outer_paper_id || "",
            colors_count: mastercardData.colors_count || 0,
            joint_type: mastercardData.joint_type || '',
            type_packing: mastercardData.type_packing || '',
            warna_1: mastercardData.warna_1 || '',
            warna_2: mastercardData.warna_2 || '',
            warna_3: mastercardData.warna_3 || '',
            warna_4: mastercardData.warna_4 || '',
            pcs_per_ikat: mastercardData.pcs_per_ikat || "",
            notes: ""
          });

          const [layersRes, padsRes, partisiPanjangRes, partisiLebarRes] = await Promise.all([
            getLayersByNomc(token, nomc),
            getPadsByNomc(token, nomc),
            getPartisiPanjangByNomc(token, nomc),
            getPartisiLebarByNomc(token, nomc)
          ]);

          const mapOptionalData = (items) => items.map(item => ({
            ukuran: item.ukuran || '',
            qty: item.qty || '',
            jumlah_lubang: item.jumlah_lubang || '',
            flutes_id: item.flutes_id || item.flute?.id || '',
            inner_paper_id: item.inner_paper_id || item.innerPaper?.id || '',
            medium_paper_id: item.medium_paper_id || item.mediumPaper?.id || '',
            outer_paper_id: item.outer_paper_id || item.outerPaper?.id || ''
          }));

          setLayers(mapOptionalData(layersRes.data || layersRes || []));
          setPads(mapOptionalData(padsRes.data || padsRes || []));
          setPartisiPanjang(mapOptionalData(partisiPanjangRes.data || partisiPanjangRes || []));
          setPartisiLebar(mapOptionalData(partisiLebarRes.data || partisiLebarRes || []));
        }

      } catch (err) {
        console.error("Gagal fetch data:", err);
        alert("Gagal memuat data: " + err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [token, nomc]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const addLayer = () => {
    setLayers(prev => [...prev, { ukuran: '', qty: '', flutes_id: '', inner_paper_id: '', medium_paper_id: '', outer_paper_id: '' }]);
  };

  const removeLayer = (index) => {
    setLayers(prev => prev.filter((_, i) => i !== index));
  };

  const updateLayer = (index, field, value) => {
    setLayers(prev => prev.map((layer, i) => i === index ? { ...layer, [field]: value } : layer));
  };

  const addPad = () => {
    setPads(prev => [...prev, { ukuran: '', qty: '', flutes_id: '', inner_paper_id: '', medium_paper_id: '', outer_paper_id: '' }]);
  };

  const removePad = (index) => {
    setPads(prev => prev.filter((_, i) => i !== index));
  };

  const updatePad = (index, field, value) => {
    setPads(prev => prev.map((pad, i) => i === index ? { ...pad, [field]: value } : pad));
  };

  const addPartisiPanjang = () => {
    setPartisiPanjang(prev => [...prev, { ukuran: '', qty: '', jumlah_lubang: '', flutes_id: '', inner_paper_id: '', medium_paper_id: '', outer_paper_id: '' }]);
  };

  const removePartisiPanjang = (index) => {
    setPartisiPanjang(prev => prev.filter((_, i) => i !== index));
  };

  const updatePartisiPanjang = (index, field, value) => {
    setPartisiPanjang(prev => prev.map((partisi, i) => i === index ? { ...partisi, [field]: value } : partisi));
  };

  const addPartisiLebar = () => {
    setPartisiLebar(prev => [...prev, { ukuran: '', qty: '', jumlah_lubang: '', flutes_id: '', inner_paper_id: '', medium_paper_id: '', outer_paper_id: '' }]);
  };

  const removePartisiLebar = (index) => {
    setPartisiLebar(prev => prev.filter((_, i) => i !== index));
  };

  const updatePartisiLebar = (index, field, value) => {
    setPartisiLebar(prev => prev.map((partisi, i) => i === index ? { ...partisi, [field]: value } : partisi));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (!form.customer_id || !form.nama_barang || !form.notes) {
        alert("Customer, Nama Barang, dan Notes wajib diisi!");
        return;
      }

      const clonePayload = {
        mastercard: {
          customer_id: parseInt(form.customer_id),
          nama_barang: form.nama_barang,
          type_box_id: form.type_box_id ? parseInt(form.type_box_id) : null,
          panjang: parseInt(form.panjang) || 0,
          lebar: parseInt(form.lebar) || 0,
          tinggi: parseInt(form.tinggi) || 0,
          flute_id: form.flute_id ? parseInt(form.flute_id) : null,
          inner_paper_id: form.inner_paper_id ? parseInt(form.inner_paper_id) : null,
          medium_paper_id: form.medium_paper_id ? parseInt(form.medium_paper_id) : null,
          outer_paper_id: form.outer_paper_id ? parseInt(form.outer_paper_id) : null,
          colors_count: parseInt(form.colors_count) || 0,
          joint_type: form.joint_type || null,
          pcs_per_ikat: parseInt(form.pcs_per_ikat) || 0,
          type_packing: form.type_packing || null,
          warna_1: form.warna_1 || null,
          warna_2: form.warna_2 || null,
          warna_3: form.warna_3 || null,
          warna_4: form.warna_4 || null
        },
        notes: form.notes,
        layers: layers.filter(item => item.ukuran || item.qty).map(item => ({
          ukuran: parseInt(item.ukuran) || 0,
          qty: parseInt(item.qty) || 0,
          flutes_id: item.flutes_id ? parseInt(item.flutes_id) : null,
          inner_paper_id: item.inner_paper_id ? parseInt(item.inner_paper_id) : null,
          medium_paper_id: item.medium_paper_id ? parseInt(item.medium_paper_id) : null,
          outer_paper_id: item.outer_paper_id ? parseInt(item.outer_paper_id) : null
        })),
        pads: pads.filter(item => item.ukuran || item.qty).map(item => ({
          ukuran: parseInt(item.ukuran) || 0,
          qty: parseInt(item.qty) || 0,
          flutes_id: item.flutes_id ? parseInt(item.flutes_id) : null,
          inner_paper_id: item.inner_paper_id ? parseInt(item.inner_paper_id) : null,
          medium_paper_id: item.medium_paper_id ? parseInt(item.medium_paper_id) : null,
          outer_paper_id: item.outer_paper_id ? parseInt(item.outer_paper_id) : null
        })),
        partisiPanjang: partisiPanjang.filter(item => item.ukuran || item.qty).map(item => ({
          ukuran: parseInt(item.ukuran) || 0,
          qty: parseInt(item.qty) || 0,
          jumlah_lubang: parseInt(item.jumlah_lubang) || 0,
          flutes_id: item.flutes_id ? parseInt(item.flutes_id) : null,
          inner_paper_id: item.inner_paper_id ? parseInt(item.inner_paper_id) : null,
          medium_paper_id: item.medium_paper_id ? parseInt(item.medium_paper_id) : null,
          outer_paper_id: item.outer_paper_id ? parseInt(item.outer_paper_id) : null
        })),
        partisiLebar: partisiLebar.filter(item => item.ukuran || item.qty).map(item => ({
          ukuran: parseInt(item.ukuran) || 0,
          qty: parseInt(item.qty) || 0,
          jumlah_lubang: parseInt(item.jumlah_lubang) || 0,
          flutes_id: item.flutes_id ? parseInt(item.flutes_id) : null,
          inner_paper_id: item.inner_paper_id ? parseInt(item.inner_paper_id) : null,
          medium_paper_id: item.medium_paper_id ? parseInt(item.medium_paper_id) : null,
          outer_paper_id: item.outer_paper_id ? parseInt(item.outer_paper_id) : null
        }))
      };

      console.log("Payload Clone:", JSON.stringify(clonePayload, null, 2));

      const result = await cloneMastercard(token, originalNomc, clonePayload);
      alert(`Clone berhasil!\nMastercard baru: ${result.cloned_nomc}\nMastercard original (${originalNomc}) telah di-lock.`);
      navigate("/mastercards");
    } catch (err) {
      console.error("Error clone:", err);
      alert(`Gagal clone: ${err.message}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center transition-colors">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading data mastercard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden transition-colors">
          {/* Header */}
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 sm:p-5 md:p-6 lg:p-8 transition-colors">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              Clone Master Card
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 sm:mt-2 text-xs sm:text-sm md:text-base">
              Clone dari: <span className="font-medium text-blue-600 dark:text-blue-400">{originalNomc}</span> (akan di-lock setelah clone berhasil)
            </p>
            <div className="mt-2 border border-blue-200 dark:border-blue-900 rounded-lg p-2 sm:p-3 bg-blue-50 dark:bg-blue-900/20 transition-colors">
              <p className="text-xs sm:text-sm text-blue-700 dark:text-blue-300">
                NoMC baru akan di-generate otomatis oleh sistem saat Anda klik "Simpan Clone"
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="p-4 sm:p-5 md:p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              {/* NoMC Info */}
              <div className="border border-blue-200 dark:border-blue-900 rounded-lg p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 transition-colors">
                <label className="block text-sm sm:text-base font-medium text-blue-800 dark:text-blue-400">
                  NoMC Baru (Auto-Generated)
                </label>
                <div className="text-xs sm:text-sm text-blue-700 dark:text-blue-300 mt-2">
                  Nomor akan di-generate otomatis saat Anda klik "Simpan Clone"
                </div>
              </div>

              {/* Notes - REQUIRED FIELD */}
              <div>
                <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Alasan Clone (Notes) <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  placeholder="Contoh: Revisi ukuran kardus karena perubahan spek produk customer"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Jelaskan mengapa mastercard ini perlu di-clone (wajib diisi)
                </p>
              </div>

              {/* Customer */}
              <div>
                <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Customer <span className="text-red-500">*</span>
                </label>
                <select
                  name="customer_id"
                  value={form.customer_id}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  <option value="">-- Pilih Customer --</option>
                  {customers.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {/* Nama Barang */}
              <div>
                <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Nama Barang <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nama_barang"
                  value={form.nama_barang}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  placeholder="Masukkan nama barang"
                />
              </div>

              {/* Type Box */}
              <div>
                <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Type Box
                </label>
                <select
                  name="type_box_id"
                  value={form.type_box_id}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  <option value="">-- Pilih Type Box --</option>
                  {typeBoxes.map((tb) => (
                    <option key={tb.id} value={tb.id}>{tb.code}</option>
                  ))}
                </select>
              </div>

              {/* Ukuran */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Panjang (mm)
                  </label>
                  <input
                    type="number"
                    name="panjang"
                    value={form.panjang}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="0"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Lebar (mm)
                  </label>
                  <input
                    type="number"
                    name="lebar"
                    value={form.lebar}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="0"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Tinggi (mm)
                  </label>
                  <input
                    type="number"
                    name="tinggi"
                    value={form.tinggi}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    placeholder="0"
                    min="0"
                  />
                </div>
              </div>

              {/* Flute & Papers */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Flute
                  </label>
                  <select
                    name="flute_id"
                    value={form.flute_id}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">-- Pilih Flute --</option>
                    {flutes.map((f) => (
                      <option key={f.id} value={f.id}>{f.kode_flute}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Inner Paper
                  </label>
                  <select
                    name="inner_paper_id"
                    value={form.inner_paper_id}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">-- Pilih Paper --</option>
                    {papers.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.code ? `${p.code} - ${p.paper_type || ''}` : p.name || `Paper ${p.id}`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Medium Paper
                  </label>
                  <select
                    name="medium_paper_id"
                    value={form.medium_paper_id}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">-- Pilih Paper --</option>
                    {papers.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.code ? `${p.code} - ${p.paper_type || ''}` : p.name || `Paper ${p.id}`}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Outer Paper
                  </label>
                  <select
                    name="outer_paper_id"
                    value={form.outer_paper_id}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">-- Pilih Paper --</option>
                    {papers.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.code ? `${p.code} - ${p.paper_type || ''}` : p.name || `Paper ${p.id}`}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Colors Count */}
              <div>
                <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Jumlah Warna
                </label>
                <input
                  type="number"
                  name="colors_count"
                  value={form.colors_count}
                  onChange={handleChange}
                  min="0"
                  max="4"
                  className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                />
              </div>

              {/* Warna Details */}
              {parseInt(form.colors_count) >= 1 && (
                <div className="border-t border-gray-200 dark:border-gray-700 pt-5">
                  <h3 className="text-sm sm:text-base font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Detail Warna
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {parseInt(form.colors_count) >= 1 && (
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                          Warna 1
                        </label>
                        <select
                          name="warna_1"
                          value={form.warna_1}
                          onChange={handleChange}
                          className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        >
                          <option value="">-- Pilih Warna 1 --</option>
                          {WARNA_OPTIONS.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                      </div>
                    )}
                    
                    {parseInt(form.colors_count) >= 2 && (
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                          Warna 2
                        </label>
                        <select
                          name="warna_2"
                          value={form.warna_2}
                          onChange={handleChange}
                          className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        >
                          <option value="">-- Pilih Warna 2 --</option>
                          {WARNA_OPTIONS.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    {parseInt(form.colors_count) >= 3 && (
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                          Warna 3
                        </label>
                        <select
                          name="warna_3"
                          value={form.warna_3}
                          onChange={handleChange}
                          className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        >
                          <option value="">-- Pilih Warna 3 --</option>
                          {WARNA_OPTIONS.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    {parseInt(form.colors_count) >= 4 && (
                      <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                          Warna 4
                        </label>
                        <select
                          name="warna_4"
                          value={form.warna_4}
                          onChange={handleChange}
                          className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                        >
                          <option value="">-- Pilih Warna 4 --</option>
                          {WARNA_OPTIONS.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Joint Type, Pcs, Type Packing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Joint Type
                  </label>
                  <select
                    name="joint_type"
                    value={form.joint_type}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">-- Pilih Joint Type --</option>
                    {JOINT_TYPE_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Pcs per Ikat
                  </label>
                  <input
                    type="number"
                    name="pcs_per_ikat"
                    value={form.pcs_per_ikat}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    min="0"
                    placeholder="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Type Packing
                  </label>
                  <select
                    name="type_packing"
                    value={form.type_packing}
                    onChange={handleChange}
                    className="w-full px-3 py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    <option value="">-- Pilih Type Packing --</option>
                    {TYPE_PACKING_OPTIONS.map(option => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Data Opsional
                </h2>
                
                <div className="space-y-5">
                  <OptionalItemForm
                    items={layers}
                    onAdd={addLayer}
                    onRemove={removeLayer}
                    onUpdate={updateLayer}
                    title="Layer"
                    flutes={flutes}
                    papers={papers}
                    isDark={isDark}
                  />

                  <OptionalItemForm
                    items={pads}
                    onAdd={addPad}
                    onRemove={removePad}
                    onUpdate={updatePad}
                    title="Pad"
                    flutes={flutes}
                    papers={papers}
                    isDark={isDark}
                  />

                  <OptionalItemForm
                    items={partisiPanjang}
                    onAdd={addPartisiPanjang}
                    onRemove={removePartisiPanjang}
                    onUpdate={updatePartisiPanjang}
                    title="Partisi Panjang"
                    flutes={flutes}
                    papers={papers}
                    isDark={isDark}
                  />

                  <OptionalItemForm
                    items={partisiLebar}
                    onAdd={addPartisiLebar}
                    onRemove={removePartisiLebar}
                    onUpdate={updatePartisiLebar}
                    title="Partisi Lebar"
                    flutes={flutes}
                    papers={papers}
                    isDark={isDark}
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="submit"
                  className="px-6 py-3 sm:py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium w-full sm:w-auto transition-colors"
                >
                  Simpan Clone
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/mastercards")}
                  className="px-6 py-3 sm:py-2.5 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium w-full sm:w-auto transition-colors"
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}