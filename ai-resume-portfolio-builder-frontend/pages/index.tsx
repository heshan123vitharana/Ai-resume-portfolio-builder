import React from 'react';
import Link from 'next/link';

const Home: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-4xl font-bold mb-4">AI-Powered Resume and Portfolio Builder</h1>
            <p className="text-lg mb-8">
                Create professional resumes and stunning portfolios effortlessly with our AI-driven platform.
            </p>
            <div className="flex space-x-4">
                <Link href="/resume">
                    <a className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Get Started with Resume</a>
                </Link>
                <Link href="/portfolio">
                    <a className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Create Portfolio</a>
                </Link>
                <Link href="/dashboard">
                    <a className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600">Dashboard</a>
                </Link>
            </div>
        </div>
    );
};

export default Home;