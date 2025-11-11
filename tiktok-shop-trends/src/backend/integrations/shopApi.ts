import axios from 'axios';

const SHOP_API_BASE_URL = 'https://api.shop.com/v1'; // Replace with the actual Shop API base URL

export const fetchTrendingProducts = async () => {
    try {
        const response = await axios.get(`${SHOP_API_BASE_URL}/trending-products`);
        return response.data;
    } catch (error) {
        console.error('Error fetching trending products:', error);
        throw error;
    }
};

export const fetchProductReviews = async (productId) => {
    try {
        const response = await axios.get(`${SHOP_API_BASE_URL}/products/${productId}/reviews`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching reviews for product ${productId}:`, error);
        throw error;
    }
};

export const fetchProductDetails = async (productId) => {
    try {
        const response = await axios.get(`${SHOP_API_BASE_URL}/products/${productId}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching details for product ${productId}:`, error);
        throw error;
    }
};