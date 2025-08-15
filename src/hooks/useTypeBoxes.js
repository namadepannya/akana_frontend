import { useState, useEffect } from "react";
import { getTypeBoxes } from "../services/typeBoxService";

export const useTypeBoxes = (navigate) => {
  const [typeBoxes, setTypeBoxes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    const fetchData = async () => {
      try {
        const boxes = await getTypeBoxes(token);
        setTypeBoxes(boxes);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  return { typeBoxes, loading };
};
