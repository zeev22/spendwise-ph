import { useContext } from 'react'
import { SearchContext } from '../context/search.ts'

export function useSearch() {
  return useContext(SearchContext)
}
