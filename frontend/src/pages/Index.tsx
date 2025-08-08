import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { productApi, Product as ApiProduct } from "@/services/api";
import categories from "@/data/categories.json";
import slidesData from "@/data/slide.json";
import productData from "@/data/homeproduct.json";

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

// Products will be loaded from API

const Index: React.FC = () => {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [isDesktop, setIsDesktop] = React.useState(false);
  const [bestSellerAutoSlide, setBestSellerAutoSlide] = React.useState(true);
  const [expertAutoSlide, setExpertAutoSlide] = React.useState(true);
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Load products from API
  useEffect(() => {
    const loadProducts = async () => {
      try {
        console.log('Loading products from API...');
        const response = await productApi.getProducts({ limit: 50 });
        console.log('API response:', response);
        if (response.success) {
          setProducts(response.data);
          console.log('Products loaded:', response.data.length);
        } else {
          console.log('API failed, using fallback data');
          setProducts((productData as any).products || []);
        }
      } catch (error) {
        console.error('Failed to load products, using fallback:', error);
        setProducts((productData as any).products || []);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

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
    const highRated = products.filter((product) => (product.rating || 0) >= 4.5);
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
  const slides = isDesktop ? slidesData.desktop : slidesData.mobile;

  const handleAddToCart = (product: ApiProduct) => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      1
    );
  };

  const handleProductClick = (product: ApiProduct) => {
    navigate(`/product/${product.id}`);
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

  // Show loading state
  if (loading) {
    return (
      <div className="bg-gradient-to-b from-[#fff9f2] to-[#f8fafc] overflow-x-hidden min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#F9A246] mb-4"></div>
          <p className="text-gray-600 font-medium">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-[#fff9f2] to-[#f8fafc] overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-[750px] w-full">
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
              desc: "On orders over ₹600",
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
              className="flex items-start space-x-3 p-4 sm:p-6 rounded-2xl bg-white border border-gray-200 
                   hover:bg-[#41B75D] hover:border-[#41B75D] transition-all duration-300 
                   hover:shadow-lg transform hover:-translate-y-1 group"
            >
              <div
                className="p-2 rounded-lg text-black group-hover:text-white 
                     transition-colors duration-300"
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7">
                  <SvgIcon size={24}>{item.icon}</SvgIcon>
                </div>
              </div>
              <div className="flex-1">
                <h3
                  className="font-semibold text-sm sm:text-base text-gray-900 
                       group-hover:text-white transition-colors"
                >
                  {item.title}
                </h3>
                <p
                  className="text-xs sm:text-sm text-gray-500 
                       group-hover:text-white/80 transition-colors"
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section
        className="w-full py-8 sm:py-10 lg:py-12 bg-gradient-to-br from-white via-gray-50 to-white backdrop-blur-sm rounded-t-3xl -mt-6 relative z-10"
        style={{
          paddingLeft: "clamp(1rem, 4vw, 4rem)",
          paddingRight: "clamp(1rem, 4vw, 4rem)",
        }}
      >
        <div className="mx-auto max-w-screen-2xl">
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

            {/* Carousel */}
            <div className="overflow-hidden">
              <div className="flex transition-transform duration-1000 ease-in-out">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                  {bestSellerCarousel.visible.map((product) => (
                    <div
                      key={product.id}
                      className="group min-h-[360px] rounded-xl shadow-md hover:shadow-xl border border-[#fcd8ae] hover:border-[#F9A245]/70 transition-all duration-500 hover:-translate-y-2 overflow-hidden bg-gradient-to-br from-white to-gray-50 transform-gpu will-change-transform"
                    >
                      <div className="p-0 h-full flex flex-col">
                        {/* Image */}
                        <div
                          className="aspect-square bg-gray-50 overflow-hidden flex items-center justify-center relative cursor-pointer"
                          onClick={() => handleProductClick(product)}
                        >
                          <img
                            src={`${product.image}?w=1024&h=1024&fit=crop`}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)]"
                          />
                        </div>

                        {/* Info */}
                        <div className="p-4 space-y-3 flex-grow">
                          <span
                            className="text-base sm:text-lg font-medium text-gray-800 leading-snug line-clamp-2 group-hover:text-[#F9A245] transition-colors cursor-pointer"
                            onClick={() => handleProductClick(product)}
                          >
                            {product.name}
                          </span>
                          <div className="flex items-center space-x-2">
                            <StarRating
                              rating={product.rating || 0}
                              size={16}
                              color="#F9A245"
                              emptyColor="#D1D5DB"
                            />
                            <span className="text-sm text-gray-500">
                              ({product.reviews || 0})
                            </span>
                          </div>
                          <div className="flex items-center space-x-3">
                            <span className="text-xl font-bold text-gray-900">
                              ₹{product.price.toLocaleString()}
                            </span>
                            {product.originalPrice && (
                              <span className="text-base text-gray-500 line-through">
                                ₹{product.originalPrice.toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Button */}
                        <div className="p-4 pt-0">
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="w-full text-sm sm:text-base font-semibold h-11 rounded-lg border border-[#F9A245] bg-[#F9A245] text-white transition-all duration-300 ease-in-out hover:bg-transparent hover:text-gray-800"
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
      <section
        className="w-full py-8 sm:py-10 lg:py-12 bg-gradient-to-br from-[#fff9f2] to-[#f0f4f8] relative overflow-hidden"
        style={{
          paddingLeft: "clamp(1rem, 4vw, 4rem)",
          paddingRight: "clamp(1rem, 4vw, 4rem)",
        }}
      >
        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#fff9f2] via-[#f9fafb] to-[#f0f4f8]" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#F9A245]/20 via-transparent to-[#FEEBCB]/20" />
        <div className="absolute top-0 left-0 w-[25rem] h-[25rem] bg-gradient-radial from-[#F9A245]/25 to-transparent blur-2xl animate-float-slow" />
        <div className="absolute bottom-0 right-0 w-[25rem] h-[25rem] bg-gradient-radial from-[#FEEBCB]/25 to-transparent blur-2xl animate-float-slow-delayed" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[20rem] h-[20rem] bg-gradient-radial from-[#E86A12]/20 to-transparent blur-2xl animate-pulse" />

        {/* Enhanced Floating Particles */}
        <div className="absolute inset-0 overflow-hidden z-0">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-[#F9A245]/40 to-[#E86A12]/30 animate-float shadow-lg"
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

        <div className="mx-auto max-w-screen-2xl relative z-10">
          <div className="text-center space-y-2 sm:space-y-4 mb-8 sm:mb-12 lg:mb-14">
            <h2 className="font-bold text-gray-900 tracking-tight leading-tight text-3xl sm:text-4xl lg:text-[40px]">
              SHOP BY <span className="text-[#F9A245]">GOAL</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-[clamp(0.75rem,2vw,1.5rem)]">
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex flex-col justify-end p-[clamp(1rem,3vw,1.25rem)] z-20">
                    <div className="text-white">
                      <h3 className="font-bold text-[clamp(1rem,2.5vw,1.5rem)] mb-1 transition-all duration-300 group-hover:text-[#F9A245] group-hover:-translate-y-1">
                        {category.name}
                      </h3>
                      <p className="text-[clamp(0.875rem,2vw,1rem)] text-white/80 font-medium">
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
      <section
        className="w-full py-8 sm:py-10 lg:py-12 bg-gradient-to-br from-gray-50 via-white to-gray-50 backdrop-blur-sm relative z-10"
        style={{
          paddingLeft: "clamp(1rem, 4vw, 4rem)",
          paddingRight: "clamp(1rem, 4vw, 4rem)",
        }}
      >
        <div className="mx-auto max-w-screen-2xl">
          <div className="text-center space-y-2 sm:space-y-4 mb-8 sm:mb-12 lg:mb-14">
            <h2 className="font-bold text-gray-900 tracking-tight leading-tight text-3xl sm:text-4xl lg:text-[40px]">
              LOVED BY <span className="text-[#F9A245]">EXPERTS</span>
            </h2>
          </div>

          {/* Carousel Container */}
          <div className="relative overflow-hidden">
            {/* Right Navigation Button - FIXED */}
            <button
              onClick={() => {
                expertCarousel.next();
                expertCarousel.pauseAutoPlay();
                setTimeout(() => expertCarousel.resumeAutoPlay(), 3000);
              }}
              className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-10 
                   bg-white rounded-full shadow-md p-2 border border-gray-200 
                   hover:bg-[#F9A245] hover:text-white transition-colors"
            >
              <ChevronRight size={20} />
            </button>

            {/* Carousel Slides */}
            <div className="overflow-hidden">
              <div className="flex transition-transform duration-1000 ease-in-out">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 w-full">
                  {expertCarousel.visible.map((product) => (
                    <div
                      key={product.id}
                      className="group border-2 border-[#fcd8ae] rounded-xl 
                           bg-white shadow-lg hover:shadow-xl transition-all 
                           duration-300 overflow-hidden"
                      onClick={() => handleProductClick(product)}
                    >
                      <div className="md:flex h-full">
                        {/* Image */}
                        <div className="md:w-1/2">
                          <div
                            className="aspect-square bg-gray-100 flex items-center 
                                    justify-center overflow-hidden rounded-l-xl"
                          >
                            <img
                              src={`${product.image}?w=1024&h=1024&fit=crop`}
                              alt={product.name}
                              className="w-full h-full object-cover transition-transform 
                                   duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                        </div>

                        {/* Content */}
                        <div
                          className="md:w-1/2 p-5 sm:p-6 md:p-8 flex flex-col 
                                  justify-center space-y-4"
                        >
                          <h3
                            className="font-semibold text-xl sm:text-2xl text-gray-900 
                                   group-hover:text-[#F9A245] transition-colors leading-snug"
                          >
                            {product.name}
                          </h3>

                          <div className="flex items-center space-x-2">
                            <StarRating
                              rating={product.rating || 0}
                              size={18}
                              color="#F9A245"
                              emptyColor="#D1D5DB"
                            />
                            <span className="text-sm sm:text-base text-gray-500">
                              ({product.reviews || 0} reviews)
                            </span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold text-gray-900">
                              ₹{product.price.toLocaleString()}
                            </span>
                            {product.originalPrice && (
                              <span className="text-lg text-gray-500 line-through">
                                ₹{product.originalPrice.toLocaleString()}
                              </span>
                            )}
                          </div>

                          {/* Add to Cart */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToCart(product);
                            }}
                            className="mt-2 w-full bg-[#F9A245] hover:bg-[#FEB47B] 
                                 text-white font-semibold text-base rounded-lg 
                                 h-11 transition-all duration-300 hover:scale-[1.02] 
                                 flex items-center justify-center gap-2 shadow-md"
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

      <section
        className="w-full py-8 sm:py-10 lg:py-12 bg-gradient-to-br from-[#fff7ed] via-[#f9fafb] to-[#f3f4f6] relative overflow-hidden"
        style={{
          paddingLeft: "clamp(1rem, 4vw, 4rem)",
          paddingRight: "clamp(1rem, 4vw, 4rem)",
        }}
      >
        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#fff7ed] via-[#f9fafb] to-[#f3f4f6]" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#F9A245]/20 via-transparent to-[#FEEBCB]/20" />
        <div className="absolute top-0 left-0 w-[25rem] h-[25rem] bg-gradient-radial from-[#F9A245]/25 to-transparent blur-2xl animate-float-slow" />
        <div className="absolute bottom-0 right-0 w-[25rem] h-[25rem] bg-gradient-radial from-[#FEEBCB]/25 to-transparent blur-2xl animate-float-slow-delayed" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[20rem] h-[20rem] bg-gradient-radial from-[#E86A12]/20 to-transparent blur-2xl animate-pulse" />

        {/* Enhanced Floating Particles */}
        <div className="absolute inset-0 overflow-hidden z-0">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-r from-[#F9A245]/40 to-[#E86A12]/30 animate-float shadow-lg"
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

        <div className="mx-auto max-w-screen-2xl relative z-10">
          <div className="text-center space-y-2 sm:space-y-4 mb-8 sm:mb-12 lg:mb-14">
            <h2 className="font-bold text-gray-900 tracking-tight leading-tight text-3xl sm:text-4xl lg:text-[40px]">
              WHY CHOOSE <span className="text-[#F9A245]">O2 NUTRITION</span>
            </h2>
            <div className="mt-2 sm:mt-4">
              <div className="inline-flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-[#F9A245]/10 to-[#E86A12]/10 rounded-full border border-[#F9A245]/20 backdrop-blur-sm">
                <div className="w-2 h-2 bg-[#F9A245] rounded-full animate-pulse" />
                <span className="text-sm font-medium text-gray-700">
                  Trusted by 10,000+ professionals worldwide
                </span>
                <div className="w-2 h-2 bg-[#E86A12] rounded-full animate-pulse" />
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              {
                title: "Pharmaceutical Grade",
                desc: "Rigorous testing ensures uncompromising purity and potency in every product.",
                bg: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                gradient: "from-blue-500/20 to-indigo-600/20",
                iconBg: "bg-blue-500/20",
                icon: (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                title: "Clinical Research",
                desc: "Backed by peer-reviewed studies from leading research institutions.",
                bg: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                gradient: "from-green-500/20 to-teal-500/20",
                iconBg: "bg-green-500/20",
                icon: (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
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
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
              },
              {
                title: "Elite Endorsed",
                desc: "Trusted by Olympic athletes and world-class professionals globally.",
                bg: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                gradient: "from-yellow-500/20 to-orange-500/20",
                iconBg: "bg-yellow-500/20",
                icon: (
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                ),
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-xl lg:rounded-2xl backdrop-blur-sm border border-white/40 shadow-lg hover:shadow-2xl transition-all duration-700 hover:-translate-y-2 hover:scale-105"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
                  style={{ backgroundImage: `url(${item.bg})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-black/40 group-hover:from-black/70 transition-all duration-700" />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-60 transition-all duration-700`}
                />
                <div className="absolute inset-0 rounded-xl lg:rounded-2xl border-2 border-transparent group-hover:border-[#F9A245]/40 transition-all duration-700 group-hover:shadow-[0_0_20px_rgba(249,162,69,0.3)]" />

                <div className="relative z-10 p-4 lg:p-6 text-center flex flex-col items-center justify-center min-h-[200px] sm:min-h-[240px] lg:min-h-[280px] space-y-3">
                  <div
                    className={`p-3 lg:p-4 rounded-lg ${item.iconBg} backdrop-blur-md transition-all duration-500 group-hover:bg-white/30 group-hover:scale-110 shadow-lg border border-white/30`}
                  >
                    <div className="text-white group-hover:text-[#F9A245] transition-all duration-300">
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-sm sm:text-base lg:text-xl font-bold text-white group-hover:text-[#F9A245] transition-all duration-300 leading-tight drop-shadow-lg">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-white/90 leading-relaxed group-hover:text-white transition-all duration-300 font-light drop-shadow-md">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className="w-full py-8 sm:py-10 lg:py-12 bg-gradient-to-br from-[#fff9f2] to-[#f0f4f8]"
        style={{
          paddingLeft: "clamp(1rem, 4vw, 4rem)",
          paddingRight: "clamp(1rem, 4vw, 4rem)",
        }}
      >
        <div className="mx-auto max-w-screen-2xl">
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
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button className="bg-[#F9A245] hover:bg-[#FEB47B] text-white text-xs sm:text-sm font-semibold py-2 px-6 rounded-full transition-all duration-300 hover:scale-105 shadow-md inline-flex items-center gap-2 group-hover:shadow-[0_4px_14px_rgba(249,162,69,0.5)]">
                    EXPLORE NOW
                    <SvgIcon size={18}>
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </SvgIcon>
                  </button>
                  <button
                    onClick={() => navigate("/api-products")}
                    className="bg-white/20 hover:bg-white/30 text-white text-xs sm:text-sm font-semibold py-2 px-6 rounded-full transition-all duration-300 hover:scale-105 shadow-md inline-flex items-center gap-2 backdrop-blur-sm border border-white/30"
                  >
                    VIEW API PRODUCTS
                    <SvgIcon size={18}>
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </SvgIcon>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
