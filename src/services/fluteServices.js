// src/services/fluteServices.js
const BASE = "http://localhost:3001";

// helper untuk baca pesan error dari response body
async function parseError(res) {
  try {
    const body = await res.json();
    return body.message || body.error || JSON.stringify(body);
  } catch {
    return res.statusText || "Request failed";
  }
}

// normalisasi payload sebelum dikirim (konversi number strings ke number atau null)
function normalizeFlutePayload(payload) {
  const toInt = (v) => {
    if (v === null || v === undefined || v === "") return null;
    const n = parseInt(v, 10);
    return Number.isNaN(n) ? null : n;
  };

  return {
    type_box_id: payload.type_box_id ? Number(payload.type_box_id) : null,
    kode_flute: payload.kode_flute ?? null,
    joint: payload.joint ?? null,
    plap: payload.plap ?? null,
    p1: toInt(payload.p1),
    l1: toInt(payload.l1),
    p2: toInt(payload.p2),
    l2: toInt(payload.l2),
    tinggi: toInt(payload.tinggi),
    created_by: payload.created_by ?? undefined,
    updated_by: payload.updated_by ?? undefined,
  };
}

export const getFlutes = async (token, page = 1, limit = 10, search = "") => {
  const q = new URLSearchParams();
  q.set("page", page);
  q.set("limit", limit);
  if (search) q.set("search", search);

  const res = await fetch(`${BASE}/flutes?${q.toString()}`, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error(await parseError(res));
  }

  const body = await res.json();
  // backend mengembalikan { success, message, items, currentPage, totalPages, totalItems }
  return {
    items: body.items || body.data || [],
    currentPage: body.currentPage || 1,
    totalPages: body.totalPages || 1,
    totalItems: body.totalItems || (body.items ? body.items.length : 0),
  };
};

export const getFluteById = async (token, id) => {
  const res = await fetch(`${BASE}/flutes/${id}`, {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error(await parseError(res));
  }

  const body = await res.json();
  // backend: { success, message, data }
  return body.data || body;
};

export const createFlute = async (token, newFlute) => {
  const payload = normalizeFlutePayload(newFlute);
  const res = await fetch(`${BASE}/flutes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(await parseError(res));
  }
  const body = await res.json();
  return body.data || body;
};

export const updateFlute = async (token, id, updatedFlute) => {
  const payload = normalizeFlutePayload(updatedFlute);
  const res = await fetch(`${BASE}/flutes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(await parseError(res));
  }
  const body = await res.json();
  return body.data || body;
};

export const deleteFlute = async (token, id) => {
  const res = await fetch(`${BASE}/flutes/${id}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error(await parseError(res));
  }
  const body = await res.json();
  return body;
};
