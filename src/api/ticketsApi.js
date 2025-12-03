// src/api/ticketsApi.js
import axios from 'axios';
const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const createTicket = (token, payload) =>
  axios.post(`${API}/tickets`, payload, { headers: { Authorization: `Bearer ${token}` } });

export const getMyTickets = (token) =>
  axios.get(`${API}/tickets/me`, { headers: { Authorization: `Bearer ${token}` } });

export const getAllTickets = (token) =>
  axios.get(`${API}/tickets`, { headers: { Authorization: `Bearer ${token}` } });

export const replyTicket = (token, id, payload) =>
  axios.post(`${API}/tickets/${id}/reply`, payload, { headers: { Authorization: `Bearer ${token}` } });
