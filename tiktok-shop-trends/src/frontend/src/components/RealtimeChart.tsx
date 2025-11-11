import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import { fetchRealtimeData } from '../services/api';

const RealtimeChart = () => {
    const [data, setData] = useState({
        labels: [],
        datasets: [
            {
                label: 'Trending Products',
                data: [],
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                fill: true,
            },
        ],
    });

    useEffect(() => {
        const interval = setInterval(() => {
            fetchRealtimeData().then((newData) => {
                setData((prevData) => {
                    const updatedLabels = [...prevData.labels, newData.label];
                    const updatedData = [...prevData.datasets[0].data, newData.value];

                    return {
                        labels: updatedLabels,
                        datasets: [
                            {
                                ...prevData.datasets[0],
                                data: updatedData,
                            },
                        ],
                    };
                });
            });
        }, 5000); // Fetch new data every 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            <h2>Real-Time Trending Products</h2>
            <Line data={data} />
        </div>
    );
};

export default RealtimeChart;