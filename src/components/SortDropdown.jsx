import { LuArrowUpDown } from 'react-icons/lu';

const SortDropdown = ({ sortBy, onSortChange }) => {
  return (
    <div className="sort-dropdown">
      <LuArrowUpDown />
      <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
        <option value="">Default</option>
        <option value="price">Price: Low to High</option>
        <option value="-price">Price: High to Low</option>
        <option value="rating">Rating: Low to High</option>
        <option value="-rating">Rating: High to Low</option>
        <option value="name">Name: A to Z</option>
        <option value="-name">Name: Z to A</option>
      </select>
    </div>
  );
};

export default SortDropdown;
