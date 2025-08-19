import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";
import Lottie from "lottie-react";
import deliveryAnimation from "../assets/delivery-service.json";
import { login } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  // Cek token saat komponen pertama kali load
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);
      localStorage.setItem("token", res.data.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login gagal");
    }
  };

  return (
    <div
      className="flex items-center justify-center h-screen bg-cover bg-center"
      style={{ backgroundImage: 'url("/assets/kardus.jpg")' }} // taruh gambar background 3D kamu di public/
    >
      <form
        onSubmit={handleSubmit}
        className="bg-[#F5E9DD] p-8 rounded-2xl shadow-lg w-96 text-center"
      >
        <h2 className="text-lg font-semibold mb-4 tracking-wide">
          PT. AKANA MAKMUR SENTOSA
        </h2>

         <div className="flex justify-center items-center mb-4">
          <Lottie animationData={deliveryAnimation} loop={true} className="w-64 h-64" />
        </div>

        {error && <p className="text-red-500 mb-3">{error}</p>}

        <input
          type="text"
          name="email"
          placeholder="Username"
          className="w-full px-3 py-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-[#A68A64]"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full px-3 py-2 border rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-[#A68A64]"
          value={form.password}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full bg-[#A68A64] text-white py-2 rounded-lg font-medium hover:bg-[#8B7355] transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
