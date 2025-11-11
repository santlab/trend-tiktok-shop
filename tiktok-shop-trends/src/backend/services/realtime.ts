import { Server } from 'socket.io';
import { getTrends } from '../services/aggregator';
import { Trend } from '../models/trend';

const realtimeService = (server) => {
    const io = new Server(server);

    io.on('connection', (socket) => {
        console.log('New client connected');

        // Emit initial trends data
        getTrends().then((trends) => {
            socket.emit('trends', trends);
        });

        // Set up interval to send updates
        const interval = setInterval(() => {
            getTrends().then((trends) => {
                socket.emit('trends', trends);
            });
        }, 5000); // Update every 5 seconds

        socket.on('disconnect', () => {
            console.log('Client disconnected');
            clearInterval(interval);
        });
    });

    return io;
};

export default realtimeService;