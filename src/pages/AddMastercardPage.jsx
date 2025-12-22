// src/pages/AddMastercardPage.jsx - MINIMALIST WITH DARK MODE
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import {
  getCustomers,
  getTypeBoxes,
  getFlutes,
  createMastercardComplete,
  JOINT_TYPE_OPTIONS, 
  TYPE_PACKING_OPTIONS, 
  WARNA_OPTIONS 
} from "../services/mastercardServices";

// PAPER COMBINATIONS DENGAN IDs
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

// Custom styles untuk react-select dengan dark mode
const getSelectStyles = (isDark) => ({
  control: (base, state) => ({
    ...base,
    minHeight: '44px',
    borderColor: state.isFocused 
      ? (isDark ? '#3b82f6' : '#3b82f6')
      : (isDark ? '#374151' : '#d1d5db'),
    backgroundColor: isDark ? '#1f2937' : '#ffffff',
    boxShadow: state.isFocused ? '0 0 0 1px #3b82f6' : 'none',
    fontSize: '16px',
    '&:hover': {
      borderColor: isDark ? '#4b5563' : '#9ca3af'
    }
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: isDark ? '#1f2937' : '#ffffff',
    border: isDark ? '1px solid #374151' : '1px solid #d1d5db',
    zIndex: 9999,
    fontSize: '16px'
  }),
  option: (base, state) => ({
    ...base,
    padding: '12px 14px',
    backgroundColor: state.isSelected 
      ? '#3b82f6'
      : state.isFocused 
        ? (isDark ? '#374151' : '#f3f4f6')
        : (isDark ? '#1f2937' : '#ffffff'),
    color: state.isSelected ? '#ffffff' : (isDark ? '#f3f4f6' : '#111827'),
    cursor: 'pointer',
    '&:active': {
      backgroundColor: '#3b82f6'
    }
  }),
  singleValue: (base) => ({
    ...base,
    color: isDark ? '#f3f4f6' : '#111827'
  }),
  placeholder: (base) => ({
    ...base,
    color: isDark ? '#9ca3af' : '#6b7280'
  }),
  input: (base) => ({
    ...base,
    color: isDark ? '#f3f4f6' : '#111827'
  })
});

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

const parsePaperCombinationValue = (value) => {
  if (!value) return { inner_paper_id: null, medium_paper_id: null, outer_paper_id: null };
  
  try {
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

// Component untuk form item opsional - MINIMALIST DARK MODE
const OptionalItemForm = ({ 
  items, 
  onAdd, 
  onRemove, 
  onUpdate,
  title,
  flutes,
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
          {items.map((item, index) => {
            const selectedFlute = flutes.find(f => f.id === parseInt(item.flutes_id));
            const filteredPaperCombos = selectedFlute 
              ? getPaperCombinationsByFlute(selectedFlute.kode_flute)
              : [];
            
            return (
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
                      Flute <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={item.flutes_id || ''}
                      onChange={(e) => {
                        onUpdate(index, 'flutes_id', e.target.value);
                        onUpdate(index, 'paper_combination', '');
                      }}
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

                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-xs sm:text-sm font-medium mb-1.5 text-gray-700 dark:text-gray-300">
                      Paper Combination
                    </label>
                    {!item.flutes_id ? (
                      <div className="px-3 py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
                        ⚠️ Pilih Flute terlebih dahulu
                      </div>
                    ) : filteredPaperCombos.length === 0 ? (
                      <div className="px-3 py-2 text-xs sm:text-sm border border-yellow-300 dark:border-yellow-700 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400">
                        ⚠️ Tidak ada paper combination
                      </div>
                    ) : (
                      <Select
                        options={filteredPaperCombos}
                        value={filteredPaperCombos.find(c => c.value === item.paper_combination) || null}
                        onChange={(selected) => onUpdate(index, 'paper_combination', selected?.value || '')}
                        placeholder="Pilih kombinasi paper..."
                        isClearable
                        isSearchable
                        styles={getSelectStyles(isDark)}
                        noOptionsMessage={() => "Tidak ada kombinasi"}
                      />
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

  // Detect dark mode
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check if dark mode is enabled
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    
    checkDarkMode();
    
    // Observer untuk perubahan dark mode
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

      const paperIds = parsePaperCombinationValue(form.paper_combination);

      const colorsArray = [];
      if (form.warna_1) colorsArray.push(form.warna_1);
      if (form.warna_2) colorsArray.push(form.warna_2);
      if (form.warna_3) colorsArray.push(form.warna_3);
      if (form.warna_4) colorsArray.push(form.warna_4);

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

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center transition-colors">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading data...</p>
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
              Tambah Master Card Baru
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 sm:mt-2 text-xs sm:text-sm md:text-base">
              Isi data Master Card dengan lengkap
            </p>
          </div>

          {/* Form */}
          <div className="p-4 sm:p-5 md:p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              {/* NoMC Info */}
              <div className="border border-blue-200 dark:border-blue-900 rounded-lg p-3 sm:p-4 bg-blue-50 dark:bg-blue-900/20 transition-colors">
                <label className="block text-sm sm:text-base font-medium text-blue-800 dark:text-blue-400">
                  NoMC (Auto-Generated)
                </label>
                <div className="text-xs sm:text-sm text-blue-700 dark:text-blue-300 mt-2">
                  Akan dibuat otomatis saat data disimpan (Format: PS-0001, PS-0002, ...)
                </div>
              </div>

              {/* Customer */}
              <div>
                <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                  Customer <span className="text-red-500">*</span>
                </label>
                <Select
                  options={customerOptions}
                  value={customerOptions.find(opt => opt.value === form.customer_id) || null}
                  onChange={handleCustomerChange}
                  placeholder="Ketik untuk mencari customer..."
                  isClearable
                  isSearchable
                  styles={getSelectStyles(isDark)}
                  noOptionsMessage={() => "Tidak ada customer"}
                  required
                />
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
                    <option key={tb.id} value={tb.id}>
                      {tb.code}
                    </option>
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

              {/* Flute & Paper Combination */}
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
                      <option key={f.id} value={f.id}>
                        {f.kode_flute}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm sm:text-base font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Paper Combination
                  </label>
                  {!form.flute_id ? (
                    <div className="px-3 py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
                      ⚠️ Pilih Flute terlebih dahulu
                    </div>
                  ) : filteredMainPaperCombos.length === 0 ? (
                    <div className="px-3 py-2 text-xs sm:text-sm border border-yellow-300 dark:border-yellow-700 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400">
                      ⚠️ Tidak ada paper combination
                    </div>
                  ) : (
                    <Select
                      options={filteredMainPaperCombos}
                      value={filteredMainPaperCombos.find(c => c.value === form.paper_combination) || null}
                      onChange={(selected) => setForm(prev => ({ 
                        ...prev, 
                        paper_combination: selected?.value || '' 
                      }))}
                      placeholder="Pilih kombinasi paper..."
                      isClearable
                      isSearchable
                      styles={getSelectStyles(isDark)}
                      noOptionsMessage={() => "Tidak ada kombinasi"}
                    />
                  )}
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
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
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
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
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
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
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
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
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
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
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
                    isDark={isDark}
                  />

                  <OptionalItemForm
                    items={pads}
                    onAdd={addPad}
                    onRemove={removePad}
                    onUpdate={updatePad}
                    title="Pad"
                    flutes={flutes}
                    isDark={isDark}
                  />

                  <OptionalItemForm
                    items={partisiPanjang}
                    onAdd={addPartisiPanjang}
                    onRemove={removePartisiPanjang}
                    onUpdate={updatePartisiPanjang}
                    title="Partisi Panjang"
                    flutes={flutes}
                    isDark={isDark}
                  />

                  <OptionalItemForm
                    items={partisiLebar}
                    onAdd={addPartisiLebar}
                    onRemove={removePartisiLebar}
                    onUpdate={updatePartisiLebar}
                    title="Partisi Lebar"
                    flutes={flutes}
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
                  Simpan Master Card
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

      {/* SUCCESS MODAL */}
      {successModalOpen && createdNoMC && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
          aria-modal="true"
          role="dialog"
        >
          <div 
            className="absolute inset-0 bg-black opacity-50" 
            onClick={closeSuccessModal} 
          />
          
          <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-2xl w-full max-w-md p-4 sm:p-6 z-10 transition-colors">
            <div className="text-center mb-4">
              <div className="mx-auto flex items-center justify-center h-14 w-14 rounded-full bg-green-100 dark:bg-green-900/30 mb-3">
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Master Card Berhasil Ditambahkan!
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Master Card dengan NoMC <span className="font-bold text-blue-600 dark:text-blue-400">"{createdNoMC}"</span> telah berhasil ditambahkan.
              </p>
            </div>

            <div className="flex justify-center">
              <button
                onClick={closeSuccessModal}
                className="px-6 py-2.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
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