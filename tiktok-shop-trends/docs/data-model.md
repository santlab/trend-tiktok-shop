# Data Model Documentation for TikTok Shop Trends

## Overview
This document outlines the data models used in the TikTok Shop Trends project. The models represent the core entities involved in aggregating and displaying trending information from TikTok Shop based on purchases and reviews.

## Data Models

### Product
- **Description**: Represents a product available on TikTok Shop.
- **Fields**:
  - `id`: Unique identifier for the product (string).
  - `name`: Name of the product (string).
  - `price`: Price of the product (number).
  - `imageUrl`: URL of the product image (string).
  - `description`: Description of the product (string).
  - `reviews`: Array of reviews associated with the product (array of Review).

### Trend
- **Description**: Represents a trending topic or item on TikTok Shop.
- **Fields**:
  - `id`: Unique identifier for the trend (string).
  - `title`: Title of the trend (string).
  - `products`: Array of products associated with the trend (array of Product).
  - `createdAt`: Timestamp of when the trend was created (Date).
  - `updatedAt`: Timestamp of the last update to the trend (Date).

### Review
- **Description**: Represents a review for a product.
- **Fields**:
  - `id`: Unique identifier for the review (string).
  - `productId`: Identifier of the product being reviewed (string).
  - `rating`: Rating given by the user (number).
  - `comment`: Review comment provided by the user (string).
  - `createdAt`: Timestamp of when the review was created (Date).

## Relationships
- A **Product** can have multiple **Reviews**.
- A **Trend** can include multiple **Products**.

## Conclusion
These data models form the backbone of the TikTok Shop Trends application, enabling the aggregation and visualization of trending products and their reviews in a user-friendly manner.