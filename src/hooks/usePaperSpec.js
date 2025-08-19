import { useState, useEffect, useCallback } from "react";
import {
  getPaperSpecs,
  createPaperSpec,
  updatePaperSpec,
  deletePaperSpec,
} from "../services/paperSpecServices";

export const usePaperSpecs = (navigate) => {
  const [paperSpecs, setPaperSpecs] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const fetchData = useCallback(async () => {
    if (!token) {
      navigate("/");
      return;
    }
    setLoading(true);
    try {
      const specs = await getPaperSpecs(token);
      setPaperSpecs(specs);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [navigate, token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const addSpec = async (newSpec) => {
    await createPaperSpec(token, newSpec);
    fetchData();
  };

  const editSpec = async (id, updatedSpec) => {
    await updatePaperSpec(token, id, updatedSpec);
    fetchData();
  };

  const removeSpec = async (id) => {
    await deletePaperSpec(token, id);
    fetchData();
  };

  return { paperSpecs, loading, addSpec, editSpec, removeSpec };
};
