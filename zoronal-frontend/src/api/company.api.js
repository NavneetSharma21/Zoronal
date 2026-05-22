import API from "./axios";

export const companyAPI = {
  // GET all companies with optional search/filter query params
  getAllCompanies: (params = {}) => API.get("/company/getCompanies", { params }),

  // GET single company by ID
  getCompanyById: (id) => API.get(`/company/getCompany/${id}`),

  // POST create new company (FormData for file upload)
  createCompany: (formData) =>
    API.post("/company/addCompany", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};
