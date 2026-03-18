export {};

import React from "react";
import { Project } from "C:/Becoming/PersonalProjects/2026/websites/PF1/pf1/src/data/projects";

interface ProjectCardProps {
    project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    return (
        <div className="project-card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div>
                <strong>Technologies:</strong>
                <ul>
                    {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                    ))}
                </ul>
            </div>
            <div>
                <strong>Links:</strong>
                <ul>
                    {project.links.map((link) => (
                        <li key={link}>
                            <a href={link} target="_blank" rel="noopener noreferrer">
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default ProjectCard;