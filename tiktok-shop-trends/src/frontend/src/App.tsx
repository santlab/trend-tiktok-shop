import React from 'react';
import './styles/macos.css';
import TrendList from './components/TrendList';
import ProductCard from './components/ProductCard';
import RealtimeChart from './components/RealtimeChart';
import Filters from './components/Filters';

const App: React.FC = () => {
    return (
        <div className="app-container">
            <header className="app-header">
                <h1>TikTok Shop Trends</h1>
            </header>
            <Filters />
            <main className="app-main">
                <TrendList />
                <ProductCard />
                <RealtimeChart />
            </main>
        </div>
    );
};

export default App;