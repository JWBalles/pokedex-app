import "./App.css";
import { useEffect, useState } from "react";
import Layout from "./components/Layout";
import SearchBar from "./components/SearchBar";
import FilterControls from "./components/FilterControls";
import PokemonList from "./components/PokemonList";
import PokemonDetail from "./components/PokemonDetail";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  // Fetch Pokémon
  useEffect(() => {
    async function fetchPokemon() {
      const res = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=151"
      );
      const data = await res.json();

      const detailedData = await Promise.all(
        data.results.map(async (p) => {
          const res = await fetch(p.url);
          return res.json();
        })
      );

      setPokemon(detailedData);
    }

    fetchPokemon();
  }, []);

  // Filter logic
  const filteredPokemon = pokemon.filter((p) => {
    const matchesSearch = p.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType = typeFilter
      ? p.types.some((t) => t.type.name === typeFilter)
      : true;

    return matchesSearch && matchesType;
  });

  return (
  <Layout>
    <div className="controls">
      <SearchBar search={search} setSearch={setSearch} />
      <FilterControls setTypeFilter={setTypeFilter} />
    </div>

    <PokemonList
      pokemon={filteredPokemon}
      onSelect={setSelectedPokemon}
    />

    {selectedPokemon && (
      <PokemonDetail
        pokemon={selectedPokemon}
        onClose={() => setSelectedPokemon(null)}
      />
    )}
  </Layout>
);
}

export default App;