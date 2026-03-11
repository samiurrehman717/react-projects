function FilterSort({ setSort }) {
  return (
    <select onChange={(e) => setSort(e.target.value)}>
      <option value="">Sort By</option>
      <option value="price">Price</option>
      <option value="name">Name</option>
    </select>
  );
}

export default FilterSort;
