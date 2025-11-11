import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'your_default_mongodb_uri';
const client = new MongoClient(uri);

async function connectDB() {
    try {
        await client.connect();
        console.log('Connected to the database');
    } catch (error) {
        console.error('Database connection error:', error);
    }
}

async function getTrendsCollection() {
    const database = client.db('tiktokShop');
    return database.collection('trends');
}

async function getProductsCollection() {
    const database = client.db('tiktokShop');
    return database.collection('products');
}

async function saveTrend(trend) {
    const collection = await getTrendsCollection();
    return collection.insertOne(trend);
}

async function saveProduct(product) {
    const collection = await getProductsCollection();
    return collection.insertOne(product);
}

async function getTrends() {
    const collection = await getTrendsCollection();
    return collection.find({}).toArray();
}

async function getProducts() {
    const collection = await getProductsCollection();
    return collection.find({}).toArray();
}

export {
    connectDB,
    saveTrend,
    saveProduct,
    getTrends,
    getProducts,
};