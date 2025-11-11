import React, { useEffect, useState } from 'react';
import { fetchTrends } from '../services/api';
import TrendCard from './TrendCard';
import './TrendList.css';

const TrendList: React.FC = () => {
    const [trends, setTrends] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadTrends = async () => {
            try {
                const data = await fetchTrends();
                setTrends(data);
            } catch (err) {
                setError('Failed to load trends');
            } finally {
                setLoading(false);
            }
        };

        loadTrends();
    }, []);

    if (loading) {
        return <div className="loading">Loading trends...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <div className="trend-list">
            {trends.map((trend) => (
                <TrendCard key={trend.id} trend={trend} />
            ))}
        </div>
    );
};

export default TrendList;