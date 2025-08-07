import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import productData from "@/data/homeproduct.json";

// Type definitions
type Product = {
  id: number;
  name: string;
  image: string;
  rating: number;
  reviews: number;
  price: number;
  originalPrice?: number;
  onSale?: boolean;
  category?: string;
  categorySlug?: string;
  subcategory?: string;
  subcategorySlug?: string;
  brand?: string;
  featured?: boolean;
  trending?: boolean;
  description?: string;
  nutritionInfo?: {
    [key: string]: string | number;
  };
  ingredients?: string[];
};

type ProductData = {
  categories: Array<{
    id: number;
    name: string;
    slug: string;
    subcategories: Array<{
      name: string;
      slug: string;
      items: string[];
    }>;
  }>;
  products: Product[];
};

// Extract data from JSON
const { categories, products } = productData as ProductData;

// Star Rating Component
const StarRating: React.FC<{
  rating: number;
  size?: number;
  color?: string;
  emptyColor?: string;
}> = ({ rating, size = 16, color = "#F9A245", emptyColor = "#D1D5DB" }) => {
  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={`${
            star <= rating
              ? `text-[${color}] fill-[${color}]`
              : `text-[${emptyColor}]`
          }`}
        />
      ))}
    </div>
  );
};

const CategoryPage: React.FC = () => {
  const { categorySlug, subcategorySlug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [currentCategory, setCurrentCategory] = useState<any>(null);
  const [currentSubcategory, setCurrentSubcategory] = useState<any>(null);

  useEffect(() => {
    // Find the category
    const category = categories.find((cat) => cat.slug === categorySlug);
    setCurrentCategory(category);

    if (category) {
      // Find subcategory if provided
      const subcategory = subcategorySlug
        ? category.subcategories.find((sub) => sub.slug === subcategorySlug)
        : null;
      setCurrentSubcategory(subcategory);

      // Filter products based on category and subcategory
      let filtered = products.filter(
        (product) => product.categorySlug === categorySlug
      );

      if (subcategory) {
        filtered = filtered.filter(
          (product) => product.subcategorySlug === subcategorySlug
        );
      }

      setFilteredProducts(filtered);
    }
  }, [categorySlug, subcategorySlug]);

  const handleProductClick = (product: Product) => {
    const productSlug = product.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    navigate(`/product/${productSlug}`);
  };

  const handleAddToCart = (product: Product) => {
    addToCart(
      {
        ...product,
        id: product.id.toString(),
      },
      1
    );
  };

  if (!currentCategory) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="font-heading font-bold text-2xl mb-4">
          Category Not Found
        </h1>
        <Link to="/">
          <button className="bg-[#F9A245] text-white px-6 py-2 rounded-lg hover:bg-[#e8913d] transition-colors">
            Back to Home
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <div className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-gray-600">
          <Link to="/" className="hover:text-[#F9A245] capitalize">
            Home
          </Link>
          <span>/</span>
          <Link
            to={`/category/${currentCategory.slug}`}
            className="hover:text-[#F9A245] capitalize"
          >
            {currentCategory.name}
          </Link>
          {currentSubcategory && (
            <>
              <span>/</span>
              <span className="text-gray-900 font-medium capitalize">
                {currentSubcategory.name}
              </span>
            </>
          )}
        </div>
      </nav>

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="font-heading font-bold text-2xl lg:text-3xl text-gray-900 mb-1">
          {currentSubcategory ? currentSubcategory.name : currentCategory.name}
        </h1>
        <p className="text-gray-600 text-sm">
          {filteredProducts.length} products found
        </p>
      </div>

      {/* Subcategories (if viewing main category) */}
      {!currentSubcategory && currentCategory.subcategories && (
        <div className="mb-6">
          <h2 className="font-semibold text-lg mb-3">Browse by Subcategory</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {currentCategory.subcategories.map((subcategory: any) => (
              <Link
                key={subcategory.slug}
                to={`/category/${currentCategory.slug}/${subcategory.slug}`}
                className="p-3 border border-gray-200 rounded-lg hover:border-[#F9A245] hover:shadow-md transition-all"
              >
                <h3 className="font-medium text-gray-900 text-sm">
                  {subcategory.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {
                    products.filter(
                      (p) => p.subcategorySlug === subcategory.slug
                    ).length
                  }{" "}
                  products
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow group"
            >
              {/* Product Image */}
              <div className="aspect-square bg-gray-50 overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform cursor-pointer"
                  onClick={() => handleProductClick(product)}
                />
                {product.onSale && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    SALE
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="p-4 space-y-2">
                {/* Category Badge */}
                {product.subcategory && (
                  <div className="mb-2">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-medium">
                      {product.subcategory}
                    </span>
                  </div>
                )}

                <h3
                  className="font-medium text-gray-900 line-clamp-2 group-hover:text-[#F9A245] transition-colors cursor-pointer"
                  onClick={() => handleProductClick(product)}
                >
                  {product.name}
                </h3>

                {/* Brand */}
                {product.brand && (
                  <div className="text-sm text-gray-500 font-medium">
                    {product.brand}
                  </div>
                )}

                <div className="flex items-center space-x-1">
                  <StarRating
                    rating={product.rating}
                    size={14}
                    color="#F9A245"
                    emptyColor="#D1D5DB"
                  />
                  <span className="text-xs text-gray-500">
                    ({product.reviews})
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-900">
                      ₹{product.price.toFixed(0)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ₹{product.originalPrice.toFixed(0)}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="p-2 bg-[#F9A245] text-white rounded-lg hover:bg-[#e8913d] transition-colors"
                  >
                    <ShoppingCart size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="font-semibold text-xl text-gray-900 mb-2">
            No Products Found
          </h2>
          <p className="text-gray-600 mb-4">
            We don't have any products in this category yet.
          </p>
          <Link to="/">
            <button className="bg-[#F9A245] text-white px-6 py-2 rounded-lg hover:bg-[#e8913d] transition-colors">
              Browse All Products
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
