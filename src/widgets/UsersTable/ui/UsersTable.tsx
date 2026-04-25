import type { User } from '@/shared/types/user'

interface UsersTableProps {
  users: User[]
  isLoading: boolean
  error: string | null
}

export function UsersTable({ users, isLoading, error }: UsersTableProps) {
  if (isLoading) {
    return (
      <div className="table-state">
        <p>Loading users...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="table-state table-state-error">
        <p>{error}</p>
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <div className="table-state">
        <p>No users found matching your criteria.</p>
      </div>
    )
  }

  return (
    <div className="users-table-wrapper">
      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Country</th>
            <th>Company</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>
                <div className="user-cell">
                  <img
                    src={user.image}
                    alt={`${user.firstName} ${user.lastName}`}
                  />
                  <span>{`${user.firstName} ${user.lastName}`}</span>
                </div>
              </td>
              <td>
                <div className="contact-cell">
                  <span>{user.email}</span>
                </div>
              </td>
              <td>{user.age}</td>
              <td>{user.address.country}</td>
              <td>
                <div className="company-cell">
                  <span>{user.company.title}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
