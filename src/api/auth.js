import axios from "axios";

const API = "http://localhost:5001/api/auth";

// REGISTER
export const registerUser = async (data) => {
  const res = await axios.post(`${API}/register`, data);
  return res.data;
};

// VERIFY OTP
export const verifyOtp = async (email, otp) => {
  const res = await axios.post(`${API}/verify-otp`, { email, otp });
  return res.data; // will include token and user role now
};

// LOGIN
export const loginUser = async (email, password) => {
  const res = await axios.post(`${API}/login`, { email, password });
  return res.data; // includes token and user object
};
