import React, { useState } from 'react';
// import logo from './logo.svg';
import './App.css';
import Filter from './components/Filter';
import ProjectCard from './components/ProjectCard'; 
import { projects } from './data/projects';

function App() {
  const genres = ["System Software", "Full Stack", "Web App", "Game Dev", "CLI Tool", 
    "CLI GUI", "JavaFX", "React", "Node.js", "CMAKE", "JSON", "Streamlit", "OS", "API", "HTML"];
  const tags = Array.from(new Set(projects.flatMap((project) => project.tags)));

  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const handleGenreChange = (genre: string) => setSelectedGenre(genre);

  const handleTagChange = (tag: string) => {
    setSelectedTags((prevTags) =>
      prevTags.includes(tag)
        ? prevTags.filter((t) => t !== tag)
        : [...prevTags, tag]
    );
  };

  // Filter projects based on selected genre and tags
  const filteredProjects = projects.filter((project) => {
    const matchesGenre = selectedGenre === 'all' || project.type === selectedGenre;
    const matchesTags = selectedTags.length
      ? selectedTags.every((tag) => project.tags.includes(tag))
      : true;
    return matchesGenre && matchesTags;
  });

  return (
    <div className="App">
      <h1>Khalid Enahora's Project Catalog</h1>

      {/* Filter Component(s) */}
      <Filter
        selectedGenre={selectedGenre}
        selectedTags={selectedTags}
        genres={genres}
        tags={tags}
        onGenreChange={handleGenreChange}
        onTagChange={handleTagChange}
        />

        {/* Project List */}
        <div className="project-list">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
    </div>
  );
}

export default App;
