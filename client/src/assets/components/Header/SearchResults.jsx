import React, { useState } from "react";
import PropTypes from "prop-types";
import "./SearchResults.scss";

const SearchResults = ({ results = [] }) => {
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  if (!results.length) return null;

  // Group results by category (Movies, Series, etc.)
  const groupedResults = results.reduce((acc, item) => {
    const category = item.category || "Other";
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {});

  return (
    <div className="search-results">
      {Object.entries(groupedResults).map(([category, items]) => (
        <div key={category} className="search-group">
          <h4 className="category-title">{category}</h4>
          <ul className="result-list">
            {items.map((item, index) => (
              <li
                key={index}
                className={`result-item ${
                  highlightedIndex === index ? "highlighted" : ""
                }`}
                onMouseEnter={() => setHighlightedIndex(index)}
                onMouseLeave={() => setHighlightedIndex(-1)}
              >
                {item.thumbnail && (
                  <img
                    src={item.thumbnail}
                    alt={item.title || item.name}
                    className="result-thumb"
                  />
                )}
                <span className="result-title">{item.title || item.name}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

SearchResults.propTypes = {
  results: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      name: PropTypes.string,
      category: PropTypes.string,
      thumbnail: PropTypes.string,
    })
  ),
};

export default SearchResults;
