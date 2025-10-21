import React from 'react';
import PortfolioCreator from '../components/PortfolioCreator';

const Portfolio = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">My Portfolio</h1>
            <PortfolioCreator />
        </div>
    );
};

export default Portfolio;