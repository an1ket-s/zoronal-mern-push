import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getCompanies = (params) => api.get('/companies', { params });
export const getCompany = (id) => api.get(`/companies/${id}`);
export const createCompany = (data) => api.post('/companies', data);

export const getReviews = (companyId, params) =>
  api.get(`/companies/${companyId}/reviews`, { params });
export const createReview = (companyId, data) =>
  api.post(`/companies/${companyId}/reviews`, data);
export const likeReview = (companyId, reviewId) =>
  api.patch(`/companies/${companyId}/reviews/${reviewId}/like`);
export const dislikeReview = (companyId, reviewId) =>
  api.patch(`/companies/${companyId}/reviews/${reviewId}/dislike`);
