import type { UsersResponse } from '@/shared/types/user'
import { baseApi } from '@/app/api/baseApi'

interface UsersQueryParams {
  search?: string
  country?: string
  sortBy?: string
  order?: string
  limit?: number
  skip?: number
}

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<UsersResponse, UsersQueryParams>({
      query: (params) => {
        const queryParams = new URLSearchParams()
        
        if (params.search) {
          queryParams.append('q', params.search)
        }
        
        if (params.country && params.country !== 'all') {
          queryParams.append('filter', `address.country:${params.country}`)
        }
        
        if (params.sortBy) {
          let sortByField: string
          let sortOrder: string
          
          switch (params.sortBy) {
            case 'name-asc':
              sortByField = 'firstName'
              sortOrder = 'asc'
              break
            case 'name-desc':
              sortByField = 'firstName'
              sortOrder = 'desc'
              break
            case 'age-asc':
              sortByField = 'age'
              sortOrder = 'asc'
              break
            case 'age-desc':
              sortByField = 'age'
              sortOrder = 'desc'
              break
            default:
              sortByField = 'firstName'
              sortOrder = 'asc'
          }
          
          queryParams.append('sortBy', sortByField)
          queryParams.append('order', sortOrder)
        }
        
        queryParams.append('limit', (params.limit || 30).toString())
        queryParams.append('skip', (params.skip || 0).toString())
        
        const baseUrl = params.search ? '/users/search' : '/users'
        return `${baseUrl}?${queryParams.toString()}`
      },
      providesTags: ['Users'],
    }),
  }),
})

export const { useGetUsersQuery } = usersApi
