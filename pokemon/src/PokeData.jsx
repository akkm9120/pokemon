import React from "react";
import "./PokeData.css";
import { Table } from "./pages/Table";

const PokeData = ({ pokemon, loading, error }) => {

  if (error) return <div className="error">{error}</div>;
  if (loading) return <div className="loading-spinner">Loading...</div>;

  return (
    pokemon && <Table pokemon={pokemon} />
  );
};

export default PokeData;