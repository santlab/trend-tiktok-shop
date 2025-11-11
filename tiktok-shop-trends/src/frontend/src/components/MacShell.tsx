import React from 'react';
import './macos.css';

const MacShell: React.FC = () => {
    return (
        <div className="mac-shell">
            <header className="mac-header">
                <h1>TikTok Shop Trends</h1>
            </header>
            <main className="mac-content">
                <p>Welcome to the TikTok Shop Trends Dashboard!</p>
                <p>Here you can explore trending products and reviews.</p>
            </main>
            <footer className="mac-footer">
                <p>&copy; {new Date().getFullYear()} TikTok Shop Trends</p>
            </footer>
        </div>
    );
};

export default MacShell;