import { Worker } from 'worker_threads';
import { scrapeTikTokShop } from '../services/tiktokScraper';
import { aggregateData } from '../services/aggregator';
import { saveToDatabase } from '../services/db';

const INTERVAL = 60000; // 1 minute

const collectorWorker = () => {
    const worker = new Worker(() => {
        setInterval(async () => {
            try {
                const scrapedData = await scrapeTikTokShop();
                const aggregatedData = aggregateData(scrapedData);
                await saveToDatabase(aggregatedData);
                console.log('Data collected and saved successfully.');
            } catch (error) {
                console.error('Error collecting data:', error);
            }
        }, INTERVAL);
    });

    worker.on('error', (error) => {
        console.error('Worker error:', error);
    });

    worker.on('exit', (code) => {
        if (code !== 0) {
            console.error(`Worker stopped with exit code ${code}`);
        }
    });
};

export default collectorWorker;