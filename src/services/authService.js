import axios from "axios";

const API_URL = "http://localhost:3001/auth"; // ganti kalau sudah deploy

export const login = async (form) => {
  return axios.post(`${API_URL}/login`, form);
};

export const register = async (form) => {
  return axios.post(`${API_URL}/register`, form);
};

export const logout = async () => {
  return axios.post(`${API_URL}/logout`);
};

