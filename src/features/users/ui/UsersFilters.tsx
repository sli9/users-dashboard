import type { SortOption } from '@/shared/types/user'

interface UsersFiltersProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  countryFilter: string
  onCountryChange: (value: string) => void
  countries: string[]
  sortBy: SortOption
  onSortChange: (value: SortOption) => void
}

export function UsersFilters({
  searchQuery,
  onSearchChange,
  countryFilter,
  onCountryChange,
  countries,
  sortBy,
  onSortChange,
}: UsersFiltersProps) {
  return (
    <div className="filters">
      <div className="filters-field">
        <span>Search</span>
        <input
          type="text"
          placeholder="Search by name, email, or company..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filters-field">
        <span>Country</span>
        <select
          value={countryFilter}
          onChange={(e) => onCountryChange(e.target.value)}
        >
          {countries.map((country) => (
            <option key={country} value={country}>
              {country === 'all' ? 'All Countries' : country}
            </option>
          ))}
        </select>
      </div>

      <div className="filters-field">
        <span>Sort by</span>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortOption)}
        >
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
          <option value="age-asc">Age (Youngest)</option>
          <option value="age-desc">Age (Oldest)</option>
        </select>
      </div>
    </div>
  )
}
