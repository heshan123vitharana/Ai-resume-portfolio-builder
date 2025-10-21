import React, { useState } from 'react';
import Button from './ui/Button';
import Input from './ui/Input';

const CoverLetterGenerator = () => {
    const [jobDescription, setJobDescription] = useState('');
    const [resumeData, setResumeData] = useState('');
    const [coverLetter, setCoverLetter] = useState('');

    const handleGenerateCoverLetter = async () => {
        // Call the API to generate the cover letter based on job description and resume data
        const response = await fetch('/api/generate-cover-letter', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ jobDescription, resumeData }),
        });

        const data = await response.json();
        setCoverLetter(data.coverLetter);
    };

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-4">Cover Letter Generator</h2>
            <Input
                type="text"
                placeholder="Enter Job Description"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
            />
            <Input
                type="text"
                placeholder="Enter Resume Data"
                value={resumeData}
                onChange={(e) => setResumeData(e.target.value)}
            />
            <Button label="Generate Cover Letter" onClick={handleGenerateCoverLetter} />
            {coverLetter && (
                <div className="mt-4">
                    <h3 className="text-lg font-semibold">Generated Cover Letter:</h3>
                    <p>{coverLetter}</p>
                </div>
            )}
        </div>
    );
};

export default CoverLetterGenerator;