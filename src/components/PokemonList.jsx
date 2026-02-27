import PokemonCard from "./PokemonCard";

function PokemonList({ pokemon, onSelect }) {
  return (
    <div className="grid">
      {pokemon.map((p) => (
        <PokemonCard
          key={p.id}
          pokemon={p}
          onClick={() => onSelect(p)}
        />
      ))}
    </div>
  );
}

export default PokemonList;