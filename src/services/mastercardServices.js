// src/services/mastercardServices.js
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3001";

// ✅ TAMBAHAN: Helper untuk generate kombinasi paper
export function generatePaperCombinations(papers) {
  const combinations = [];
  
  // Generate semua kombinasi Inner/Medium/Outer
  for (let inner of papers) {
    for (let medium of papers) {
      for (let outer of papers) {
        combinations.push({
          label: `${inner.code}/${medium.code}/${outer.code}`,
          value: `${inner.id}|${medium.id}|${outer.id}`, // Format: "1|2|3"
          inner_paper_id: inner.id,
          medium_paper_id: medium.id,
          outer_paper_id: outer.id
        });
      }
    }
  }
  
  return combinations;
}

// ✅ TAMBAHAN: Helper untuk parse kombinasi value
export function parsePaperCombination(combinationValue) {
  if (!combinationValue) return { inner: '', medium: '', outer: '' };
  
  const [inner, medium, outer] = combinationValue.split('|');
  return {
    inner_paper_id: inner,
    medium_paper_id: medium,
    outer_paper_id: outer
  };
}

// ✅ TAMBAHAN: Helper untuk create kombinasi value dari IDs
export function createPaperCombinationValue(inner_id, medium_id, outer_id) {
  if (!inner_id || !medium_id || !outer_id) return '';
  return `${inner_id}|${medium_id}|${outer_id}`;
}

// ✅ TAMBAHAN: Get next NoMC untuk auto-increment
export async function getNextNomc(token) {
  const res = await fetch(`${API_BASE}/mastercards/next-nomc`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal mendapatkan NoMC berikutnya");
  return res.json();
}

// Ambil daftar Mastercards
export async function getMastercards(token, { page = 1, limit = 10, search = "" }) {
  const res = await fetch(
    `${API_BASE}/mastercards?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("Gagal memuat mastercards");
  return res.json();
}

// ✅ TAMBAHAN: Get single mastercard by nomc
export async function getMastercardByNomc(token, nomc) {
  const res = await fetch(`${API_BASE}/mastercards/${nomc}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat mastercard");
  return res.json();
}

// Ambil daftar Customers
export async function getCustomers(token, { page = 1, limit = 10, search = "" } = {}) {
  const res = await fetch(
    `${API_BASE}/costumers?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("Gagal memuat customers");
  return res.json();
}

// Ambil single customer by ID
export async function getCustomerById(token, id) {
  const res = await fetch(`${API_BASE}/costumers/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat customer");
  return res.json();
}

// Tambah Customer
export async function createCustomer(token, payload) {
  const res = await fetch(`${API_BASE}/costumers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan customer");
  return res.json();
}

// Update Customer
export async function updateCustomer(token, id, payload) {
  const res = await fetch(`${API_BASE}/costumers/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui customer");
  return res.json();
}

// Hapus Customer
export async function deleteCustomer(token, id) {
  const res = await fetch(`${API_BASE}/costumers/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus customer");
  return res.json();
}

// Ambil daftar Flutes
export async function getFlutes(token, { page = 1, limit = 10, search = "" } = {}) {
  const res = await fetch(
    `${API_BASE}/flutes?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("Gagal memuat flutes");
  return res.json();
}

// Ambil single flute by ID
export async function getFluteById(token, id) {
  const res = await fetch(`${API_BASE}/flutes/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat flute");
  return res.json();
}

// Tambah Flute
export async function createFlute(token, payload) {
  const res = await fetch(`${API_BASE}/flutes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan flute");
  return res.json();
}

// Update Flute
export async function updateFlute(token, id, payload) {
  const res = await fetch(`${API_BASE}/flutes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui flute");
  return res.json();
}

// Hapus Flute
export async function deleteFlute(token, id) {
  const res = await fetch(`${API_BASE}/flutes/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus flute");
  return res.json();
}

// Ambil daftar Paper Specs
export async function getPaperSpecs(token) {
  const res = await fetch(`${API_BASE}/paperspec`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat paper specs");
  return res.json();
}

// Ambil single paper spec by ID
export async function getPaperSpecById(token, id) {
  const res = await fetch(`${API_BASE}/paperspec/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat paper spec");
  return res.json();
}

// Tambah Paper Spec
export async function createPaperSpec(token, payload) {
  const res = await fetch(`${API_BASE}/paperspec`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan paper spec");
  return res.json();
}

// Update Paper Spec
export async function updatePaperSpec(token, id, payload) {
  const res = await fetch(`${API_BASE}/paperspec/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui paper spec");
  return res.json();
}

// Hapus Paper Spec
export async function deletePaperSpec(token, id) {
  const res = await fetch(`${API_BASE}/paperspec/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus paper spec");
  return res.json();
}

// Ambil daftar Type Boxes
export async function getTypeBoxes(token, { page = 1, limit = 10, search = "" } = {}) {
  const res = await fetch(
    `${API_BASE}/typebox?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("Gagal memuat type boxes");
  return res.json();
}

// Ambil single type box by ID
export async function getTypeBoxById(token, id) {
  const res = await fetch(`${API_BASE}/typebox/${id}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat type box");
  return res.json();
}

// Tambah Type Box
export async function createTypeBox(token, payload) {
  const res = await fetch(`${API_BASE}/typebox`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan type box");
  return res.json();
}

// Update Type Box
export async function updateTypeBox(token, id, payload) {
  const res = await fetch(`${API_BASE}/typebox/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui type box");
  return res.json();
}

// Hapus Type Box
export async function deleteTypeBox(token, id) {
  const res = await fetch(`${API_BASE}/typebox/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus type box");
  return res.json();
}

// ========== MASTERCARD FUNCTIONS ==========

// Tambah Mastercard dengan fitur warna 1-4
export async function createMastercard(token, payload) {
  const res = await fetch(`${API_BASE}/mastercards`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal menambahkan mastercard");
  return res.json();
}

// Update Mastercard dengan fitur warna 1-4
export async function updateMastercard(token, id, payload) {
  const res = await fetch(`${API_BASE}/mastercards/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui mastercard");
  return res.json();
}

// Hapus Mastercard
export async function deleteMastercard(token, id) {
  const res = await fetch(`${API_BASE}/mastercards/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus mastercard");  
  return res.json();
}

// ✅ TAMBAHAN: Clone Mastercard
export async function cloneMastercard(token, originalNomc, payload) {
  const res = await fetch(`${API_BASE}/mastercards/${originalNomc}/clone`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Gagal clone mastercard");
  }
  return res.json();
}

// ========== LAYER FUNCTIONS ==========

// Ambil layers berdasarkan nomc
export async function getLayersByNomc(token, nomc) {
  const res = await fetch(`${API_BASE}/api/layers/mastercard/${nomc}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat layers");
  return res.json();
}

// Tambah layers untuk mastercard tertentu
export async function createLayers(token, nomc, layersData) {
  const payload = Array.isArray(layersData) ? layersData : [layersData];
  
  const res = await fetch(`${API_BASE}/api/layers/mastercard/${nomc}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    console.error("Layer creation error:", errorData);
    throw new Error(errorData.message || "Gagal menambahkan layers");
  }
  return res.json();
}

// Update layer by ID
export async function updateLayer(token, idLayer, payload) {
  const res = await fetch(`${API_BASE}/api/layers/${idLayer}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui layer");
  return res.json();
}

// Hapus layer by ID
export async function deleteLayer(token, idLayer) {
  const res = await fetch(`${API_BASE}/api/layers/${idLayer}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus layer");
  return res.json();
}

// ========== PAD FUNCTIONS ==========

// Ambil pads berdasarkan nomc
export async function getPadsByNomc(token, nomc) {
  const res = await fetch(`${API_BASE}/api/pads/mastercard/${nomc}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat pads");
  return res.json();
}

// Tambah pads untuk mastercard tertentu
export async function createPads(token, nomc, padsData) {
  const payload = Array.isArray(padsData) ? padsData : [padsData];

  const res = await fetch(`${API_BASE}/api/pads/mastercard/${nomc}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    console.error("Pad creation error:", errorData);
    throw new Error(errorData.message || "Gagal menambahkan pads");
  }
  return res.json();
}

// Update pad by ID
export async function updatePad(token, idPad, payload) {
  const res = await fetch(`${API_BASE}/api/pads/${idPad}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui pad");
  return res.json();
}

// Hapus pad by ID
export async function deletePad(token, idPad) {
  const res = await fetch(`${API_BASE}/api/pads/${idPad}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus pad");
  return res.json();
}

// ========== PARTISI PANJANG FUNCTIONS ==========

// Ambil partisi panjang berdasarkan nomc
export async function getPartisiPanjangByNomc(token, nomc) {
  const res = await fetch(`${API_BASE}/api/partisi_panjang/mastercard/${nomc}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat partisi panjang");
  return res.json();
}

// Tambah partisi panjang untuk mastercard tertentu
export async function createPartisiPanjang(token, nomc, partisiData) {
  const payload = Array.isArray(partisiData) ? partisiData : [partisiData];

  const res = await fetch(`${API_BASE}/api/partisi_panjang/mastercard/${nomc}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    console.error("Partisi Panjang creation error:", errorData);
    throw new Error(errorData.message || "Gagal menambahkan partisi panjang");
  }
  return res.json();
}

// Update partisi panjang by ID
export async function updatePartisiPanjang(token, idPartisiPanjang, payload) {
  const res = await fetch(`${API_BASE}/api/partisi_panjang/${idPartisiPanjang}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui partisi panjang");
  return res.json();
}

// Hapus partisi panjang by ID
export async function deletePartisiPanjang(token, idPartisiPanjang) {
  const res = await fetch(`${API_BASE}/api/partisi_panjang/${idPartisiPanjang}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus partisi panjang");
  return res.json();
}

// ========== PARTISI LEBAR FUNCTIONS ==========

// Ambil partisi lebar berdasarkan nomc
export async function getPartisiLebarByNomc(token, nomc) {
  const res = await fetch(`${API_BASE}/api/partisi_lebar/mastercard/${nomc}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal memuat partisi lebar");
  return res.json();
}

// Tambah partisi lebar untuk mastercard tertentu
export async function createPartisiLebar(token, nomc, partisiData) {
  const payload = Array.isArray(partisiData) ? partisiData : [partisiData];

  const res = await fetch(`${API_BASE}/api/partisi_lebar/mastercard/${nomc}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    console.error("Partisi Lebar creation error:", errorData);
    throw new Error(errorData.message || "Gagal menambahkan partisi lebar");
  }
  return res.json();
}

// Update partisi lebar by ID
export async function updatePartisiLebar(token, idPartisiLebar, payload) {
  const res = await fetch(`${API_BASE}/api/partisi_lebar/${idPartisiLebar}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Gagal memperbarui partisi lebar");
  return res.json();
}

// Hapus partisi lebar by ID
export async function deletePartisiLebar(token, idPartisiLebar) {
  const res = await fetch(`${API_BASE}/api/partisi_lebar/${idPartisiLebar}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal menghapus partisi lebar");
  return res.json();
}

// ========== MASTERCARD COMPLETE FUNCTION ==========

// Fungsi utama untuk create mastercard beserta data opsional
export async function createMastercardComplete(token, formData) {
  try {
    console.log("Sending to backend:", formData);

    // 1. Create mastercard dulu
    const mastercardResponse = await createMastercard(token, formData.mastercard);
    const nomc = mastercardResponse.data?.nomc || formData.mastercard.nomc;
    
    // 2. Create data opsional jika ada
    const promises = [];
    
    if (formData.layers && formData.layers.length > 0) {
      promises.push(createLayers(token, nomc, formData.layers));
    }
    
    if (formData.pads && formData.pads.length > 0) {
      promises.push(createPads(token, nomc, formData.pads));
    }
    
    if (formData.partisiPanjang && formData.partisiPanjang.length > 0) {
      promises.push(createPartisiPanjang(token, nomc, formData.partisiPanjang));
    }
    
    if (formData.partisiLebar && formData.partisiLebar.length > 0) {
      promises.push(createPartisiLebar(token, nomc, formData.partisiLebar));
    }
    
    // Tunggu semua data opsional selesai disimpan
    if (promises.length > 0) {
      await Promise.all(promises);
    }
    
    return mastercardResponse;
  } catch (error) {
    console.error("Error in createMastercardComplete:", error);
    throw new Error(`Gagal menyimpan mastercard: ${error.message}`);
  }
}

// Helper untuk mendapatkan options dropdown
export const JOINT_TYPE_OPTIONS = [
  { value: 'Glue', label: 'Glue' },
  { value: 'Stitch', label: 'Stitch' },
  { value: 'Lepas', label: 'Lepas' }
];

export const TYPE_PACKING_OPTIONS = [
  { value: 'Tali Rapia', label: 'Tali Rapia' },
  { value: 'Straping Band', label: 'Straping Band' },
  { value: 'Lepas/Tir', label: 'Lepas/Tir' }
];

export const WARNA_OPTIONS = [
  { value: 'Merah', label: 'Merah' },
  { value: 'Biru', label: 'Biru' },
  { value: 'Hijau', label: 'Hijau' },
  { value: 'Kuning', label: 'Kuning' },
  { value: 'Hitam', label: 'Hitam' },
  { value: 'Putih', label: 'Putih' },
  { value: 'Orange', label: 'Orange' },
  { value: 'Ungu', label: 'Ungu' },
  { value: 'Coklat', label: 'Coklat' },
  { value: 'Pink', label: 'Pink' }
];

// Get total count mastercards (untuk dashboard)
export async function getMastercardsCount(token) {
  const res = await fetch(`${API_BASE}/mastercards/count`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) throw new Error("Gagal mendapatkan total mastercards");
  return res.json(); // Expected: { count: 456 }
}