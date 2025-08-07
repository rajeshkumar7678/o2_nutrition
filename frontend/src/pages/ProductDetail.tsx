import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Truck,
  Shield,
  RotateCcw,
  Award,
  Leaf,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import productData from "@/data/homeproduct.json";
import { useCart } from "@/context/CartContext";

// Type definitions for the new JSON structure
type Product = {
  id: number;
  name: string;
  image: string;
  images?: string[];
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
  benefits?: string[];
  certifications?: string[];
  nutritionInfo?: {
    [key: string]: string | number;
  };
  ingredients?: string[];
  subscriptionOptions?: {
    available: boolean;
    discounts: {
      monthly: number;
      quarterly: number;
      biannual: number;
    };
  };
  bundledOffers?: Array<{
    id: string;
    name: string;
    description: string;
    products: number[];
    originalPrice: number;
    bundlePrice: number;
    savings: number;
  }>;
  variants?: Array<{
    flavor: string;
    weight: string;
    price: number;
  }>;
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

// Extract products from the new JSON structure
const products = (productData as ProductData).products;

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedBundle, setSelectedBundle] = useState<string | null>(null);

  // Add state for selected flavor and weight
  const [selectedFlavor, setSelectedFlavor] = useState<string | undefined>(
    undefined
  );
  const [selectedWeight, setSelectedWeight] = useState<string | undefined>(
    undefined
  );
  const [selectedPrice, setSelectedPrice] = useState<number | undefined>(
    undefined
  );

  // Scroll to top when component loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Find product by name slug from URL
  const product = products.find((p) => {
    const productSlug = p.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    return productSlug === id;
  });

  // Extract unique flavors and weights from variants (array of objects)
  const variantFlavors = Array.from(
    new Set(
      Array.isArray(product?.variants)
        ? product.variants.map((v) => v.flavor)
        : []
    )
  );
  const variantWeights = Array.from(
    new Set(
      Array.isArray(product?.variants)
        ? product.variants.map((v) => v.weight)
        : []
    )
  );

  // Set default selected flavor/weight on mount or when product changes
  useEffect(() => {
    if (variantFlavors.length > 0) setSelectedFlavor(variantFlavors[0]);
    if (variantWeights.length > 0) setSelectedWeight(variantWeights[0]);
  }, [product?.id]);

  // Update price when flavor/weight changes
  useEffect(() => {
    if (Array.isArray(product?.variants)) {
      const match = product.variants.find(
        (v) => v.flavor === selectedFlavor && v.weight === selectedWeight
      );
      setSelectedPrice(match ? match.price : undefined);
    }
  }, [selectedFlavor, selectedWeight, product?.variants]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="font-heading font-bold text-2xl mb-4">
          Product Not Found
        </h1>
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(
      {
        ...product,
        id: product.id.toString(), // Convert to string for cart compatibility
      },
      quantity
    );
  };

  const handleBuyNow = () => {
    // Add to cart first
    addToCart(
      {
        ...product,
        id: product.id.toString(),
      },
      quantity
    );
    // Then navigate to checkout
    navigate('/checkout');
  };

  const features = [
    { icon: Truck, text: "Free shipping on orders over ₹1500" },
    { icon: Shield, text: "100% authentic products guarantee" },
    { icon: RotateCcw, text: "30-day return policy" },
  ];

  const getCertificationIcon = (cert: string) => {
    const certLower = cert.toLowerCase();
    if (certLower.includes("organic") || certLower.includes("natural"))
      return Leaf;
    if (certLower.includes("gmp") || certLower.includes("iso")) return Award;
    return CheckCircle;
  };

  // Default certifications for products that don't have specific ones
  const defaultCertifications = [
    "GMP Certified",
    "ISO 22000",
    "FSSAI Approved",
    "Quality Assured",
  ];

  // Get certifications - use product's certifications or default ones
  const displayCertifications =
    product.certifications && product.certifications.length > 0
      ? product.certifications
      : defaultCertifications;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Breadcrumb */}
        <nav className="mb-4 sm:mb-6">
          <div className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-gray-600">
            <Link
              to="/"
              className="hover:text-[#F9A245] transition-colors capitalize"
            >
              Home
            </Link>
            <span>/</span>
            <Link
              to={`/category/${product.categorySlug}`}
              className="hover:text-[#F9A245] transition-colors capitalize"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium truncate">
              {product.name}
            </span>
          </div>
        </nav>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 mb-8">
          <div className="space-y-4">
            {/* Product Images */}
            <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm">
              <img
                src={
                  product.images && product.images[selectedImageIndex]
                    ? product.images[selectedImageIndex]
                    : product.image
                }
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnail Gallery */}
            {product.images && product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      selectedImageIndex === index
                        ? "border-[#F9A245] ring-2 ring-[#F9A245]/20"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            {/* Product Info */}
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  {product.onSale && (
                    <Badge variant="destructive" className="text-xs">
                      Sale
                    </Badge>
                  )}
                  {product.featured && (
                    <Badge variant="secondary" className="text-xs">
                      Featured
                    </Badge>
                  )}
                </div>
                <h1 className="font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-gray-900 leading-tight">
                  {product.name}
                </h1>
              </div>

              {/* Rating and Reviews */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="text-sm font-medium text-gray-900 ml-1">
                    {product.rating}
                  </span>
                </div>
                <span className="text-sm text-gray-600">
                  ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-gray-900">
                    ₹{((selectedPrice || product.price) * quantity).toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xl text-gray-500 line-through">
                      ₹{(product.originalPrice * quantity).toLocaleString()}
                    </span>
                  )}
                  {product.originalPrice && (
                    <Badge variant="destructive" className="text-xs">
                      {Math.round(
                        ((product.originalPrice - product.price) /
                          product.originalPrice) *
                          100
                      )}
                      % OFF
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600">Inclusive of all taxes</p>
              </div>

              {/* Flavor and Weight Selectors - moved up before quantity */}
              {product.variants &&
                (variantFlavors.length > 0 || variantWeights.length > 0) && (
                  <div className="space-y-4 pt-2">
                    {variantFlavors.length > 0 && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          Flavor
                        </label>
                        <Select
                          value={selectedFlavor}
                          onValueChange={setSelectedFlavor}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select flavor" />
                          </SelectTrigger>
                          <SelectContent>
                            {variantFlavors.map((flavor) => (
                              <SelectItem key={flavor} value={flavor}>
                                {flavor}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {variantWeights.length > 0 && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">
                          Weight
                        </label>
                        <Select
                          value={selectedWeight}
                          onValueChange={setSelectedWeight}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select weight" />
                          </SelectTrigger>
                          <SelectContent>
                            {variantWeights.map((weight) => (
                              <SelectItem key={weight} value={weight}>
                                {weight}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>
                )}

              {/* Quantity and Add to Cart */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-4">
                  <label className="text-sm font-medium text-gray-700">
                    Quantity:
                  </label>
                  <div className="flex items-center border border-gray-300 rounded-md">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 hover:bg-gray-50 transition-colors"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 border-x border-gray-300">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 hover:bg-gray-50 transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    size="lg"
                    className="flex-1 bg-[#F9A245] hover:bg-[#F9A245]/90 text-white"
                    onClick={handleAddToCart}
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    Add to Cart
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="flex-1 border-[#F9A245] text-[#F9A245] hover:bg-[#F9A245] hover:text-white"
                    onClick={handleBuyNow}
                  >
                    Buy Now
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Heart className="w-4 h-4 mr-2" />
                    Wishlist
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-3 pt-4 border-t border-gray-200">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <div key={index} className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#F9A245]" />
                      <span className="text-sm text-gray-700">
                        {feature.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="benefits">Benefits</TabsTrigger>
            <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
          </TabsList>

          <TabsContent value="description" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <p className="text-gray-700 leading-relaxed">
                  {product.description ||
                    "This premium product is carefully crafted to meet the highest quality standards. Experience the perfect blend of taste, nutrition, and wellness in every serving."}
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="benefits" className="mt-6">
            <Card>
              <CardContent className="p-6">
                {product.benefits && product.benefits.length > 0 ? (
                  <ul className="space-y-2">
                    {product.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-700">
                    This product offers numerous health benefits and is designed
                    to support your wellness journey.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ingredients" className="mt-6">
            <Card>
              <CardContent className="p-6">
                {product.ingredients && product.ingredients.length > 0 ? (
                  <div className="space-y-2">
                    <h3 className="font-semibold text-gray-900 mb-3">
                      Ingredients:
                    </h3>
                    <p className="text-gray-700">
                      {product.ingredients.join(", ")}
                    </p>
                  </div>
                ) : (
                  <p className="text-gray-700">
                    Made with premium, carefully selected ingredients to ensure
                    quality and effectiveness.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="nutrition" className="mt-6">
            <Card>
              <CardContent className="p-6">
                {product.nutritionInfo ? (
                  <div className="space-y-4">
                    <h3 className="font-semibold text-gray-900 mb-3">
                      Nutrition Information:
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(product.nutritionInfo).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="flex justify-between py-2 border-b border-gray-100"
                          >
                            <span className="text-gray-600 capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}:
                            </span>
                            <span className="font-medium text-gray-900">
                              {value}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-700">
                    Detailed nutrition information is available on the product
                    packaging.
                  </p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Certifications */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Certifications & Quality Assurance
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {displayCertifications.map((cert, index) => {
              const Icon = getCertificationIcon(cert);
              return (
                <div
                  key={index}
                  className="flex flex-col items-center p-4 bg-white rounded-lg shadow-sm border border-gray-200"
                >
                  <Icon className="w-8 h-8 text-[#F9A245] mb-2" />
                  <span className="text-sm font-medium text-gray-900 text-center">
                    {cert}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
