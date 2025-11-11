import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // Adjust the base URL as needed

export const fetchTrends = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/trends`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching trends: ' + error.message);
    }
};

export const fetchTrendById = async (id) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/trends/${id}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching trend by ID: ' + error.message);
    }
};

export const fetchProducts = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/products`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching products: ' + error.message);
    }
};

export const fetchProductById = async (id) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/products/${id}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching product by ID: ' + error.message);
    }
};