// src/api/profileApi.js
import axios from 'axios';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const getProfile = (token) =>
  axios.get(`${API}/profile`, { headers: { Authorization: `Bearer ${token}` } });

export const updateProfile = (token, payload) =>
  axios.put(`${API}/profile`, payload, { headers: { Authorization: `Bearer ${token}` } });
