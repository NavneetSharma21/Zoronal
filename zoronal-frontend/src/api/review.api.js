import API from "./axios";

export const reviewAPI = {
  // GET all reviews for a company
  getReviewsByCompany: (companyId, params = {}) =>
    API.get(`/rating/getRatings/${companyId}`, { params }),

  // POST create a new review for a company
  createReview: (companyId, data) =>
    API.post(`/rating/addRating/${companyId}`, data),

};
