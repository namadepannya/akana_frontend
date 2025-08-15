export const getTypeBoxes = async (token) => {
  try {
    const response = await fetch("http://localhost:3001/typebox", {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error("Gagal mengambil data");

    const data = await response.json();
    return data.data; // sesuaikan dengan struktur response backend
  } catch (error) {
    throw error;
  }
};
