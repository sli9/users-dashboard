import { useMemo } from 'react'
import type { User } from '@/shared/types/user'

export function useCountries(users: User[]): string[] {
  return useMemo(() => {
    const uniqueCountries = new Set<string>()

    users.forEach((user) => {
      uniqueCountries.add(user.address.country)
    })

    return ['all', ...Array.from(uniqueCountries).sort((a, b) => a.localeCompare(b))]
  }, [users])
}
