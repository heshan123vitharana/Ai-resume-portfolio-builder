import React, { useState, useEffect } from 'react';
import Input from './ui/Input';
import Button from './ui/Button';
import { saveResume, getResume } from '../utils/api';

const ResumeBuilder = () => {
    const [resumeData, setResumeData] = useState({
        name: '',
        email: '',
        phone: '',
        summary: '',
        experience: [],
        education: [],
    });

    useEffect(() => {
        const fetchResume = async () => {
            const data = await getResume();
            if (data) {
                setResumeData(data);
            }
        };
        fetchResume();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setResumeData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSave = async () => {
        await saveResume(resumeData);
        alert('Resume saved successfully!');
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">Resume Builder</h1>
            <Input
                type="text"
                placeholder="Name"
                value={resumeData.name}
                onChange={handleChange}
                name="name"
            />
            <Input
                type="email"
                placeholder="Email"
                value={resumeData.email}
                onChange={handleChange}
                name="email"
            />
            <Input
                type="tel"
                placeholder="Phone"
                value={resumeData.phone}
                onChange={handleChange}
                name="phone"
            />
            <Input
                type="text"
                placeholder="Summary"
                value={resumeData.summary}
                onChange={handleChange}
                name="summary"
            />
            {/* Additional fields for experience and education can be added here */}
            <Button label="Save Resume" onClick={handleSave} />
        </div>
    );
};

export default ResumeBuilder;