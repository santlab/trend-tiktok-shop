export type Product = {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    description: string;
    reviews: Review[];
};

export type Trend = {
    id: string;
    title: string;
    products: Product[];
    createdAt: Date;
};

export type Review = {
    id: string;
    productId: string;
    rating: number;
    comment: string;
    createdAt: Date;
};

export type ApiResponse<T> = {
    success: boolean;
    data: T;
    message?: string;
};