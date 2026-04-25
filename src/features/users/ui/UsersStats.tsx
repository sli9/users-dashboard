import type { User } from '@/shared/types/user'

interface UsersStatsProps {
  users: User[]
  totalUsersCount: number
}

export function UsersStats({ users, totalUsersCount }: UsersStatsProps) {
  const averageAge = users.length > 0
    ? Math.round(users.reduce((sum, user) => sum + user.age, 0) / users.length)
    : 0

  const uniqueCountries = new Set(users.map(user => user.address.country)).size

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <p className="stat-label">Total Users</p>
        <p className="stat-value">{totalUsersCount}</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">Filtered Users</p>
        <p className="stat-value">{users.length}</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">Average Age</p>
        <p className="stat-value">{averageAge}</p>
      </div>
      <div className="stat-card">
        <p className="stat-label">Countries</p>
        <p className="stat-value">{uniqueCountries}</p>
      </div>
    </div>
  )
}
