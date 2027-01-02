import { useCallback } from 'react'
import { useSearchParams } from 'react-router'

export function useCatalogueQuery() {
  const [params, setParams] = useSearchParams()
  const parsedPage = Number(params.get('page'))
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1

  const updateParams = useCallback((changes: Record<string, string | null>, replace = true) => {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === '') next.delete(key)
      else next.set(key, value)
    }
    setParams(next, { replace, preventScrollReset: true })
  }, [params, setParams])

  const setPage = useCallback((nextPage: number, replace = false) => {
    updateParams({ page: nextPage > 1 ? String(nextPage) : null }, replace)
  }, [updateParams])

  return { params, page, setPage, updateParams }
}
