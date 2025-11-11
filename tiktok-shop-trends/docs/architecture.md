# Project Architecture Documentation

## Overview
The TikTok Shop Trends project is designed to aggregate trending information from TikTok Shop based on purchases and reviews. The application provides a real-time, visually comprehensible interface that updates dynamically, allowing users to explore trends and products effectively.

## Architecture Components

### 1. **Frontend**
- **Framework**: React
- **Styling**: CSS with a macOS-style layout
- **Key Components**:
  - `MacShell`: Mimics a macOS shell interface.
  - `TrendList`: Displays a list of current trends.
  - `ProductCard`: Shows detailed information about products.
  - `RealtimeChart`: Visualizes real-time data updates.
  - `Filters`: Allows users to filter trends and products based on various criteria.

### 2. **Backend**
- **Framework**: Node.js with Express
- **Key Services**:
  - **Scraping**: `tiktokScraper` collects data from TikTok Shop.
  - **Aggregation**: `aggregator` processes and formats the scraped data.
  - **Real-time Updates**: `realtime` manages live data updates.
  - **Database Interactions**: `db` handles saving and retrieving data.

### 3. **Integrations**
- **APIs**:
  - `tiktokApi`: Interacts with the TikTok API for data retrieval.
  - `shopApi`: Communicates with the Shop API for product information.

### 4. **Data Models**
- **Product**: Represents product data structure.
- **Trend**: Represents trend data structure.
- **Review**: Represents review data structure.

### 5. **Workers and Jobs**
- **Collector Worker**: `collectorWorker` runs at scheduled intervals to collect data.
- **Scheduler**: `scheduler` manages periodic tasks for data collection and updates.

### 6. **Testing**
- **Unit Tests**: Located in the `tests` directory for both frontend and backend components.
- **End-to-End Tests**: `realtime.spec.ts` tests the real-time functionality of the application.

## Real-Time Data Flow
1. The `collectorWorker` triggers data collection at defined intervals.
2. The `tiktokScraper` fetches data from TikTok Shop.
3. The `aggregator` processes the scraped data.
4. The processed data is stored in the database via the `db` service.
5. The `realtime` service pushes updates to the frontend, ensuring users see the latest trends and products.

## Conclusion
This architecture provides a robust framework for aggregating and displaying trending information from TikTok Shop, ensuring a seamless user experience with real-time updates and a clean, intuitive interface.