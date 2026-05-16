import axios from "axios";

const API = "http://localhost:5000/api/auth";

const register = async (data) => {
  return axios.post(`${API}/register`, data);
};

const login = async (data) => {
  return axios.post(`${API}/login`, data);
};

const getProfile = async (token) => {
  return axios.get(`${API}/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export { register, login, getProfile };