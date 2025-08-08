import { getPayloadClient } from '@/lib/payload'
import { NextRequest, NextResponse } from 'next/server'

// GET /api/brands - Get all unique brands from products
export async function GET(request: NextRequest) {
  try {
    const payload = await getPayloadClient()
    
    // Get all products to extract unique brands
    const products = await payload.find({
      collection: 'products',
      limit: 1000, // Get all products
      depth: 0, // Only get basic fields
    })

    // Extract unique brands
    const brandsSet = new Set<string>()
    products.docs.forEach((product: any) => {
      if (product.brand) {
        brandsSet.add(product.brand)
      }
    })

    // Convert to sorted array
    const brands = Array.from(brandsSet).sort()

    return NextResponse.json({
      success: true,
      data: brands,
      count: brands.length
    })
  } catch (error) {
    console.error('Error fetching brands:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to fetch brands' 
    }, { status: 500 })
  }
}