import { useState, useEffect, useCallback } from "react";
import { companyAPI } from "../api";

export const useCompanies = (initialParams = {}) => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(initialParams);

  const fetchCompanies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await companyAPI.getAllCompanies(params);
      
      setCompanies(res.data?.response.data || res.data?.response.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to fetch companies");
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  return { companies, loading, error, refetch: fetchCompanies, setParams };
};

export const useCompany = (id) => {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCompany = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const res = await companyAPI.getCompanyById(id);
      setCompany(res.data?.response?.data || res.data);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to fetch company");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchCompany();
  }, [fetchCompany]);

  return { company, loading, error, refetch: fetchCompany };
};
