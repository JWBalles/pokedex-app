function FilterControls({ setTypeFilter }) {
  return (
    <select onChange={(e) => setTypeFilter(e.target.value)}>
      <option value="">All Types</option>
      <option value="fire">Fire</option>
      <option value="water">Water</option>
      <option value="grass">Grass</option>
      <option value="electric">Electric</option>
      <option value="psychic">Psychic</option>
    </select>
  );
}

export default FilterControls;