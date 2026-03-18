export {};

export interface Project {
    name: string;
    type: string;
    description: string;
    stack: string[];
    links: string[];
    tags: string[];
}

export const projects: Project[] = [
    {
        name: "Enginuinely",
        type: "Game Dev",
        description: "Coding a Physics Engine in Java to improve my knowledge and skills in Game Development",
        stack: ["JavaFX"],
        links: ["https://github.com/NotKhalid5/Enginuinely"],
        tags: ["Java", "JavaFX"]
    },
    {
        name: "Clinica",
        type: "CLI GUI",
        description: "This project is a Java-based Medical Office Management System that models and manages the operations of a healthcare practice. It uses object-oriented programming principles and a JavaFX graphical interface to organize physicians, patients, and appointment records.",
        stack: ["JavaFX", "Full Stack"],
        links: ["https://github.com/NotKhalid5/Clinica"],
        tags: ["Java", "JavaFX", "FXML","HTML"]
    },
    {
        name: "NetApp CIA",
        type: "Web Apps",
        description: "The Four Horsemen and I created a complex AI-Powered Malware-Detection program capable of reading through, classifying, and sorting files of over 200 types in multiple languages with >99% accuracy. The program has an intuitive, readable UI and clear representations of analyzed data.",
        stack: ["React", "Node.js", "Full Stack", "HTML"],
        links: ["https://github.com/NotKhalid5/NetApp-CIA"],
        tags: ["Python","HTML", "React","Full Stack", "HTML"]
    },
    {
        name: "Nebula Nemesis",
        type: "Game Dev",
        description: "Galaga-Type 2D shooter game coded in C++.",
        stack: ["JSON", "CMAKE"],
        links: ["https://github.com/NotKhalid5/Nebula-Nemesis"],
        tags: ["C","C++","C#","CMAKE","JSON"]
    },
    {
        name: "Yggdrasil",
        type: "CLI Tool",
        description: "a dynamic Python application that builds a hierarchical music database using the Spotify API, enabling genre→artist→album→song navigation, on-demand metadata retrieval, random selection, and persistent local caching to minimize API calls.",
        stack: ["Streamlit","OS", "JSON"],
        links: ["https://github.com/NotKhalid5/Yggdrasil"],
        tags: ["Python", "OS", "Streamlit", "JSON", "API"]
    },
    {
        name: "Portfol.io",
        type: "Web App",
        description: "React, TypeScript portfolio with ability to filter projects by genres and tags.",
        stack: ["React", "Node.js", "JSON"],
        links: ["https://github.com/NotKhalid5/Portfol.io-Mark-I-"],
        tags: ["React", "TypeScript", "JavaScript", "JSON"]
    }
];