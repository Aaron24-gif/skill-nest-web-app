import React, { useState } from "react";
import "./SearchBar.css";

const SearchBar = ({ services }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredServices = services.filter((service) =>
    service.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="search-bar-container">
      <input
        type="text"
        placeholder="Search for services..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      <ul className="search-results">
        {filteredServices.map((service, index) => (
          <li key={index}>{service}</li>
        ))}
      </ul>
    </div>
  );
};

export default SearchBar;
