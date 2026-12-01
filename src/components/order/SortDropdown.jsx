import { ArrowUpDown, ChevronDown } from 'lucide-react'
import './SortDropdown.css'

const SORT_OPTIONS = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Customer Rating' },
  { value: 'newest', label: 'Newest First' },
]

function SortDropdown({ value, onChange }) {
  return (
    <label className="sort-dropdown">
      <ArrowUpDown size={15} aria-hidden="true" />
      <span className="sort-dropdown__label">Sort by</span>
      <span className="sort-dropdown__select-wrap">
        <select value={value} onChange={(event) => onChange(event.target.value)} aria-label="Sort products">
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown size={14} aria-hidden="true" />
      </span>
    </label>
  )
}

export default SortDropdown
