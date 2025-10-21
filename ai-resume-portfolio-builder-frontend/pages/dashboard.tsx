import React from 'react';
import Link from 'next/link';

const Dashboard: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
            <div className="space-y-4">
                <Link href="/resume">
                    <a className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Go to Resume Builder</a>
                </Link>
                <Link href="/portfolio">
                    <a className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Go to Portfolio Creator</a>
                </Link>
                <Link href="/cover-letter">
                    <a className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600">Go to Cover Letter Generator</a>
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;