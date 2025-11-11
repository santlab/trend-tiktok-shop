# API Documentation

## Overview

This document provides an overview of the API endpoints available in the TikTok Shop Trends application. The API allows users to access trending products and trends based on data aggregated from TikTok Shop.

## Base URL

The base URL for all API endpoints is:

```
http://localhost:3000/api
```

## Endpoints

### Get Trends

- **Endpoint:** `/trends`
- **Method:** GET
- **Description:** Retrieves a list of trending products.
- **Response:**
  - **200 OK:** Returns an array of trend objects.
  - **Example Response:**
    ```json
    [
      {
        "id": "trend1",
        "name": "Trending Product 1",
        "description": "Description of trending product 1",
        "image": "url_to_image",
        "purchaseCount": 150
      },
      {
        "id": "trend2",
        "name": "Trending Product 2",
        "description": "Description of trending product 2",
        "image": "url_to_image",
        "purchaseCount": 200
      }
    ]
    ```

### Get Trend by ID

- **Endpoint:** `/trends/:id`
- **Method:** GET
- **Description:** Retrieves detailed information about a specific trend.
- **Parameters:**
  - `id` (string): The ID of the trend to retrieve.
- **Response:**
  - **200 OK:** Returns a trend object.
  - **404 Not Found:** If the trend with the specified ID does not exist.
  - **Example Response:**
    ```json
    {
      "id": "trend1",
      "name": "Trending Product 1",
      "description": "Description of trending product 1",
      "image": "url_to_image",
      "purchaseCount": 150,
      "reviews": [
        {
          "user": "User1",
          "comment": "Great product!",
          "rating": 5
        }
      ]
    }
    ```

### Get Products

- **Endpoint:** `/products`
- **Method:** GET
- **Description:** Retrieves a list of products available in the TikTok Shop.
- **Response:**
  - **200 OK:** Returns an array of product objects.
  - **Example Response:**
    ```json
    [
      {
        "id": "product1",
        "name": "Product 1",
        "price": 29.99,
        "image": "url_to_image",
        "trendId": "trend1"
      },
      {
        "id": "product2",
        "name": "Product 2",
        "price": 49.99,
        "image": "url_to_image",
        "trendId": "trend2"
      }
    ]
    ```

### Get Product by ID

- **Endpoint:** `/products/:id`
- **Method:** GET
- **Description:** Retrieves detailed information about a specific product.
- **Parameters:**
  - `id` (string): The ID of the product to retrieve.
- **Response:**
  - **200 OK:** Returns a product object.
  - **404 Not Found:** If the product with the specified ID does not exist.
  - **Example Response:**
    ```json
    {
      "id": "product1",
      "name": "Product 1",
      "price": 29.99,
      "image": "url_to_image",
      "description": "Description of product 1",
      "reviews": [
        {
          "user": "User1",
          "comment": "Amazing quality!",
          "rating": 4
        }
      ]
    }
    ```

## Error Handling

All API responses will include an appropriate HTTP status code and a message in case of an error. 

- **400 Bad Request:** The request was invalid.
- **404 Not Found:** The requested resource was not found.
- **500 Internal Server Error:** An error occurred on the server.

## Conclusion

This API provides a structured way to access trending products and trends from TikTok Shop. For further information, please refer to the other documentation files in this project.