// src/api/notificationsApi.js
import axios from 'axios';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const listNotifications = (token) =>
  axios.get(`${API}/notifications`, { headers: { Authorization: `Bearer ${token}` } });

export const createNotification = (token, payload) =>
  axios.post(`${API}/notifications`, payload, { headers: { Authorization: `Bearer ${token}` } });

export const markRead = (token, id) =>
  axios.post(`${API}/notifications/${id}/read`, {}, { headers: { Authorization: `Bearer ${token}` } });
