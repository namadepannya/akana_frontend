// src/hooks/useLayer.js
import { useState, useCallback } from "react";
import {
  getLayersByNomc,
  createLayer,
  updateLayer,
  deleteLayer,
} from "../services/layerServices";

export const useLayer = (token) => {
  const [layers, setLayers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchLayers = useCallback(async (nomc) => {
    if (!token || !nomc) return;
    try {
      setLoading(true);
      setError(null);
      const response = await getLayersByNomc(token, nomc);
      setLayers(response.data || []);
    } catch (error) {
      setError(error.message);
      console.error("Error fetching layers:", error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  const addLayer = useCallback(async (nomc, layerData, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await createLayer(token, nomc, layerData);
      // Refresh data
      await fetchLayers(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error adding layer:", error);
      throw error;
    }
  }, [token, fetchLayers]);

  const editLayer = useCallback(async (idLayer, layerData, nomc, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await updateLayer(token, idLayer, layerData);
      // Refresh data
      await fetchLayers(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error updating layer:", error);
      throw error;
    }
  }, [token, fetchLayers]);

  const removeLayer = useCallback(async (idLayer, nomc, onSuccess) => {
    if (!token) return;
    try {
      setError(null);
      const response = await deleteLayer(token, idLayer);
      // Refresh data
      await fetchLayers(nomc);
      if (onSuccess) onSuccess(response);
      return response;
    } catch (error) {
      setError(error.message);
      console.error("Error deleting layer:", error);
      throw error;
    }
  }, [token, fetchLayers]);

  const clearLayers = useCallback(() => {
    setLayers([]);
    setError(null);
  }, []);

  return {
    layers,
    loading,
    error,
    fetchLayers,
    addLayer,
    editLayer,
    removeLayer,
    clearLayers,
  };
};