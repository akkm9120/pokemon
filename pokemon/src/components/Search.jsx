import React, { useState } from "react";

export const Search = ({ setPokemon, setLoading, setError }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    setError(null);
    setPokemon(null);
    
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchTerm.toLowerCase()}`);
      if (!response.ok) {
        throw new Error('Pokémon not found');
      }
      const data = await response.json();
      setPokemon(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="search-container">
      <div className="search-card">
        <form onSubmit={handleSubmit} className="search-form">
          <div className="input-group">
            <label htmlFor="pokemon-search" className="search-label">
              🔍 Search Pokémon
            </label>
            <input
              type="search"
              id="pokemon-search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Enter Pokémon name or ID..."
              list="pokemon-list"
              className="search-input"
            />
            <datalist id="pokemon-list">
              <option value="Pikachu" />
              <option value="Charizard" />
              <option value="Bulbasaur" />
              <option value="Squirtle" />
              <option value="Mewtwo" />
              <option value="Gengar" />
              <option value="Gyarados" />
              <option value="Dragonite" />
              <option value="Snorlax" />
              <option value="Eevee" />
            </datalist>
          </div>
          <button type="submit" className="search-button">
            {searchTerm ? `Search for ${searchTerm}` : 'Discover Pokémon'}
          </button>
        </form>
      </div>
    </div>
  );
};
