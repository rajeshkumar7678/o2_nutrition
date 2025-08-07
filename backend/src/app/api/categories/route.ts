import { NextRequest, NextResponse } from 'next/server'
import payload, { CollectionSlug } from 'payload'

// GET /api/categories - Get all categories
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search')

    // Build query
    const query: any = {}

    if (search) {
      query.name = { contains: search }
    }

    const categories = await payload.find({
      collection: 'category' as CollectionSlug,
      where: query,
      page,
      limit,
      depth: 1,
    })

    // Convert to plain objects to avoid serialization issues
    const plainCategories = categories.docs.map((category) => ({
      id: category.id,
      name: (category as any).name,
      slug: (category as any).slug,
      subcategories: (category as any).subcategories || [],
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    }))

    return NextResponse.json({
      success: true,
      data: plainCategories,
      pagination: {
        page: categories.page,
        totalPages: categories.totalPages,
        totalDocs: categories.totalDocs,
        hasNextPage: categories.hasNextPage,
        hasPrevPage: categories.hasPrevPage,
      },
    })
  } catch (error) {
    console.error('Error fetching categories:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch categories' },
      { status: 500 },
    )
  }
}

// POST /api/categories - Create a new category
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const requiredFields = ['name', 'slug']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 },
        )
      }
    }

    // Create the category
    const category = await payload.create({
      collection: 'category' as CollectionSlug,
      data: {
        name: body.name,
        slug: body.slug,
        subcategories: body.subcategories || [],
      } as any,
    })

    // Convert to plain object
    const plainCategory = {
      id: category.id,
      name: (category as any).name,
      slug: (category as any).slug,
      subcategories: (category as any).subcategories || [],
      createdAt: category.createdAt,
      updatedAt: category.updatedAt,
    }

    return NextResponse.json({
      success: true,
      data: plainCategory,
    })
  } catch (error) {
    console.error('Error creating category:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create category' },
      { status: 500 },
    )
  }
}
