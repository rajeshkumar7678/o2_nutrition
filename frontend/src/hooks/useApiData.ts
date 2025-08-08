import { useState, useEffect } from 'react'
import { fetchAllProducts, fetchCategories, Product, Category } from '../services/api'

export const useApiData = () => {
  const [products, setProducts] = useState<any>({})
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      setError(null)
      
      try {
        // Fetch both in parallel with timeout
        const [productsResponse, categoriesResponse] = await Promise.all([
          fetchAllProducts(),
          fetchCategories()
        ])

        // Always set data even if API fails (fallback data)
        setProducts(productsResponse.data || {})
        setCategories(categoriesResponse.data || [])
        
        // Only set error if both fail
        if (!productsResponse.success && !categoriesResponse.success) {
          setError('API temporarily unavailable, showing sample data')
        }
      } catch (err) {
        console.warn('Error loading data:', err)
        setError('Using sample data - backend may not be running')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  return { products, categories, loading, error }
}