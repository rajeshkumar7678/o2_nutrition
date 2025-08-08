const API_BASE_URL = 'http://localhost:3001/api';

export interface Product {
  id: string;
  name: string;
  image: string;
  images?: { url: string }[];
  rating?: number;
  reviews?: number;
  price: number;
  originalPrice?: number;
  onSale?: boolean;
  category: string;
  categorySlug: string;
  subcategory?: string;
  subcategorySlug?: string;
  brand: string;
  customBrand?: string;
  featured?: boolean;
  trending?: boolean;
  description?: string;
  certifications?: { name: string }[];
  nutritionInfo?: {
    servingSize?: string;
    servingsPerContainer?: number;
    protein?: string;
    carbohydrates?: string;
    fat?: string;
    calories?: number;
    sodium?: string;
    calcium?: string;
  };
  ingredients?: { name: string }[];
  subscriptionOptions?: {
    available?: boolean;
    discounts?: {
      monthly?: number;
      quarterly?: number;
      biannual?: number;
    };
  };
  variants?: {
    flavor?: string;
    weight?: string;
    price?: number;
  }[];
  bundledOffers?: any[];
  inStock?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductsResponse {
  success: boolean;
  data: Product[];
  pagination?: {
    page: number;
    totalPages: number;
    totalDocs: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface ProductFilters {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  subcategory?: string;
  brand?: string;
  featured?: boolean;
  trending?: boolean;
  onSale?: boolean;
  minPrice?: number;
  maxPrice?: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  subcategories: Array<{
    name: string;
    slug: string;
  }>;
  createdAt: string;
  updatedAt: string;
}

export interface CategoriesResponse {
  success: boolean;
  data: Category[];
  pagination?: {
    page: number;
    totalPages: number;
    totalDocs: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export const productApi = {
  async getProducts(filters: ProductFilters = {}): Promise<ProductsResponse> {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        params.append(key, value.toString());
      }
    });

    const url = `${API_BASE_URL}/products?${params}`;
    console.log('Fetching from:', url);
    
    const response = await fetch(url);
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('API Response:', data);
    
    // Transform Payload response to expected format
    return {
      success: true,
      data: data.docs || [],
      pagination: {
        page: data.page || 1,
        totalPages: data.totalPages || 1,
        totalDocs: data.totalDocs || 0,
        hasNextPage: data.hasNextPage || false,
        hasPrevPage: data.hasPrevPage || false,
      },
    };
  },

  async getProductById(id: string): Promise<{ success: boolean; data?: Product; error?: string }> {
    try {
      console.log('Fetching product from:', `${API_BASE_URL}/products/${id}`);
      const response = await fetch(`${API_BASE_URL}/products/${id}`);
      console.log('Product fetch response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Product fetch error:', errorText);
        return {
          success: false,
          error: `Failed to fetch product: ${response.status} ${response.statusText}`
        };
      }
      
      const data = await response.json();
      console.log('Product fetch data:', data);
      return data;
    } catch (error) {
      console.error('Product fetch network error:', error);
      return {
        success: false,
        error: 'Network error while fetching product'
      };
    }
  },

  async searchProducts(query: string, limit: number = 10): Promise<ProductsResponse> {
    return this.getProducts({ search: query, limit });
  },

  async getSearchSuggestions(query: string, limit: number = 10): Promise<ProductsResponse> {
    if (!query || query.length < 2) {
      return { success: true, data: [], pagination: { page: 1, totalPages: 0, totalDocs: 0, hasNextPage: false, hasPrevPage: false } };
    }
    return this.getProducts({ search: query, limit });
  },

  async getFeaturedProducts(limit: number = 12): Promise<ProductsResponse> {
    return this.getProducts({ featured: true, limit });
  },

  async getTrendingProducts(limit: number = 12): Promise<ProductsResponse> {
    return this.getProducts({ trending: true, limit });
  },

  async getProductsByCategory(category: string, limit: number = 12): Promise<ProductsResponse> {
    return this.getProducts({ category, limit });
  },

  async getProductsByBrand(brand: string, limit: number = 12): Promise<ProductsResponse> {
    return this.getProducts({ brand, limit });
  },

  async createProduct(productData: Partial<Product>): Promise<{ success: boolean; data?: Product; error?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        return {
          success: false,
          error: `Failed to create product: ${response.status} ${response.statusText}`
        };
      }

      const data = await response.json();
      return {
        success: true,
        data
      };
    } catch (error) {
      return {
        success: false,
        error: 'Network error while creating product'
      };
    }
  }
};

export const categoryApi = {
  async getCategories(): Promise<CategoriesResponse> {
    const response = await fetch(`${API_BASE_URL}/categories`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  },

  async getCategoryById(id: string): Promise<{ success: boolean; data: Category }> {
    const response = await fetch(`${API_BASE_URL}/categories/${id}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  }
};

export const brandApi = {
  async getBrands(): Promise<{ success: boolean; data: string[]; count: number }> {
    const response = await fetch(`${API_BASE_URL}/brands`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return response.json();
  }
};

export interface SearchSuggestion {
  type: 'product' | 'brand' | 'category';
  value: string;
  count?: number;
}

export const searchApi = {
  async getSearchSuggestions(query: string): Promise<{ success: boolean; data: SearchSuggestion[] }> {
    if (!query || query.length < 2) {
      return { success: true, data: [] };
    }

    try {
      // Get search suggestions from multiple sources
      const [productsRes, brandsRes, categoriesRes] = await Promise.all([
        productApi.searchProducts(query, 5),
        brandApi.getBrands(),
        categoryApi.getCategories()
      ]);

      const suggestions: SearchSuggestion[] = [];

      // Add matching brands
      if (brandsRes.success) {
        const matchingBrands = brandsRes.data
          .filter(brand => brand.toLowerCase().includes(query.toLowerCase()))
          .slice(0, 3)
          .map(brand => ({ type: 'brand' as const, value: brand }));
        suggestions.push(...matchingBrands);
      }

      // Add matching categories
      if (categoriesRes.success) {
        const matchingCategories = categoriesRes.data
          .filter(cat => cat.name.toLowerCase().includes(query.toLowerCase()))
          .slice(0, 3)
          .map(cat => ({ type: 'category' as const, value: cat.name }));
        suggestions.push(...matchingCategories);
      }

      // Add matching products
      if (productsRes.success) {
        const matchingProducts = productsRes.data
          .slice(0, 5)
          .map(product => ({ type: 'product' as const, value: product.name }));
        suggestions.push(...matchingProducts);
      }

      return { success: true, data: suggestions };
    } catch (error) {
      console.error('Search suggestions error:', error);
      return { success: false, data: [] };
    }
  }
};