import React, { useState } from 'react';

const Filters = ({ onFilterChange }) => {
    const [selectedCategory, setSelectedCategory] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const handleCategoryChange = (event) => {
        const category = event.target.value;
        setSelectedCategory(category);
        onFilterChange(category, searchTerm);
    };

    const handleSearchChange = (event) => {
        const term = event.target.value;
        setSearchTerm(term);
        onFilterChange(selectedCategory, term);
    };

    return (
        <div className="filters">
            <select value={selectedCategory} onChange={handleCategoryChange}>
                <option value="">All Categories</option>
                <option value="trending">Trending</option>
                <option value="popular">Popular</option>
                <option value="new">New Arrivals</option>
            </select>
            <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={handleSearchChange}
            />
        </div>
    );
};

export default Filters;