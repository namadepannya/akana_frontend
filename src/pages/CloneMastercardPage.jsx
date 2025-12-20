// src/pages/CloneMastercardPage.jsx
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
  // ❌ HAPUS getNextNomc karena tidak dipakai lagi
  JOINT_TYPE_OPTIONS, 
  TYPE_PACKING_OPTIONS, 
  WARNA_OPTIONS 
} from "../services/mastercardServices";

// Component untuk form item opsional
const OptionalItemForm = ({ 
  items, 
  onAdd, 
  onRemove, 
  onUpdate,
  title,
  flutes,
  papers
}) => {
  return (
    <div className="border rounded-lg p-4 bg-gray-50">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-medium text-gray-700">{title}</h3>
        <button
          type="button"
          onClick={onAdd}
          className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
        >
          + Tambah {title}
        </button>
      </div>
      
      {items.length === 0 ? (
        <p className="text-gray-500 text-sm">Belum ada data {title.toLowerCase()}.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className="bg-white p-4 rounded border">
              <div className="flex justify-between items-center mb-3">
                <span className="font-medium">{title} #{index + 1}</span>
                <button
                  type="button"
                  onClick={() => onRemove(index)}
                  className="bg-red-500 text-white px-2 py-1 rounded text-sm hover:bg-red-600"
                >
                  Hapus
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <div>
                  <label className="block font-medium text-sm">Ukuran (mm)</label>
                  <input
                    type="number"
                    value={item.ukuran}
                    onChange={(e) => onUpdate(index, 'ukuran', e.target.value)}
                    className="border p-2 rounded w-full"
                    placeholder="Contoh: 150"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block font-medium text-sm">Quantity</label>
                  <input
                    type="number"
                    value={item.qty}
                    onChange={(e) => onUpdate(index, 'qty', e.target.value)}
                    className="border p-2 rounded w-full"
                    placeholder="Jumlah per box"
                    min="0"
                  />
                </div>

                {/* ✅ TAMBAHAN: Input Jumlah Lubang (hanya untuk Partisi) */}
                {(title === "Partisi Panjang" || title === "Partisi Lebar") && (
                  <div>
                    <label className="block font-medium text-sm">Jumlah Lubang</label>
                    <input
                      type="number"
                      value={item.jumlah_lubang || ''}
                      onChange={(e) => onUpdate(index, 'jumlah_lubang', e.target.value)}
                      className="border p-2 rounded w-full"
                      placeholder="Jumlah lubang"
                      min="0"
                    />
                  </div>
                )}

                <div>
                  <label className="block font-medium text-sm">Flute</label>
                  <select
                    value={item.flutes_id || ''}
                    onChange={(e) => onUpdate(index, 'flutes_id', e.target.value)}
                    className="border p-2 rounded w-full"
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
                  <label className="block font-medium text-sm">Inner Paper</label>
                  <select
                    value={item.inner_paper_id || ''}
                    onChange={(e) => onUpdate(index, 'inner_paper_id', e.target.value)}
                    className="border p-2 rounded w-full"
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
                  <label className="block font-medium text-sm">Medium Paper</label>
                  <select
                    value={item.medium_paper_id || ''}
                    onChange={(e) => onUpdate(index, 'medium_paper_id', e.target.value)}
                    className="border p-2 rounded w-full"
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
                  <label className="block font-medium text-sm">Outer Paper</label>
                  <select
                    value={item.outer_paper_id || ''}
                    onChange={(e) => onUpdate(index, 'outer_paper_id', e.target.value)}
                    className="border p-2 rounded w-full"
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
  const { nomc } = useParams(); // Get nomc from URL
  const token = localStorage.getItem("token");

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

  // Fetch dropdown data dan existing mastercard
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);

        // Fetch dropdown data (TANPA fetch next NoMC)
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
        
        // ❌ HAPUS: Set NoMC baru
        // Backend akan generate otomatis saat clone

        // Fetch existing mastercard data
        if (nomc) {
          const mastercardData = await getMastercardByNomc(token, nomc);
          setOriginalNomc(mastercardData.nomc);

          // Pre-fill form dengan data existing (TANPA NoMC)
          setForm({
            nomc: "", // ✅ Kosong, backend akan generate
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
            pcs_per_ikat: mastercardData.pcs_per_ikat || ""
          });

          // Fetch dan pre-fill data opsional
          const [layersRes, padsRes, partisiPanjangRes, partisiLebarRes] = await Promise.all([
            getLayersByNomc(token, nomc),
            getPadsByNomc(token, nomc),
            getPartisiPanjangByNomc(token, nomc),
            getPartisiLebarByNomc(token, nomc)
          ]);

          // Convert data opsional, remove id agar tidak conflict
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

  // Handler untuk data opsional
  const addLayer = () => {
    setLayers(prev => [...prev, { 
      ukuran: '', qty: '', flutes_id: '', 
      inner_paper_id: '', medium_paper_id: '', outer_paper_id: '' 
    }]);
  };

  const removeLayer = (index) => {
    setLayers(prev => prev.filter((_, i) => i !== index));
  };

  const updateLayer = (index, field, value) => {
    setLayers(prev => prev.map((layer, i) => 
      i === index ? { ...layer, [field]: value } : layer
    ));
  };

  const addPad = () => {
    setPads(prev => [...prev, { 
      ukuran: '', qty: '', flutes_id: '', 
      inner_paper_id: '', medium_paper_id: '', outer_paper_id: '' 
    }]);
  };

  const removePad = (index) => {
    setPads(prev => prev.filter((_, i) => i !== index));
  };

  const updatePad = (index, field, value) => {
    setPads(prev => prev.map((pad, i) => 
      i === index ? { ...pad, [field]: value } : pad
    ));
  };

  const addPartisiPanjang = () => {
    setPartisiPanjang(prev => [...prev, { 
      ukuran: '', 
      qty: '', 
      jumlah_lubang: '',
      flutes_id: '', 
      inner_paper_id: '',
      medium_paper_id: '', 
      outer_paper_id: '' 
    }]);
  };

  const removePartisiPanjang = (index) => {
    setPartisiPanjang(prev => prev.filter((_, i) => i !== index));
  };

  const updatePartisiPanjang = (index, field, value) => {
    setPartisiPanjang(prev => prev.map((partisi, i) => 
      i === index ? { ...partisi, [field]: value } : partisi
    ));
  };

  const addPartisiLebar = () => {
    setPartisiLebar(prev => [...prev, { 
      ukuran: '', 
      qty: '',
      jumlah_lubang: '',
      flutes_id: '', 
      inner_paper_id: '', 
      medium_paper_id: '', 
      outer_paper_id: '' 
    }]);
  };

  const removePartisiLebar = (index) => {
    setPartisiLebar(prev => prev.filter((_, i) => i !== index));
  };

  const updatePartisiLebar = (index, field, value) => {
    setPartisiLebar(prev => prev.map((partisi, i) => 
      i === index ? { ...partisi, [field]: value } : partisi
    ));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      
      if (!form.customer_id || !form.nama_barang || !form.notes) {
        alert("Customer, Nama Barang, dan Notes wajib diisi!");
        return;
      }

      // Siapkan payload clone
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
            jumlah_lubang: parseInt(item.jumlah_lubang) || 0, // ✅ TAMBAHAN
            flutes_id: item.flutes_id ? parseInt(item.flutes_id) : null,
            inner_paper_id: item.inner_paper_id ? parseInt(item.inner_paper_id) : null,
            medium_paper_id: item.medium_paper_id ? parseInt(item.medium_paper_id) : null,
            outer_paper_id: item.outer_paper_id ? parseInt(item.outer_paper_id) : null
          })),
          partisiLebar: partisiLebar.filter(item => item.ukuran || item.qty).map(item => ({
            ukuran: parseInt(item.ukuran) || 0,
            qty: parseInt(item.qty) || 0,
            jumlah_lubang: parseInt(item.jumlah_lubang) || 0, // ✅ TAMBAHAN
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
      <div className="p-6">
        <div className="bg-white p-6 rounded shadow">
          <p>Loading data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="bg-white p-6 rounded shadow">
        <div className="mb-4">
          <h1 className="text-xl font-bold">Clone Master Card</h1>
          <p className="text-sm text-gray-600 mt-1">
            Original NoMC: <strong>{originalNomc}</strong> (akan di-lock setelah clone berhasil)
          </p>
          <p className="text-sm text-blue-600 mt-1">
            NoMC Baru akan di-generate otomatis saat Anda klik "Simpan Clone"
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* NoMC Baru - INFO ONLY */}
          <div className="bg-blue-50 border border-blue-300 rounded p-4">
            <label className="block font-medium text-blue-800">
              NoMC Baru (Auto-Generated)
            </label>
            <div className="text-gray-700 p-2 bg-white rounded border mt-1">
              Akan dibuat otomatis saat clone disimpan
            </div>
            <p className="text-sm text-blue-600 mt-1">
              Nomor akan di-generate oleh sistem saat Anda klik "Simpan Clone"
            </p>
          </div>

          {/* Customer */}
          <div>
            <label className="block font-medium">Customer <span className="text-red-500">*</span></label>
            <select
              name="customer_id"
              value={form.customer_id}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              required
            >
              <option value="">-- Pilih Customer --</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Nama Barang */}
          <div>
            <label className="block font-medium">Nama Barang <span className="text-red-500">*</span></label>
            <input
              type="text"
              name="nama_barang"
              value={form.nama_barang}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
            />
          </div>

            <div>
            <label className="block font-medium">
              Alasan Clone (Notes) <span className="text-red-500">*</span>
            </label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              required
              rows="3"
              placeholder="Contoh: Revisi ukuran kardus karena perubahan spek produk customer"
              className="border p-2 rounded w-full"
            />
            <p className="text-xs text-gray-500 mt-1">
              Jelaskan mengapa mastercard ini perlu di-clone (wajib diisi)
            </p>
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
              {typeBoxes.map((tb) => (
                <option key={tb.id} value={tb.id}>
                  {tb.code}
                </option>
              ))}
            </select>
          </div>

          {/* Ukuran */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block font-medium">Panjang (mm)</label>
              <input
                type="number"
                name="panjang"
                value={form.panjang}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                min="0"
              />
            </div>
            <div>
              <label className="block font-medium">Lebar (mm)</label>
              <input
                type="number"
                name="lebar"
                value={form.lebar}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                min="0"
              />
            </div>
            <div>
              <label className="block font-medium">Tinggi (mm)</label>
              <input
                type="number"
                name="tinggi"
                value={form.tinggi}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                min="0"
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
              {flutes.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.kode_flute}
                </option>
              ))}
            </select>
          </div>

          {/* Paper Specs */}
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
                {papers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code ? `${p.code} - ${p.paper_type || ''}` : p.name || `Paper ${p.id}`}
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
                {papers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.code ? `${p.code} - ${p.paper_type || ''}` : p.name || `Paper ${p.id}`}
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

          {/* Warna 1-4 */}
          {parseInt(form.colors_count) >= 1 && (
            <div className="border-t pt-4">
              <h3 className="font-medium text-gray-700 mb-3">Detail Warna</h3>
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
            </div>
          )}

          {/* Joint Type */}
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
              min="0"
            />
          </div>

          {/* Type Packing */}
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

          <hr className="border-gray-300" />

          {/* DATA OPSIONAL */}
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">
              Data Opsional (Dari Mastercard Original)
            </h2>

            {/* Layers */}
            <OptionalItemForm
              items={layers}
              onAdd={addLayer}
              onRemove={removeLayer}
              onUpdate={updateLayer}
              title="Layer"
              flutes={flutes}
              papers={papers}
            />

            {/* Pads */}
            <OptionalItemForm
              items={pads}
              onAdd={addPad}
              onRemove={removePad}
              onUpdate={updatePad}
              title="Pad"
              flutes={flutes}
              papers={papers}
            />

            {/* Partisi Panjang */}
            <OptionalItemForm
              items={partisiPanjang}
              onAdd={addPartisiPanjang}
              onRemove={removePartisiPanjang}
              onUpdate={updatePartisiPanjang}
              title="Partisi Panjang"
              flutes={flutes}
              papers={papers}
            />

            {/* Partisi Lebar */}
            <OptionalItemForm
              items={partisiLebar}
              onAdd={addPartisiLebar}
              onRemove={removePartisiLebar}
              onUpdate={updatePartisiLebar}
              title="Partisi Lebar"
              flutes={flutes}
              papers={papers}
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 font-medium"
            >
              Simpan Clone
            </button>
            <button
              type="button"
              onClick={() => navigate("/mastercards")}
              className="bg-gray-300 px-6 py-2 rounded hover:bg-gray-400 font-medium"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}