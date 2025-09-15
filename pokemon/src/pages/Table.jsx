export const Table = ({ pokemon }) => {
  return (
    <div className="pokemon-data">
      <div className="pokemon-card">
        <table>
          <tbody>
            <tr>
              <td rowSpan="6" className="pokemon-image-cell">
                <div className="pokemon-image-container">
                  <img
                    src={pokemon.sprites.front_default}
                    alt={pokemon.name}
                    loading="eager"
                    className="pokemon-image"
                  />
                </div>
              </td>
              <th
                colSpan="2"
                className="pokemon-name-header"
              >
                {pokemon.name}
              </th>
            </tr>
          <tr>
            <td className="data-label">Type:</td>
            <td className="data-value">
              {pokemon.types.map((type, index) => (
                <span key={index} className={`pokemon-type ${type.type.name}`}>
                  {type.type.name}
                </span>
              ))}
            </td>
          </tr>
          <tr>
            <td className="data-label">Height:</td>
            <td className="data-value">{pokemon.height / 10} m</td>
          </tr>
          <tr>
            <td className="data-label">Weight:</td>
            <td className="data-value">{pokemon.weight / 10} kg</td>
          </tr>
          <tr>
            <td className="data-label">Base Experience:</td>
            <td className="data-value">{pokemon.base_experience}</td>
          </tr>
          <tr>
            <td className="data-label">Abilities:</td>
            <td className="data-value">
              {pokemon.abilities.map((ability, index) => (
                <span key={index} className="ability-tag">
                  {ability.ability.name}
                  {index < pokemon.abilities.length - 1 ? ", " : ""}
                </span>
              ))}
            </td>
          </tr>
        </tbody>
      </table>
      </div>
    </div>
  );
};
