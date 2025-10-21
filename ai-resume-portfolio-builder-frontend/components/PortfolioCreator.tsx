import React, { useState } from 'react';
import Button from './ui/Button';
import Input from './ui/Input';

const PortfolioCreator = () => {
    const [projects, setProjects] = useState([{ title: '', description: '' }]);

    const handleProjectChange = (index, field, value) => {
        const updatedProjects = [...projects];
        updatedProjects[index][field] = value;
        setProjects(updatedProjects);
    };

    const addProject = () => {
        setProjects([...projects, { title: '', description: '' }]);
    };

    const removeProject = (index) => {
        const updatedProjects = projects.filter((_, i) => i !== index);
        setProjects(updatedProjects);
    };

    const handleSubmit = () => {
        // Handle portfolio submission logic here
        console.log('Portfolio submitted:', projects);
    };

    return (
        <div className="portfolio-creator">
            <h1 className="text-2xl font-bold mb-4">Portfolio Creator</h1>
            {projects.map((project, index) => (
                <div key={index} className="mb-4">
                    <Input
                        type="text"
                        placeholder="Project Title"
                        value={project.title}
                        onChange={(e) => handleProjectChange(index, 'title', e.target.value)}
                    />
                    <Input
                        type="text"
                        placeholder="Project Description"
                        value={project.description}
                        onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                    />
                    <Button label="Remove Project" onClick={() => removeProject(index)} />
                </div>
            ))}
            <Button label="Add Project" onClick={addProject} />
            <Button label="Submit Portfolio" onClick={handleSubmit} />
        </div>
    );
};

export default PortfolioCreator;