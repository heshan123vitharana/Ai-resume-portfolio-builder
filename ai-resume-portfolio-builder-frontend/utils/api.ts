import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';

export const login = async (credentials) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const register = async (userData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/auth/register`, userData);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const fetchResume = async (userId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/resumes/${userId}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const saveResume = async (userId, resumeData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/resumes/${userId}`, resumeData);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const fetchPortfolio = async (userId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/portfolios/${userId}`);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const savePortfolio = async (userId, portfolioData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/portfolios/${userId}`, portfolioData);
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};