export {};

import React from "react";

interface FilterProps {
    selectedGenre: string;
    selectedTags: string[];
    genres: string[];
    tags: string[];
    onGenreChange: (genre: string) => void;
    onTagChange: (tag: string) => void;
}

const Filter: React.FC<FilterProps> = ({
    selectedGenre,
    selectedTags,
    genres,
    tags,
    onGenreChange,
    onTagChange,
}) => {
    return (
        <div className="filter-container">
            <div className="filter-section">
                <h4>Filter by Genre</h4>
                <select
                value={selectedGenre}
                onChange={(e) => onGenreChange(e.target.value)}
                >
                    <option value="all">All</option>
                    {genres.map((genre) => (
                        <option key={genre} value={genre}>
                            {genre}
                        </option>
                    ))}
                </select>
            </div>
            <div className="filter-section">
                <h4>Filter by Technology</h4>
                <div>
                    {tags.map((tag) => (
                        <label key={tag}>
                        <input
                            type="checkbox"
                            checked={selectedTags.includes(tag)}
                            onChange={() => onTagChange(tag)}
                        />
                        {tag}
                    </label>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Filter;