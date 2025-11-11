import React from 'react';
import './ProductCard.css';

interface ProductCardProps {
    product: {
        id: string;
        name: string;
        price: number;
        imageUrl: string;
        reviews: number;
        rating: number;
    };
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    return (
        <div className="product-card">
            <img src={product.imageUrl} alt={product.name} className="product-image" />
            <h2 className="product-name">{product.name}</h2>
            <p className="product-price">${product.price.toFixed(2)}</p>
            <p className="product-reviews">{product.reviews} reviews</p>
            <p className="product-rating">Rating: {product.rating} ★</p>
        </div>
    );
};

export default ProductCard;