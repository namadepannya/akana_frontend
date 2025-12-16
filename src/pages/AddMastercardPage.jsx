// src/pages/AddMastercardPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import {
  getCustomers,
  getTypeBoxes,
  getFlutes,
  // getPaperSpecs,
  createMastercardComplete,
  JOINT_TYPE_OPTIONS, 
  TYPE_PACKING_OPTIONS, 
  WARNA_OPTIONS 
} from "../services/mastercardServices";

// ✅ MAPPING ID PAPER DARI DATABASE
// ID 1 = "444" (tidak dipakai dalam kombinasi)
const PAPER_IDS = {
  'K125': 2,
  'K150': 3,
  'K200': 4,
  'K275': 5,
  'M125': 6,
  'M125X3': 7,
  'M150': 8,
  'M150X3': 9,
  'WK150': 10,
  'WK200': 11
};

// ✅ PAPER COMBINATIONS DENGAN IDs UNTUK SETIAP FLUTE TYPE
const PAPER_COMBINATIONS_WITH_IDS = {
  'B': [
    { label: 'M125 / M125 / M125', inner: 6, medium: 6, outer: 6 },
    { label: 'K125 / M125 / M125', inner: 2, medium: 6, outer: 6 },
    { label: 'K125 / M125 / K125', inner: 2, medium: 6, outer: 2 },
    { label: 'K150 / M125 / M125', inner: 3, medium: 6, outer: 6 },
    { label: 'K150 / M125 / K125', inner: 3, medium: 6, outer: 2 },
    { label: 'K150 / M125 / K150', inner: 3, medium: 6, outer: 3 },
    { label: 'K200 / M125 / M125', inner: 4, medium: 6, outer: 6 },
    { label: 'K200 / M125 / K125', inner: 4, medium: 6, outer: 2 },
    { label: 'K200 / M125 / K150', inner: 4, medium: 6, outer: 3 },
    { label: 'K200 / M125 / K200', inner: 4, medium: 6, outer: 4 },
    { label: 'K275 / M125 / M125', inner: 5, medium: 6, outer: 6 },
    { label: 'K275 / M125 / K125', inner: 5, medium: 6, outer: 2 },
    { label: 'K275 / M125 / K150', inner: 5, medium: 6, outer: 3 },
    { label: 'K275 / M125 / K200', inner: 5, medium: 6, outer: 4 },
    { label: 'K275 / M125 / K275', inner: 5, medium: 6, outer: 5 },
    { label: 'WK150 / M125 / M125', inner: 10, medium: 6, outer: 6 },
    { label: 'WK150 / M125 / K125', inner: 10, medium: 6, outer: 2 },
    { label: 'WK150 / M125 / K150', inner: 10, medium: 6, outer: 3 },
    { label: 'WK150 / M125 / K200', inner: 10, medium: 6, outer: 4 },
    { label: 'WK150 / M125 / K275', inner: 10, medium: 6, outer: 5 },
    { label: 'WK150 / M125 / WK150', inner: 10, medium: 6, outer: 10 },
    { label: 'WK200 / M125 / M125', inner: 11, medium: 6, outer: 6 },
    { label: 'WK200 / M125 / K125', inner: 11, medium: 6, outer: 2 },
    { label: 'WK200 / M125 / K150', inner: 11, medium: 6, outer: 3 },
    { label: 'WK200 / M125 / K200', inner: 11, medium: 6, outer: 4 },
    { label: 'WK200 / M125 / K275', inner: 11, medium: 6, outer: 5 },
    { label: 'WK200 / M125 / WK200', inner: 11, medium: 6, outer: 11 }
  ],
  'C': [
    { label: 'M125 / M125 / M125', inner: 6, medium: 6, outer: 6 },
    { label: 'K125 / M125 / M125', inner: 2, medium: 6, outer: 6 },
    { label: 'K125 / M125 / K125', inner: 2, medium: 6, outer: 2 },
    { label: 'K150 / M125 / M125', inner: 3, medium: 6, outer: 6 },
    { label: 'K150 / M125 / K125', inner: 3, medium: 6, outer: 2 },
    { label: 'K150 / M125 / K150', inner: 3, medium: 6, outer: 3 },
    { label: 'K200 / M125 / M125', inner: 4, medium: 6, outer: 6 },
    { label: 'K200 / M125 / K125', inner: 4, medium: 6, outer: 2 },
    { label: 'K200 / M125 / K150', inner: 4, medium: 6, outer: 3 },
    { label: 'K200 / M125 / K200', inner: 4, medium: 6, outer: 4 },
    { label: 'K200 / M150 / K200', inner: 4, medium: 8, outer: 4 },
    { label: 'K275 / M125 / M125', inner: 5, medium: 6, outer: 6 },
    { label: 'K275 / M125 / K125', inner: 5, medium: 6, outer: 2 },
    { label: 'K275 / M125 / K150', inner: 5, medium: 6, outer: 3 },
    { label: 'K275 / M125 / K200', inner: 5, medium: 6, outer: 4 },
    { label: 'K275 / M125 / K275', inner: 5, medium: 6, outer: 5 },
    { label: 'WK150 / M125 / M125', inner: 10, medium: 6, outer: 6 },
    { label: 'WK150 / M125 / K125', inner: 10, medium: 6, outer: 2 },
    { label: 'WK150 / M125 / K150', inner: 10, medium: 6, outer: 3 },
    { label: 'WK150 / M125 / K200', inner: 10, medium: 6, outer: 4 },
    { label: 'WK150 / M125 / K275', inner: 10, medium: 6, outer: 5 },
    { label: 'WK150 / M125 / WK150', inner: 10, medium: 6, outer: 10 },
    { label: 'WK200 / M125 / M125', inner: 11, medium: 6, outer: 6 },
    { label: 'WK200 / M125 / K125', inner: 11, medium: 6, outer: 2 },
    { label: 'WK200 / M125 / K150', inner: 11, medium: 6, outer: 3 },
    { label: 'WK200 / M125 / K200', inner: 11, medium: 6, outer: 4 },
    { label: 'WK200 / M125 / K275', inner: 11, medium: 6, outer: 5 },
    { label: 'WK200 / M125 / WK200', inner: 11, medium: 6, outer: 11 }
  ],
  'CB': [
    { label: 'M125 X 5', inner: 6, medium: 6, outer: 6 },
    { label: 'K125 / M125X3 / M125', inner: 2, medium: 7, outer: 6 },
    { label: 'K125 / M125X3 / K125', inner: 2, medium: 7, outer: 2 },
    { label: 'K150 / M125X3 / M125', inner: 3, medium: 7, outer: 6 },
    { label: 'K150 / M125X3 / K125', inner: 3, medium: 7, outer: 2 },
    { label: 'K150 / M125X3 / K150', inner: 3, medium: 7, outer: 3 },
    { label: 'K200 / M125X3 / M125', inner: 4, medium: 7, outer: 6 },
    { label: 'K200 / M125X3 / K125', inner: 4, medium: 7, outer: 2 },
    { label: 'K200 / M125X3 / K150', inner: 4, medium: 7, outer: 3 },
    { label: 'K200 / M125X3 / K200', inner: 4, medium: 7, outer: 4 },
    { label: 'K200 / M150X3 / K200', inner: 4, medium: 9, outer: 4 },
    { label: 'K275 / M125X3 / M125', inner: 5, medium: 7, outer: 6 },
    { label: 'K275 / M125X3 / K125', inner: 5, medium: 7, outer: 2 },
    { label: 'K275 / M125X3 / K150', inner: 5, medium: 7, outer: 3 },
    { label: 'K275 / M125X3 / K200', inner: 5, medium: 7, outer: 4 },
    { label: 'K275 / M125X3 / K275', inner: 5, medium: 7, outer: 5 },
    { label: 'WK150 / M125X3 / M125', inner: 10, medium: 7, outer: 6 },
    { label: 'WK150 / M125X3 / K125', inner: 10, medium: 7, outer: 2 },
    { label: 'WK150 / M125X3 / K150', inner: 10, medium: 7, outer: 3 },
    { label: 'WK150 / M125X3 / K200', inner: 10, medium: 7, outer: 4 },
    { label: 'WK150 / M125X3 / K275', inner: 10, medium: 7, outer: 5 },
    { label: 'WK150 / M125X3 / WK150', inner: 10, medium: 7, outer: 10 },
    { label: 'WK200 / M125X3 / M125', inner: 11, medium: 7, outer: 6 },
    { label: 'WK200 / M125X3 / K125', inner: 11, medium: 7, outer: 2 },
    { label: 'WK200 / M125X3 / K150', inner: 11, medium: 7, outer: 3 },
    { label: 'WK200 / M125X3 / K200', inner: 11, medium: 7, outer: 4 }
  ]
};

// ✅ Custom styles untuk react-select
const customSelectStyles = {
  control: (base) => ({
    ...base,
    minHeight: '42px',
    borderColor: '#d1d5db',
    '&:hover': {
      borderColor: '#9ca3af'
    }
  }),
  menu: (base) => ({
    ...base,
    zIndex: 9999
  })
};

// ✅ Fungsi untuk mendapatkan paper combinations berdasarkan flute
const getPaperCombinationsByFlute = (fluteCode) => {
  if (!fluteCode) return [];
  
  const normalizedCode = fluteCode.trim().toUpperCase();
  
  let fluteType = null;
  if (normalizedCode.includes('CB')) {
    fluteType = 'CB';
  } else if (normalizedCode.includes('C')) {
    fluteType = 'C';
  } else if (normalizedCode.includes('B')) {
    fluteType = 'B';
  }
  
  if (!fluteType || !PAPER_COMBINATIONS_WITH_IDS[fluteType]) {
    return [];
  }
  
  // Konversi ke format react-select options dengan value yang berisi IDs
  return PAPER_COMBINATIONS_WITH_IDS[fluteType].map(combo => ({
    value: JSON.stringify({ 
      label: combo.label,
      inner_paper_id: combo.inner, 
      medium_paper_id: combo.medium, 
      outer_paper_id: combo.outer 
    }),
    label: combo.label,
    inner_paper_id: combo.inner,
    medium_paper_id: combo.medium,
    outer_paper_id: combo.outer
  }));
};

// ✅ Fungsi untuk parse paper combination value
const parsePaperCombinationValue = (value) => {
  if (!value) return { inner_paper_id: null, medium_paper_id: null, outer_paper_id: null };
  
  try {
    // Value sudah dalam format JSON string
    const parsed = JSON.parse(value);
    return {
      inner_paper_id: parsed.inner_paper_id,
      medium_paper_id: parsed.medium_paper_id,
      outer_paper_id: parsed.outer_paper_id
    };
  } catch (e) {
    console.error("Error parsing paper combination:", e);
    return { inner_paper_id: null, medium_paper_id: null, outer_paper_id: null };
  }
};

// Component untuk form item opsional
const OptionalItemForm = ({ 
  items, 
  onAdd, 
  onRemove, 
  onUpdate,
  title,
  flutes,
  // paperCombinations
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
        <p className="text-gray-500 text-sm">Belum ada data {title.toLowerCase()}. Klik "Tambah {title}" jika diperlukan.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item, index) => {
            const selectedFlute = flutes.find(f => f.id === parseInt(item.flutes_id));
            const filteredPaperCombos = selectedFlute 
              ? getPaperCombinationsByFlute(selectedFlute.kode_flute)
              : [];
            
            return (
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
                    <label className="block font-medium text-sm mb-1">Ukuran (mm)</label>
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
                    <label className="block font-medium text-sm mb-1">Quantity</label>
                    <input
                      type="number"
                      value={item.qty}
                      onChange={(e) => onUpdate(index, 'qty', e.target.value)}
                      className="border p-2 rounded w-full"
                      placeholder="Jumlah per box"
                      min="0"
                    />
                  </div>

                  {(title === "Partisi Panjang" || title === "Partisi Lebar") && (
                    <div>
                      <label className="block font-medium text-sm mb-1">Jumlah Lubang</label>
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
                    <label className="block font-medium text-sm mb-1">Flute <span className="text-red-500">*</span></label>
                    <select
                      value={item.flutes_id || ''}
                      onChange={(e) => {
                        onUpdate(index, 'flutes_id', e.target.value);
                        onUpdate(index, 'paper_combination', '');
                      }}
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

                  <div className="md:col-span-2 lg:col-span-3">
                    <label className="block font-medium text-sm mb-1">
                      Paper Combination (Inner/Medium/Outer)
                    </label>
                    {!item.flutes_id ? (
                      <div className="border p-2 rounded w-full bg-gray-100 text-gray-500 text-sm">
                        ⚠️ Pilih Flute terlebih dahulu untuk melihat paper combinations
                      </div>
                    ) : filteredPaperCombos.length === 0 ? (
                      <div className="border p-2 rounded w-full bg-yellow-50 text-yellow-700 text-sm">
                        ⚠️ Tidak ada paper combination untuk flute ini
                      </div>
                    ) : (
                      <>
                        <Select
                          options={filteredPaperCombos}
                          value={filteredPaperCombos.find(c => c.value === item.paper_combination) || null}
                          onChange={(selected) => onUpdate(index, 'paper_combination', selected?.value || '')}
                          placeholder="Ketik atau pilih kombinasi paper..."
                          isClearable
                          isSearchable
                          styles={customSelectStyles}
                          noOptionsMessage={() => "Tidak ada kombinasi yang cocok"}
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          💡 Tip: Ketik kode paper untuk mencari (contoh: K125, K150, dll)
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default function AddMastercardPage() {
  const navigate = useNavigate();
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
    paper_combination: "",
    colors_count: 0,
    joint_type: '',
    type_packing: '',
    warna_1: '',
    warna_2: '',
    warna_3: '',
    warna_4: '',
    pcs_per_ikat: ""
  });

  const [layers, setLayers] = useState([]);
  const [pads, setPads] = useState([]);
  const [partisiPanjang, setPartisiPanjang] = useState([]);
  const [partisiLebar, setPartisiLebar] = useState([]);

  const [customers, setCustomers] = useState([]);
  const [customerOptions, setCustomerOptions] = useState([]);
  const [typeBoxes, setTypeBoxes] = useState([]);
  const [flutes, setFlutes] = useState([]);
  const [filteredMainPaperCombos, setFilteredMainPaperCombos] = useState([]);
  const [loading, setLoading] = useState(true);

  // State modal sukses
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [createdNoMC, setCreatedNoMC] = useState("");

  // Fetch dropdown data
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        
        const [customersRes, typeBoxesRes, flutesRes] = await Promise.all([
          getCustomers(token, { page: 1, limit: 9999 }),
          getTypeBoxes(token, { page: 1, limit: 9999 }),
          getFlutes(token, { page: 1, limit: 9999 })
        ]);

        const customersArray = Array.isArray(customersRes) ? customersRes : 
          customersRes?.data ? customersRes.data : 
          customersRes?.items ? customersRes.items : [];
        
        setCustomers(customersArray);
        
        const customerOpts = customersArray.map(c => ({
          value: c.id,
          label: c.name,
          customer: c
        }));
        setCustomerOptions(customerOpts);
        
        setTypeBoxes(
          Array.isArray(typeBoxesRes) ? typeBoxesRes : 
          typeBoxesRes?.data ? typeBoxesRes.data : 
          typeBoxesRes?.items ? typeBoxesRes.items : []
        );
        
        setFlutes(
          Array.isArray(flutesRes) ? flutesRes : 
          flutesRes?.items ? flutesRes.items : 
          flutesRes?.data ? flutesRes.data : []
        );

      } catch (err) {
        console.error("❌ Error fetching dropdown data:", err);
        alert("Gagal memuat data: " + err.message);
        setCustomers([]);
        setCustomerOptions([]);
        setTypeBoxes([]);
        setFlutes([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  // Update filtered paper combinations ketika flute berubah
  useEffect(() => {
    if (form.flute_id) {
      const selectedFlute = flutes.find(f => f.id === parseInt(form.flute_id));
      if (selectedFlute) {
        const filtered = getPaperCombinationsByFlute(selectedFlute.kode_flute);
        setFilteredMainPaperCombos(filtered);
      } else {
        setFilteredMainPaperCombos([]);
      }
    } else {
      setFilteredMainPaperCombos([]);
    }
  }, [form.flute_id, flutes]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'flute_id') {
      setForm((prev) => ({ 
        ...prev, 
        [name]: value,
        paper_combination: ''
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleCustomerChange = (selectedOption) => {
    setForm((prev) => ({ 
      ...prev, 
      customer_id: selectedOption ? selectedOption.value : '' 
    }));
  };

  const addLayer = () => {
    setLayers(prev => [...prev, { 
      ukuran: '', 
      qty: '', 
      flutes_id: '', 
      paper_combination: ''
    }]);
  };

  const removeLayer = (index) => {
    setLayers(prev => prev.filter((_, i) => i !== index));
  };

  const updateLayer = (index, field, value) => {
    setLayers(prev => prev.map((layer, i) => {
      if (i !== index) return layer;
      
      if (field === 'paper_combination') {
        const parsed = parsePaperCombinationValue(value);
        return {
          ...layer,
          paper_combination: value,
          inner_paper_id: parsed.inner_paper_id,
          medium_paper_id: parsed.medium_paper_id,
          outer_paper_id: parsed.outer_paper_id
        };
      }
      
      return {
        ...layer,
        [field === 'flute_id' ? 'flutes_id' : field]: value
      };
    }));
  };

  const addPad = () => {
    setPads(prev => [...prev, { 
      ukuran: '', 
      qty: '', 
      flutes_id: '', 
      paper_combination: ''
    }]);
  };

  const removePad = (index) => {
    setPads(prev => prev.filter((_, i) => i !== index));
  };

  const updatePad = (index, field, value) => {
    setPads(prev => prev.map((pad, i) => {
      if (i !== index) return pad;
      
      if (field === 'paper_combination') {
        const parsed = parsePaperCombinationValue(value);
        return {
          ...pad,
          paper_combination: value,
          inner_paper_id: parsed.inner_paper_id,
          medium_paper_id: parsed.medium_paper_id,
          outer_paper_id: parsed.outer_paper_id
        };
      }
      
      return {
        ...pad,
        [field === 'flute_id' ? 'flutes_id' : field]: value
      };
    }));
  };

  const addPartisiPanjang = () => {
    setPartisiPanjang(prev => [...prev, { 
      ukuran: '', 
      qty: '', 
      flutes_id: '', 
      paper_combination: '',
      jumlah_lubang: ''
    }]);
  };

  const removePartisiPanjang = (index) => {
    setPartisiPanjang(prev => prev.filter((_, i) => i !== index));
  };

  const updatePartisiPanjang = (index, field, value) => {
    setPartisiPanjang(prev => prev.map((partisi, i) => {
      if (i !== index) return partisi;
      
      if (field === 'paper_combination') {
        const parsed = parsePaperCombinationValue(value);
        return {
          ...partisi,
          paper_combination: value,
          inner_paper_id: parsed.inner_paper_id,
          medium_paper_id: parsed.medium_paper_id,
          outer_paper_id: parsed.outer_paper_id
        };
      }
      
      return { ...partisi, [field]: value };
    }));
  };

  const addPartisiLebar = () => {
    setPartisiLebar(prev => [...prev, { 
      ukuran: '', 
      qty: '', 
      flutes_id: '', 
      paper_combination: '',
      jumlah_lubang: ''
    }]);
  };

  const removePartisiLebar = (index) => {
    setPartisiLebar(prev => prev.filter((_, i) => i !== index));
  };

  const updatePartisiLebar = (index, field, value) => {
    setPartisiLebar(prev => prev.map((partisi, i) => {
      if (i !== index) return partisi;
      
      if (field === 'paper_combination') {
        const parsed = parsePaperCombinationValue(value);
        return {
          ...partisi,
          paper_combination: value,
          inner_paper_id: parsed.inner_paper_id,
          medium_paper_id: parsed.medium_paper_id,
          outer_paper_id: parsed.outer_paper_id
        };
      }
      
      return { ...partisi, [field]: value };
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!form.customer_id || !form.nama_barang) {
        alert("Customer dan Nama Barang wajib diisi!");
        return;
      }

      // Parse paper_combination untuk main form
      const paperIds = parsePaperCombinationValue(form.paper_combination);

      // Siapkan array colors
      const colorsArray = [];
      if (form.warna_1) colorsArray.push(form.warna_1);
      if (form.warna_2) colorsArray.push(form.warna_2);
      if (form.warna_3) colorsArray.push(form.warna_3);
      if (form.warna_4) colorsArray.push(form.warna_4);

      // Struktur mastercard
      const mastercardData = {
        customer_id: parseInt(form.customer_id),
        nama_barang: form.nama_barang,
        type_box_id: form.type_box_id ? parseInt(form.type_box_id) : null,
        panjang: parseInt(form.panjang) || 0,
        lebar: parseInt(form.lebar) || 0,
        tinggi: parseInt(form.tinggi) || 0,
        flute_id: form.flute_id ? parseInt(form.flute_id) : null,
        inner_paper_id: paperIds.inner_paper_id,
        medium_paper_id: paperIds.medium_paper_id,
        outer_paper_id: paperIds.outer_paper_id,
        colors_count: parseInt(form.colors_count) || 0,
        colors: colorsArray.length > 0 ? colorsArray : null,
        joint_type: form.joint_type || null,
        pcs_per_ikat: parseInt(form.pcs_per_ikat) || 0,
        type_packing: form.type_packing || null,
        warna_1: form.warna_1 || null,
        warna_2: form.warna_2 || null,
        warna_3: form.warna_3 || null,
        warna_4: form.warna_4 || null
      };

      // Prepare optional data
      const prepareOptionalData = (items) => 
        items.filter(item => item.ukuran || item.qty).map(item => ({
          ukuran: parseInt(item.ukuran) || 0,
          qty: parseInt(item.qty) || 0,
          flutes_id: item.flutes_id ? parseInt(item.flutes_id) : null,
          inner_paper_id: item.inner_paper_id || null,
          medium_paper_id: item.medium_paper_id || null,
          outer_paper_id: item.outer_paper_id || null,
          jumlah_lubang: item.jumlah_lubang ? parseInt(item.jumlah_lubang) : 0
        }));

      const completeData = {
        mastercard: mastercardData,
        layers: prepareOptionalData(layers),
        pads: prepareOptionalData(pads),
        partisiPanjang: prepareOptionalData(partisiPanjang),
        partisiLebar: prepareOptionalData(partisiLebar)
      };

      console.log("=== DEBUG DATA YANG DIKIRIM ===");
      console.log("Mastercard:", mastercardData);
      console.log("Layers:", completeData.layers);
      console.log("Pads:", completeData.pads);
      console.log("Partisi Panjang:", completeData.partisiPanjang);
      console.log("Partisi Lebar:", completeData.partisiLebar);
      console.log("Complete Data:", JSON.stringify(completeData, null, 2));

      const result = await createMastercardComplete(token, completeData);
      setCreatedNoMC(result.data.nomc);
      setSuccessModalOpen(true);
    } catch (err) {
      console.error("Error:", err);
      alert(`Gagal: ${err.message}`);
    }
  };

  const closeSuccessModal = () => {
    setSuccessModalOpen(false);
    navigate("/mastercards");
  };

  const contentBlurStyle = {
    transition: "filter 200ms ease, opacity 200ms ease",
    filter: successModalOpen ? "blur(4px) brightness(0.85)" : "none",
    pointerEvents: successModalOpen ? "none" : "auto",
    userSelect: successModalOpen ? "none" : "auto",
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
    <div className="relative">
      <div style={contentBlurStyle}>
        <div className="p-6">
      <div className="bg-white p-6 rounded shadow">
        <h1 className="text-xl font-bold mb-4">Tambah Master Card</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* NoMC - INFO ONLY */}
          <div className="bg-blue-50 border border-blue-300 rounded p-4">
            <label className="block font-medium text-blue-800">
              NoMC (Auto-Generated)
            </label>
            <div className="text-gray-700 p-2 bg-white rounded border mt-1">
              Akan dibuat otomatis saat data disimpan (Format: PS-0001, PS-0002, ...)
            </div>
            <p className="text-sm text-blue-600 mt-1">
              Nomor akan di-generate oleh sistem saat Anda klik "Simpan Master Card"
            </p>
          </div>

          {/* CUSTOMER */}
          <div>
            <label className="block font-medium mb-1">
              Customer <span className="text-red-500">*</span>
            </label>
            <Select
              options={customerOptions}
              value={customerOptions.find(opt => opt.value === form.customer_id) || null}
              onChange={handleCustomerChange}
              placeholder="Ketik untuk mencari customer..."
              isClearable
              isSearchable
              styles={customSelectStyles}
              noOptionsMessage={() => "Tidak ada customer yang cocok"}
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              💡 Tip: Ketik nama customer untuk mencari dengan cepat
            </p>
          </div>

          {/* Nama Barang */}
          <div>
            <label className="block font-medium mb-1">Nama Barang <span className="text-red-500">*</span></label>
            <input
              type="text"
              name="nama_barang"
              value={form.nama_barang}
              onChange={handleChange}
              required
              className="border p-2 rounded w-full"
              placeholder="Masukkan nama barang"
            />
          </div>

          {/* Type Box */}
          <div>
            <label className="block font-medium mb-1">Type Box</label>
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
              <label className="block font-medium mb-1">Panjang (mm)</label>
              <input
                type="number"
                name="panjang"
                value={form.panjang}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="0"
                min="0"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Lebar (mm)</label>
              <input
                type="number"
                name="lebar"
                value={form.lebar}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="0"
                min="0"
              />
            </div>
            <div>
              <label className="block font-medium mb-1">Tinggi (mm)</label>
              <input
                type="number"
                name="tinggi"
                value={form.tinggi}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                placeholder="0"
                min="0"
              />
            </div>
          </div>

          {/* Flute */}
          <div>
            <label className="block font-medium mb-1">Flute</label>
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

          {/* Paper Combination */}
          <div>
            <label className="block font-medium mb-1">
              Paper Combination (Inner/Medium/Outer)
            </label>
            {!form.flute_id ? (
              <div className="border p-2 rounded w-full bg-gray-100 text-gray-500">
                ⚠️ Pilih Flute terlebih dahulu untuk melihat paper combinations
              </div>
            ) : filteredMainPaperCombos.length === 0 ? (
              <div className="border p-2 rounded w-full bg-yellow-50 text-yellow-700">
                ⚠️ Tidak ada paper combination untuk flute ini
              </div>
            ) : (
              <>
                <Select
                  options={filteredMainPaperCombos}
                  value={filteredMainPaperCombos.find(c => c.value === form.paper_combination) || null}
                  onChange={(selected) => setForm(prev => ({ 
                    ...prev, 
                    paper_combination: selected?.value || '' 
                  }))}
                  placeholder="Ketik atau pilih kombinasi paper..."
                  isClearable
                  isSearchable
                  styles={customSelectStyles}
                  noOptionsMessage={() => "Tidak ada kombinasi yang cocok"}
                />
                <p className="text-sm text-gray-500 mt-1">
                  💡 Tip: Ketik kode paper untuk mencari cepat (contoh: K125, K150, dll) | Total kombinasi: {filteredMainPaperCombos.length}
                </p>
              </>
            )}
          </div>

          {/* Colors Count */}
          <div>
            <label className="block font-medium mb-1">Jumlah Warna</label>
            <input
              type="number"
              name="colors_count"
              value={form.colors_count}
              onChange={handleChange}
              min="0"
              max="4"
              className="border p-2 rounded w-full"
            />
            <p className="text-sm text-gray-500 mt-1">Maksimal 4 warna</p>
          </div>

          {/* Warna 1-4 */}
          {parseInt(form.colors_count) >= 1 && (
            <div className="border-t pt-4">
              <h3 className="font-medium text-gray-700 mb-3">Detail Warna</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium mb-1">Warna 1</label>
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
                    <label className="block font-medium mb-1">Warna 2</label>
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
                    <label className="block font-medium mb-1">Warna 3</label>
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
                    <label className="block font-medium mb-1">Warna 4</label>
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
            <label className="block font-medium mb-1">Joint Type</label>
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
            <label className="block font-medium mb-1">Pcs per Ikat</label>
            <input
              type="number"
              name="pcs_per_ikat"
              value={form.pcs_per_ikat}
              onChange={handleChange}
              className="border p-2 rounded w-full"
              min="0"
              placeholder="0"
            />
          </div>

          {/* Type Packing */}
          <div>
            <label className="block font-medium mb-1">Type Packing</label>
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

          {/* Info tambahan */}
          <div className="bg-blue-50 p-4 rounded">
            <h3 className="font-medium text-blue-800 mb-2">Informasi:</h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• NoMC dibuat otomatis oleh sistem (Format: PS-0001, PS-0002, ...)</li>
              <li>• Data yang bertanda (*) merah wajib diisi</li>
              <li>• Customer: Ketik untuk mencari dengan cepat</li>
              <li>• Paper Combination dengan ID langsung dari database</li>
              <li>• Data tambahan di bawah bersifat opsional dan dapat diisi sesuai kebutuhan pemesanan</li>
            </ul>
          </div>

          <hr className="border-gray-300" />

          {/* SECTION DATA OPSIONAL */}
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">
              Data Opsional (Sesuai Kebutuhan Pemesanan)
            </h2>

            <OptionalItemForm
              items={layers}
              onAdd={addLayer}
              onRemove={removeLayer}
              onUpdate={updateLayer}
              title="Layer"
              flutes={flutes}
              paperCombinations={[]}
            />

            <OptionalItemForm
              items={pads}
              onAdd={addPad}
              onRemove={removePad}
              onUpdate={updatePad}
              title="Pad"
              flutes={flutes}
              paperCombinations={[]}
            />

            <OptionalItemForm
              items={partisiPanjang}
              onAdd={addPartisiPanjang}
              onRemove={removePartisiPanjang}
              onUpdate={updatePartisiPanjang}
              title="Partisi Panjang"
              flutes={flutes}
              paperCombinations={[]}
            />

            <OptionalItemForm
              items={partisiLebar}
              onAdd={addPartisiLebar}
              onRemove={removePartisiLebar}
              onUpdate={updatePartisiLebar}
              title="Partisi Lebar"
              flutes={flutes}
              paperCombinations={[]}
            />
          </div>

          {/* Submit */}
          <div className="flex gap-4 pt-4 border-t">
            <button
              type="submit"
              className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 font-medium"
            >
              Simpan Master Card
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
      </div>

      {/* MODAL SUKSES */}
      {successModalOpen && createdNoMC && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          aria-modal="true"
          role="dialog"
        >
          <div
            className="absolute inset-0 bg-black opacity-30"
            onClick={closeSuccessModal}
          />

          <div
            className="relative bg-white rounded-lg shadow-lg w-96 p-5 z-10"
            role="document"
            aria-labelledby="success-title"
            aria-describedby="success-desc"
          >
            <h3 id="success-title" className="text-lg font-semibold mb-2">
              Master Card Berhasil Ditambahkan!
            </h3>
            <p id="success-desc" className="text-sm text-gray-600 mb-4">
              Master Card dengan NoMC{" "}
              <span className="font-medium">"{createdNoMC}"</span> telah
              berhasil ditambahkan.
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={closeSuccessModal}
                className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}