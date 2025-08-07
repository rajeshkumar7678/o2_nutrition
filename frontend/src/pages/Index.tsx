import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import productData from "@/data/homeproduct.json";
import categories from "@/data/categories.json";
import slidesData from "@/data/slide.json"; // Updated to use single JSON file

import skeletonOverlay from "@/assets/hv.png";
import { ChevronLeft, ChevronRight } from "lucide-react";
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

// Extract products from the new JSON structure
const products = (productData as ProductData).products;

type Category = {
  id: number;
  name: string;
  slug: string;
  image: string;
  count: number;
};

type HeroSlide = {
  id: number;
  image: string;
  badge: string;
  heading: string;
  description: string;
  primaryButtonText: string;
};

const useCarousel = (items: any[], visibleCount: number) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);

  const next = React.useCallback(() => {
    setCurrentIndex(
      (prev) => (prev + 1) % Math.max(1, items.length - visibleCount + 1)
    );
  }, [items.length, visibleCount]);

  const prev = React.useCallback(() => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, items.length - visibleCount) : prev - 1
    );
  }, [items.length, visibleCount]);

  const pauseAutoPlay = React.useCallback(() => setIsPaused(true), []);
  const resumeAutoPlay = React.useCallback(() => setIsPaused(false), []);

  const visible = items.slice(currentIndex, currentIndex + visibleCount);

  return {
    visible,
    next,
    prev,
    isPaused,
    pauseAutoPlay,
    resumeAutoPlay,
    currentIndex,
  };
};

const SvgIcon = ({
  children,
  size = 24,
}: {
  children: React.ReactNode;
  size?: number;
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const StarRating = ({
  rating,
  size = 14,
  color = "#F9A245",
  emptyColor = "#D1D5DB",
}: {
  rating: number;
  size?: number;
  color?: string;
  emptyColor?: string;
}) => (
  <div className="flex items-center">
    {[...Array(5)].map((_, i) => (
      <div
        key={i}
        className="relative"
        style={{ width: `${size}px`, height: `${size}px` }}
      >
        <div
          className="absolute"
          style={{
            color: emptyColor,
            fontSize: `${size}px`,
            lineHeight: 1,
          }}
        >
          ★
        </div>
        {i < rating && (
          <div
            className="absolute overflow-hidden"
            style={{
              width: i + 1 <= rating ? "100%" : `${(rating - i) * 100}%`,
              color: color,
              fontSize: `${size}px`,
              lineHeight: 1,
            }}
          >
            ★
          </div>
        )}
      </div>
    ))}
  </div>
);

const Index: React.FC = () => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [isDesktop, setIsDesktop] = React.useState(false);
  const [bestSellerAutoSlide, setBestSellerAutoSlide] = React.useState(true);
  const [expertAutoSlide, setExpertAutoSlide] = React.useState(true);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  React.useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Dynamic product filtering functions
  const getFeaturedProducts = () =>
    products.filter((product) => product.featured);
  const getTrendingProducts = () =>
    products.filter((product) => product.trending);
  const getProductsByCategory = (categorySlug: string) =>
    products.filter((product) => product.categorySlug === categorySlug);
  const getBestSellerProducts = () => {
    // Mix featured and high-rated products from different categories
    const featured = getFeaturedProducts();
    const highRated = products.filter((product) => product.rating >= 4.5);
    const mixed = [...new Set([...featured, ...highRated])]; // Remove duplicates
    return mixed.slice(0, 12); // Limit to 12 products
  };
  const getExpertProducts = () => {
    // Mix trending and featured products from different categories
    const trending = getTrendingProducts();
    const featured = getFeaturedProducts();
    const mixed = [...new Set([...trending, ...featured])]; // Remove duplicates
    return mixed.slice(0, 8); // Limit to 8 products
  };

  const visibleCount = isDesktop ? 4 : 2;
  const bestSellerCarousel = useCarousel(getBestSellerProducts(), visibleCount);
  const expertCarousel = useCarousel(getExpertProducts(), isDesktop ? 2 : 1);
  const slides = isDesktop ? slidesData.desktop : slidesData.mobile; // Updated to use single JSON file

  const handleAddToCart = (product: Product) => {
    addToCart(
      {
        id: String(product.id),
        name: product.name,
        price: product.price,
        image: product.image,
      },
      1
    );
  };

  const handleProductClick = (product: Product) => {
    // Create SEO-friendly URL slug from product name
    const productSlug = product.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    navigate(`/product/${productSlug}`);
  };

  const features = [
    {
      icon: (
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      ),
      title: "Goal Achievement",
      description: "Reach your fitness goals faster",
      color: "from-[#F9A245] to-[#FEB47B]",
      iconBg: "bg-[#40B75D]",
    },
    {
      icon: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
      title: "Health & Wellness",
      description: "Support your overall health",
      color: "from-[#F9A245] to-[#FEB47B]",
      iconBg: "bg-[#40B75D]",
    },
    {
      icon: (
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      ),
      title: "Premium Quality",
      description: "Science-backed formulas",
      color: "from-[#F9A245] to-[#FEB47B]",
      iconBg: "bg-[#40B75D]",
    },
    {
      icon: (
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      ),
      title: "Customer Support",
      description: "Dedicated assistance",
      color: "from-[#F9A245] to-[#FEB47B]",
      iconBg: "bg-[#40B75D]",
    },
  ];

  React.useEffect(() => {
    const timer = setInterval(
      () => setCurrentSlide((prev) => (prev + 1) % slides.length),
      5000
    );
    return () => clearInterval(timer);
  }, [slides.length]);

  React.useEffect(() => {
    if (!bestSellerAutoSlide || bestSellerCarousel.isPaused) return;
    console.log("Best Sellers auto-play started");
    const timer = setInterval(() => {
      console.log("Best Sellers auto-play triggered");
      bestSellerCarousel.next();
    }, 6000);
    return () => {
      console.log("Best Sellers auto-play stopped");
      clearInterval(timer);
    };
  }, [
    bestSellerAutoSlide,
    bestSellerCarousel.isPaused,
    bestSellerCarousel.next,
  ]);

  React.useEffect(() => {
    if (!expertAutoSlide || expertCarousel.isPaused) return;
    console.log("Expert carousel auto-play started");
    const timer = setInterval(() => {
      console.log("Expert carousel auto-play triggered");
      expertCarousel.next();
    }, 8000);
    return () => {
      console.log("Expert carousel auto-play stopped");
      clearInterval(timer);
    };
  }, [expertAutoSlide, expertCarousel.isPaused, expertCarousel.next]);

  const SectionTitle = ({
    primary,
    secondary,
  }: {
    primary: string;
    secondary: string;
  }) => {
    return (
      <div className="text-center space-y-2 sm:space-y-4 mb-8 sm:mb-12 lg:mb-14">
        <h2 className="font-bold text-gray-900 tracking-tight leading-tight text-3xl sm:text-4xl lg:text-[40px]">
          {primary} <span className="text-[#F9A245]">{secondary}</span>
        </h2>
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-b from-[#fff9f2] to-[#f8fafc] overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[65vh] max-h-[700px] min-h-[400px] sm:h-[70vh] md:h-[95vh] lg:h-[600px] w-full">
        <div className="relative w-full h-full overflow-hidden">
          {slides.map((slide, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                i === currentSlide
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <div
                className="relative w-full h-full bg-cover bg-center flex items-end md:items-center animate-fade-in"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80 md:bg-gradient-to-r md:from-black/60 md:via-black/30 md:to-transparent" />

                {/* Content */}
                <div className="relative w-full mx-auto px-4 sm:px-6 lg:px-10 lg:pl-20 text-white pb-[50px] sm:pb-12 md:pb-16 lg:pb-20">
                  <div className="max-w-2xl space-y-3 sm:space-y-4 md:space-y-6 text-center md:text-left animate-slide-up">
                    {/* Badge */}
                    <span className="hidden md:inline-block bg-[#41B75D] text-white text-[11px] sm:text-xs font-semibold px-3 py-1 rounded-md tracking-wide uppercase shadow-md animate-fade-in-slow">
                      {slide.badge}
                    </span>

                    {/* Heading */}
                    <h1 className="font-bold text-2xl sm:text-4xl md:text-4xl lg:text-5xl leading-snug tracking-tight drop-shadow-2xl animate-fade-in-slow">
                      {slide.heading}
                    </h1>

                    {/* Description */}
                    {isDesktop && (
                      <p className="text-sm sm:text-base md:text-lg font-medium text-white/90 leading-relaxed max-w-lg animate-fade-in-slow">
                        {slide.description}
                      </p>
                    )}

                    {/* CTA B utton */}
                    <button className="bg-[#F9A245] hover:bg-[#FEB47B] text-white font-semibold text-xs sm:text-sm py-1.5 px-4 sm:py-3 sm:px-6 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-[#F9A245] hover:border-[#FEB47B] inline-flex items-center gap-2 animate-fade-in-slow mb-4 sm:mb-0">
                      {slide.primaryButtonText}
                      <SvgIcon size={18}>
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </SvgIcon>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Dot Indicators */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2 z-10">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === currentSlide ? "bg-[#F9A245] w-6" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-2 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {[
            {
              icon: (
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              ),
              title: "Free Shipping",
              desc: "On orders over $50",
            },
            {
              icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
              title: "Secure Checkout",
              desc: "100% protected",
            },
            {
              icon: (
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 7a4 4 0 100 8 4 4 0 000-8z" />
              ),
              title: "Expert Support",
              desc: "Available 24/7",
            },
            {
              icon: (
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              ),
              title: "Top Quality",
              desc: "Premium products",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-start space-x-3 p-2 sm:p-4 rounded-xl bg-white border border-gray-200 hover:border-[#41B75D] transition-all duration-300 hover:shadow-md group transform hover:-translate-y-0.5"
            >
              <div className="p-2 rounded-lg text-[#41B75D] group-hover:bg-[#41B75D] group-hover:text-white transition-colors duration-300">
                <div className="w-6 h-6 sm:w-7 sm:h-7">
                  <SvgIcon size={24}>{item.icon}</SvgIcon>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm sm:text-base text-gray-900 group-hover:text-[#41B75D] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="w-full px-2 sm:px-4 lg:px-8 py-8 sm:py-10 lg:py-12 bg-gradient-to-br from-white via-gray-50 to-white backdrop-blur-sm rounded-t-3xl -mt-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionTitle primary="BEST" secondary="SELLERS" />

          <div className="relative">
            {/* Right Navigation Button */}
            <button
              onClick={() => {
                bestSellerCarousel.next();
                bestSellerCarousel.pauseAutoPlay();
                setTimeout(() => bestSellerCarousel.resumeAutoPlay(), 3000);
              }}
              className="absolute -right-1 sm:-right-3 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow-lg p-2 hover:bg-[#F9A245] hover:text-white transition-colors border border-gray-200"
            >
              <ChevronRight size={20} />
            </button>

            {/* Carousel Container */}
            <div className="overflow-hidden px-1 sm:px-2">
              <div className="flex transition-transform duration-1000 ease-in-out">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 w-full">
                  {bestSellerCarousel.visible.map((product) => (
                    <div
                      key={product.id}
                      className="group h-full rounded-xl shadow-md hover:shadow-xl border border-[#fcd8ae] hover:border-[#F9A245]/70 transition-all duration-300 hover:-translate-y-2 overflow-hidden bg-gradient-to-br from-white to-gray-50"
                    >
                      <div className="p-0 h-full flex flex-col">
                        {/* Product Image */}
                        <div
                          className="aspect-square bg-gray-50 overflow-hidden flex items-center justify-center relative cursor-pointer"
                          onClick={() => handleProductClick(product)}
                        >
                          <img
                            src={`${product.image}?w=1024&h=1024&fit=crop`}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="p-3 space-y-3 flex-grow">
                          <span
                            className="text-sm font-medium text-gray-800 leading-snug line-clamp-2 group-hover:text-[#F9A245] transition-colors cursor-pointer"
                            onClick={() => handleProductClick(product)}
                          >
                            {product.name}
                          </span>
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
                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-gray-900">
                              ₹{product.price.toLocaleString()}
                            </span>
                            {product.originalPrice && (
                              <span className="text-sm text-gray-500 line-through">
                                ₹{product.originalPrice.toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Add to Cart Button */}
                        <div className="p-3 pt-0">
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="w-full bg-[#F9A245] hover:bg-[#FEB47B] text-white font-semibold text-sm rounded-lg h-10 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 shadow-md"
                          >
                            ADD TO CART
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Goal */}
      <section className="w-full px-2 sm:px-4 lg:px-8 py-6 sm:py-10 lg:py-12 bg-gradient-to-br from-[#fff9f2] to-[#f0f4f8]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle primary="SHOP BY" secondary="GOAL" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((category) => (
              <div
                key={category.id}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-[#f2f2f2]"
              >
                {/* Image Wrapper */}
                <div className="aspect-[4/5] bg-gray-100 overflow-hidden relative">
                  {/* Main Image (NO blur/scale on hover) */}
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />

                  {/* Hover Gradient Overlay */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#facc15]/70 via-[#f97316]/70 to-[#ec4899]/70 z-10 mix-blend-multiply pointer-events-none" />

                  {/* Text Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex flex-col justify-end p-5 z-20">
                    <div className="text-white">
                      <h3 className="font-bold text-lg sm:text-xl lg:text-2xl mb-1 transition-all duration-300 group-hover:text-[#F9A245] group-hover:-translate-y-1">
                        {category.name}
                      </h3>
                      <p className="text-sm sm:text-base text-white/80 font-medium">
                        {category.count} products
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Loved by Experts */}
      <section className="w-full px-3 sm:px-6 lg:px-8 py-10 bg-gradient-to-br from-gray-50 via-white to-gray-50 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionTitle primary="LOVED BY" secondary="EXPERTS" />

          <div className="relative overflow-hidden px-1 sm:px-2">
            {/* Right Navigation Button */}
            <button
              onClick={() => {
                expertCarousel.next();
                expertCarousel.pauseAutoPlay();
                setTimeout(() => expertCarousel.resumeAutoPlay(), 3000);
              }}
              className="absolute -right-1 sm:-right-3 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow-lg p-2 hover:bg-[#F9A245] hover:text-white transition-colors border border-gray-200"
            >
              <ChevronRight size={20} />
            </button>

            {/* Carousel */}
            <div className="overflow-hidden">
              <div className="flex transition-transform duration-1000 ease-in-out">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full">
                  {expertCarousel.visible.map((product) => (
                    <div
                      key={product.id}
                      className="group border-2 border-[#fcd8ae] rounded-xl bg-gradient-to-br from-white to-gray-50 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden cursor-pointer"
                      onClick={() => handleProductClick(product)}
                    >
                      <div className="md:flex h-full">
                        {/* Image Section */}
                        <div className="md:w-1/2">
                          <div className="aspect-square bg-gray-50 flex items-center justify-center relative">
                            <img
                              src={`${product.image}?w=1024&h=1024&fit=crop`}
                              alt={product.name}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        </div>

                        {/* Content Section */}
                        <div className="md:w-1/2 p-4 sm:p-6 flex flex-col justify-center space-y-3 sm:space-y-4">
                          <h3 className="font-bold text-lg sm:text-xl group-hover:text-[#F9A245] transition-colors">
                            {product.name}
                          </h3>
                          <div className="flex items-center space-x-2 mb-3">
                            <StarRating
                              rating={product.rating}
                              size={18}
                              color="#F9A245"
                              emptyColor="#D1D5DB"
                            />
                            <span className="text-sm text-gray-500">
                              ({product.reviews} reviews)
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-2xl text-gray-900">
                                ₹{product.price.toLocaleString()}
                              </span>
                              {product.originalPrice && (
                                <span className="text-lg text-gray-500 line-through">
                                  ₹{product.originalPrice.toLocaleString()}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Add to Cart Button */}
                          <div className="mt-4">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAddToCart(product);
                              }}
                              className="w-full bg-[#F9A245] hover:bg-[#FEB47B] text-white font-semibold text-sm rounded-lg h-10 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 shadow-md"
                            >
                              ADD TO CART
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-[#fff7ed] via-[#f9fafb] to-[#f3f4f6] relative overflow-hidden">
        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#fff7ed] via-[#f9fafb] to-[#f3f4f6]" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#F9A245]/8 via-transparent to-[#FEEBCB]/12" />
        <div className="absolute top-0 left-0 w-[25rem] h-[25rem] bg-gradient-radial from-[#F9A245]/15 to-transparent blur-3xl animate-float-slow" />
        <div className="absolute bottom-0 right-0 w-[25rem] h-[25rem] bg-gradient-radial from-[#FEEBCB]/20 to-transparent blur-3xl animate-float-slow-delayed" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[20rem] h-[20rem] bg-gradient-radial from-[#E86A12]/10 to-transparent blur-2xl animate-pulse" />

        {/* Enhanced Floating Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-[#F9A245]/30 to-[#E86A12]/20 animate-float shadow-lg"
              style={{
                width: `${Math.random() * 8 + 4}px`,
                height: `${Math.random() * 8 + 4}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 15 + 8}s`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Enhanced Heading */}
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <h2 className="font-bold text-gray-900 leading-tight tracking-tight mb-4 text-3xl sm:text-4xl lg:text-[40px]">
              <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-gray-800 to-gray-900">
                WHY CHOOSE{" "}
              </span>
              <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#F9A245] to-[#E86A12] drop-shadow-sm">
                02 NUTRITION
              </span>
            </h2>
          </div>

          {/* Beautiful Mobile-First 2x2 Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
            {[
              {
                title: "Pharmaceutical Grade",
                desc: "Rigorous testing ensures uncompromising purity and potency in every product.",
                bg: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                gradient: "from-blue-500/20 to-indigo-600/20",
                iconBg: "bg-blue-500/20",
                icon: (
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                ),
              },
              {
                title: "Clinical Research",
                desc: "Backed by peer-reviewed studies from leading research institutions.",
                bg: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                gradient: "from-emerald-500/20 to-teal-600/20",
                iconBg: "bg-emerald-500/20",
                icon: (
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19.428 15.341A8 8 0 118.659 4.572a8.002 8.002 0 0110.77 10.77z"
                    />
                  </svg>
                ),
              },
              {
                title: "Ethically Sourced",
                desc: "Sustainably harvested ingredients free from artificial compounds.",
                bg: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                gradient: "from-rose-500/20 to-pink-600/20",
                iconBg: "bg-rose-500/20",
                icon: (
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ),
              },
              {
                title: "Elite Endorsed",
                desc: "Trusted by Olympic athletes and world-class professionals globally.",
                bg: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                gradient: "from-amber-500/20 to-orange-600/20",
                iconBg: "bg-amber-500/20",
                icon: (
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                    />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-xl lg:rounded-2xl backdrop-blur-sm border border-white/40 shadow-lg hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 hover:scale-105"
              >
                {/* Enhanced Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
                  style={{ backgroundImage: `url(${item.bg})` }}
                />

                {/* Multi-layered Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-black/40 group-hover:from-black/75 group-hover:via-black/50 group-hover:to-black/30 transition-all duration-700" />

                {/* Dynamic Accent Glow */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-60 transition-all duration-700`}
                />

                {/* Animated Border Glow */}
                <div className="absolute inset-0 rounded-xl lg:rounded-2xl border-2 border-transparent group-hover:border-[#F9A245]/40 transition-all duration-700 group-hover:shadow-[0_0_20px_rgba(249,162,69,0.3)]" />

                {/* Content Container */}
                <div className="relative z-10 p-3 sm:p-4 lg:p-6 text-center flex flex-col items-center justify-center min-h-[160px] sm:min-h-[200px] lg:min-h-[280px] space-y-2 sm:space-y-3 lg:space-y-4">
                  {/* Enhanced Icon with Glow Effect */}
                  <div
                    className={`p-2 sm:p-3 lg:p-4 rounded-lg lg:rounded-xl ${item.iconBg} backdrop-blur-md group-hover:bg-white/30 transition-all duration-500 group-hover:scale-110 shadow-lg border border-white/30 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]`}
                  >
                    <div className="text-white group-hover:text-[#F9A245] transition-all duration-300 drop-shadow-lg">
                      {item.icon}
                    </div>
                  </div>

                  {/* Enhanced Title */}
                  <h3 className="text-sm sm:text-base lg:text-xl font-bold text-white group-hover:text-[#F9A245] transition-all duration-300 leading-tight drop-shadow-lg">
                    {item.title}
                  </h3>

                  {/* Enhanced Description */}
                  <p className="text-xs sm:text-sm lg:text-base text-white/90 leading-relaxed group-hover:text-white transition-all duration-300 font-light drop-shadow-md">
                    {item.desc}
                  </p>
                </div>

                {/* Shimmer Effect on Hover */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none" />

                {/* Enhanced Corner Accents */}
                <div className="absolute top-0 left-0 w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6 border-t-2 border-l-2 border-[#F9A245]/50 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-tl-xl" />
                <div className="absolute bottom-0 right-0 w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6 border-b-2 border-r-2 border-[#F9A245]/50 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-br-xl" />

                {/* Pulsing Dot Indicator */}
                <div className="absolute top-2 right-2 w-2 h-2 bg-[#F9A245] rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 animate-pulse" />
              </div>
            ))}
          </div>

          {/* Enhanced Bottom CTA Section */}
          <div className="text-center mt-12 sm:mt-16">
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#F9A245]/10 to-[#E86A12]/10 rounded-full border border-[#F9A245]/20 backdrop-blur-sm">
              <div className="w-2 h-2 bg-[#F9A245] rounded-full animate-pulse" />
              <span className="text-sm font-medium text-gray-700">
                Trusted by 10,000+ professionals worldwide
              </span>
              <div className="w-2 h-2 bg-[#E86A12] rounded-full animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-2 sm:px-6 lg:px-8 pt-10 pb-14 lg:pb-24 bg-gradient-to-br from-[#fff9f2] to-[#f0f4f8]">
        <div className="max-w-7xl mx-auto">
          <div className="relative w-full min-h-[320px] sm:h-96 lg:h-[40rem] overflow-hidden rounded-xl shadow-xl group">
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop)",
              }}
            />

            {/* Gradient Overlay */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)",
              }}
            />

            {/* Content */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white px-4 w-full flex justify-center">
              <div className="text-center max-w-2xl space-y-4">
                <h3 className="font-extrabold text-2xl sm:text-3xl lg:text-5xl tracking-tight group-hover:text-[#F9A245] transition-colors duration-300">
                  FUEL YOUR PASSION
                </h3>
                <p className="font-medium text-sm sm:text-base lg:text-lg opacity-90 leading-snug sm:leading-normal">
                  Elevate your fitness journey with goal-based supplement
                  bundles. Whether you're bulking, shredding, or staying fit —
                  we’ve got your back.
                </p>
                <p className="hidden lg:block text-sm lg:text-base text-white/90">
                  Shop by goal and discover tailored nutritional solutions
                  trusted by athletes across the globe. Quality. Power. Results.
                </p>
                <button className="bg-[#F9A245] hover:bg-[#FEB47B] text-white text-xs sm:text-sm font-semibold py-2 px-6 rounded-full transition-all duration-300 hover:scale-105 shadow-md inline-flex items-center gap-2 group-hover:shadow-[0_4px_14px_rgba(249,162,69,0.5)] mt-2">
                  EXPLORE NOW
                  <SvgIcon size={18}>
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </SvgIcon>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
