import { schedule } from 'node-cron';
import { collectData } from '../workers/collectorWorker';

const scheduler = {
    start: () => {
        // Schedule the data collection every hour
        schedule('0 * * * *', () => {
            console.log('Running scheduled data collection...');
            collectData();
        });
    }
};

export default scheduler;