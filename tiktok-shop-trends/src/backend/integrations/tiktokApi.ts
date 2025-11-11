import axios from 'axios';

const TIKTOK_API_BASE_URL = 'https://api.tiktok.com'; // Replace with the actual TikTok API base URL
const API_KEY = process.env.TIKTOK_API_KEY; // Ensure to set your API key in the environment variables

export const getTrendingProducts = async () => {
    try {
        const response = await axios.get(`${TIKTOK_API_BASE_URL}/trending/products`, {
            headers: {
                'Authorization': `Bearer ${API_KEY}`
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching trending products:', error);
        throw error;
    }
};

export const getProductDetails = async (productId) => {
    try {
        const response = await axios.get(`${TIKTOK_API_BASE_URL}/products/${productId}`, {
            headers: {
                'Authorization': `Bearer ${API_KEY}`
            }
        });
        return response.data;
    } catch (error) {
        console.error(`Error fetching details for product ${productId}:`, error);
        throw error;
    }
};

export const searchProducts = async (query) => {
    try {
        const response = await axios.get(`${TIKTOK_API_BASE_URL}/search/products`, {
            params: { q: query },
            headers: {
                'Authorization': `Bearer ${API_KEY}`
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error searching for products:', error);
        throw error;
    }
};