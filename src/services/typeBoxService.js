export const getTypeBoxes = async (token) => {
  const response = await fetch("http://localhost:3001/typebox", {
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("Gagal mengambil data");
  const data = await response.json();
  return data.data;
};

export const createTypeBox = async (token, newBox) => {
  const response = await fetch("http://localhost:3001/typebox", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(newBox),
  });

  if (!response.ok) throw new Error("Gagal menambah TypeBox");
  return await response.json();
};

export const updateTypeBox = async (token, code, updatedBox) => {
  const response = await fetch(`http://localhost:3001/typebox/${code}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(updatedBox),
  });

  if (!response.ok) throw new Error("Gagal update TypeBox");
  return await response.json();
};

export const deleteTypeBox = async (token, code) => {
  const response = await fetch(`http://localhost:3001/typebox/${code}`, {
    method: "DELETE",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("Gagal hapus TypeBox");
  return await response.json();
};
