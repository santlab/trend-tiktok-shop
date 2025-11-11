import { Schema, model } from 'mongoose';

const trendSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    purchaseCount: {
        type: Number,
        required: true,
    },
    reviewCount: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
});

const Trend = model('Trend', trendSchema);

export default Trend;