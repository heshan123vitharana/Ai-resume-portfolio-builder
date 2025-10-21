import React from 'react';
import ResumeBuilder from '../components/ResumeBuilder';

const Resume = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Resume Builder</h1>
            <ResumeBuilder />
        </div>
    );
};

export default Resume;