import { useEffect, useState } from "react";

function PokemonDetail({ pokemon, onClose }) {
  const [evolutions, setEvolutions] = useState([]);

  useEffect(() => {
    async function fetchEvolution() {
      try {
        // 1️⃣ Get species data
        const speciesRes = await fetch(pokemon.species.url);
        const speciesData = await speciesRes.json();

        // 2️⃣ Get evolution chain
        const evoRes = await fetch(
          speciesData.evolution_chain.url
        );
        const evoData = await evoRes.json();

        // 3️⃣ Parse evolution chain
        const evoArray = [];
        let current = evoData.chain;

        while (current) {
          evoArray.push(current.species.name);
          current = current.evolves_to[0];
        }

        setEvolutions(evoArray);
      } catch (error) {
        console.error("Evolution fetch error:", error);
      }
    }

    fetchEvolution();
  }, [pokemon]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <img
          src={
            pokemon.sprites.other["official-artwork"]
              .front_default
          }
          alt={pokemon.name}
        />

        <h2>{pokemon.name}</h2>

        <h4>Evolution Path</h4>
        <div className="evolution">
          {evolutions.map((name, index) => (
            <span key={index}>
              {name}
              {index !== evolutions.length - 1 && " → "}
            </span>
          ))}
        </div>

        <h4>Stats</h4>
        <ul>
          {pokemon.stats.map((stat) => (
            <li key={stat.stat.name}>
              {stat.stat.name}: {stat.base_stat}
            </li>
          ))}
        </ul>

        <h4>Abilities</h4>
        <ul>
          {pokemon.abilities.map((ability) => (
            <li key={ability.ability.name}>
              {ability.ability.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default PokemonDetail;