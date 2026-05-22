import { useState, useEffect, useCallback } from "react";
import { reviewAPI } from "../api";

export const useReviews = (companyId, initialParams = {}) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [params, setParams] = useState(initialParams);
  const [averageRating, setAverageRating] = useState(0);

  const fetchReviews = useCallback(async () => {
    if (!companyId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await reviewAPI.getReviewsByCompany(companyId, params);
      const data = res.data?.response?.data || res.data || [];
      setReviews(data);
      if (data.length > 0) {
        const avg =
          data.reduce((sum, r) => sum + (r.rating || 0), 0) / data.length;
        setAverageRating(parseFloat(avg.toFixed(1)));
      } else {
        setAverageRating(0);
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to fetch reviews");
    } finally {
      setLoading(false);
    }
  }, [companyId, params]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleLike = async (reviewId) => {
    try {
      await reviewAPI.likeReview(companyId, reviewId);
      setReviews((prev) =>
        prev.map((r) =>
          r._id === reviewId ? { ...r, likes: (r.likes || 0) + 1 } : r
        )
      );
    } catch (err) {
      console.error("Like failed", err);
    }
  };

  return {
    reviews,
    loading,
    error,
    averageRating,
    refetch: fetchReviews,
    setParams,
    handleLike,
  };
};
