import { useState, useEffect, useCallback } from "react";
import { getTypeBoxes, createTypeBox, updateTypeBox, deleteTypeBox } from "../services/typeBoxService";

export const useTypeBoxes = (navigate) => {
  const [typeBoxes, setTypeBoxes] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const fetchData = useCallback(async () => {
    if (!token) {
      navigate("/");
      return;
    }
    setLoading(true);
    try {
      const boxes = await getTypeBoxes(token);
      setTypeBoxes(boxes);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [navigate, token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const addBox = async (newBox) => {
    await createTypeBox(token, newBox);
    fetchData();
  };

  const editBox = async (code, updatedBox) => {
    await updateTypeBox(token, code, updatedBox);
    fetchData();
  };

  const removeBox = async (code) => {
    await deleteTypeBox(token, code);
    fetchData();
  };

  return { typeBoxes, loading, addBox, editBox, removeBox };
};
