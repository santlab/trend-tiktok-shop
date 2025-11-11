import axios from 'axios';
import { JSDOM } from 'jsdom';

const TIKTOK_SHOP_URL = 'https://www.tiktok.com/shop';

export const scrapeTrendingProducts = async () => {
    try {
        const response = await axios.get(TIKTOK_SHOP_URL);
        const dom = new JSDOM(response.data);
        const document = dom.window.document;

        const products = Array.from(document.querySelectorAll('.product-card')).map(product => {
            const title = product.querySelector('.product-title')?.textContent || '';
            const price = product.querySelector('.product-price')?.textContent || '';
            const reviews = product.querySelector('.product-reviews')?.textContent || '';
            const imageUrl = product.querySelector('.product-image img')?.src || '';

            return {
                title,
                price,
                reviews,
                imageUrl
            };
        });

        return products;
    } catch (error) {
        console.error('Error scraping TikTok Shop:', error);
        throw new Error('Failed to scrape TikTok Shop data');
    }
};