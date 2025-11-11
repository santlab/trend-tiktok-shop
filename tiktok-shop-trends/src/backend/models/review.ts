export interface Review {
    id: string;
    productId: string;
    userId: string;
    rating: number;
    comment: string;
    createdAt: Date;
    updatedAt: Date;
}

export class ReviewModel {
    constructor(public review: Review) {}

    static fromJson(json: any): ReviewModel {
        return new ReviewModel({
            id: json.id,
            productId: json.productId,
            userId: json.userId,
            rating: json.rating,
            comment: json.comment,
            createdAt: new Date(json.createdAt),
            updatedAt: new Date(json.updatedAt),
        });
    }

    toJson(): any {
        return {
            id: this.review.id,
            productId: this.review.productId,
            userId: this.review.userId,
            rating: this.review.rating,
            comment: this.review.comment,
            createdAt: this.review.createdAt.toISOString(),
            updatedAt: this.review.updatedAt.toISOString(),
        };
    }
}