import { useState, useEffect, useMemo } from 'react'
import { UsersFilters, UsersStats } from '@/features/users'
import { UsersTable } from '@/widgets'
import { useGetUsersQuery } from '@/entities/user'
import { useCountries } from '@/entities/user'
import { USER_ENTITY_CONSTANTS } from '@/entities/user'
import { VISIBLE_USERS_STEP, debounce } from '@/shared/lib/utils'
import type { SortOption } from '@/shared/types/user'

export function MainPage() {
  const [searchQuery, setSearchQuery] = useState(USER_ENTITY_CONSTANTS.DEFAULT_SEARCH_QUERY)
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState(USER_ENTITY_CONSTANTS.DEFAULT_SEARCH_QUERY)
  const [countryFilter, setCountryFilter] = useState(USER_ENTITY_CONSTANTS.DEFAULT_COUNTRY_FILTER)
  const [sortBy, setSortBy] = useState<SortOption>(USER_ENTITY_CONSTANTS.DEFAULT_SORT_BY)
  const [visibleUsersCount, setVisibleUsersCount] = useState(VISIBLE_USERS_STEP)

  const debouncedSetSearchQuery = useMemo(
    () => debounce((value: string) => setDebouncedSearchQuery(value), 500),
    []
  )

  useEffect(() => {
    debouncedSetSearchQuery(searchQuery)
  }, [searchQuery, debouncedSetSearchQuery])

  const { data: usersData, isLoading, error } = useGetUsersQuery({
    search: debouncedSearchQuery,
    country: countryFilter,
    sortBy: sortBy,
    limit: visibleUsersCount,
  })

  const users = usersData?.users || []
  const totalUsersCount = usersData?.total || 0

  const countries = useCountries(users)
  const visibleUsers = users

  const canLoadMoreUsers = visibleUsersCount < totalUsersCount

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1>Users Dashboard</h1>
          <p>Users data from DummyJSON with search, filters and quick metrics.</p>
        </div>
      </header>

      <UsersStats users={users} totalUsersCount={totalUsersCount} />

      <UsersFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        countryFilter={countryFilter}
        onCountryChange={setCountryFilter}
        countries={countries}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      <UsersTable users={visibleUsers} isLoading={isLoading} error={error ? 'Failed to load users' : null} />

      {!isLoading && !error && canLoadMoreUsers && (
        <div className="load-more-container">
          <button
            className="load-more-btn"
            onClick={() =>
              setVisibleUsersCount((currentCount) => currentCount + VISIBLE_USERS_STEP)
            }
          >
            Load more
          </button>
        </div>
      )}
    </main>
  )
}
