export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    reviews: Review[];
    trends: Trend[];
}

export interface Review {
    id: string;
    productId: string;
    rating: number;
    comment: string;
    createdAt: Date;
}

export interface Trend {
    id: string;
    name: string;
    popularity: number;
    createdAt: Date;
}