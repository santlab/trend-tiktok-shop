import { Trend } from '../../models/trend';
import { Product } from '../../models/product';
import { Review } from '../../models/review';
import { scrapeTikTokData } from '../tiktokScraper';

export const aggregateTrends = async () => {
    const scrapedData = await scrapeTikTokData();
    const trends: Trend[] = [];
    
    scrapedData.forEach(data => {
        const trend: Trend = {
            id: data.id,
            title: data.title,
            products: data.products.map((productData): Product => ({
                id: productData.id,
                name: productData.name,
                price: productData.price,
                reviews: productData.reviews.map((reviewData): Review => ({
                    id: reviewData.id,
                    content: reviewData.content,
                    rating: reviewData.rating,
                })),
            })),
        };
        trends.push(trend);
    });

    return trends;
};