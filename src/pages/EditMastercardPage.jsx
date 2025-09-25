import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useMastercards } from "../hooks/useMastercards";

const EditMastercardPage = () => {
  const { id } = useParams();
  const { editData, getById } = useMastercards();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nomc: "",
    customer_id: "",
    nama_barang: "",
    panjang: "",
    lebar: "",
    tinggi: "",
    flute_id: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const result = await getById(id);
      setForm(result);
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await editData(id, form);
    navigate("/mastercards");
  };

  return (
    <div>
      <h2>Edit Mastercard</h2>
      <form onSubmit={handleSubmit}>
        <input name="nomc" value={form.nomc} onChange={handleChange} />
        <input name="customer_id" value={form.customer_id} onChange={handleChange} />
        <input name="nama_barang" value={form.nama_barang} onChange={handleChange} />
        <input name="panjang" value={form.panjang} onChange={handleChange} />
        <input name="lebar" value={form.lebar} onChange={handleChange} />
        <input name="tinggi" value={form.tinggi} onChange={handleChange} />
        <input name="flute_id" value={form.flute_id} onChange={handleChange} />
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default EditMastercardPage;
