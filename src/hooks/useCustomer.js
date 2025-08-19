// src/hooks/useCustomers.js
import { useState, useEffect, useCallback } from "react";
import { getCustomers, createCustomer, updateCustomer, deleteCustomer } from "../services/customerServices";

export const useCustomers = (navigate) => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const fetchData = useCallback(async () => {
    if (!token) {
      navigate("/");
      return;
    }
    setLoading(true);
    try {
      const data = await getCustomers(token);
      setCustomers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [navigate, token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const addCustomer = async (newCustomer) => {
    await createCustomer(token, newCustomer);
    fetchData();
  };

  const editCustomer = async (id, updatedCustomer) => {
    await updateCustomer(token, id, updatedCustomer);
    fetchData();
  };

  const removeCustomer = async (id) => {
    await deleteCustomer(token, id);
    fetchData();
  };

  return { customers, loading, addCustomer, editCustomer, removeCustomer };
};
