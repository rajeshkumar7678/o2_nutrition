import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { productApi, Product } from '@/services/api';

// Base bestseller categories structure
const baseCategories = [


  {
    id: 1,
    name: 'SPORTS NUTRITION',
    slug: 'sports-nutrition',
    subcategories: [
      {
        name: 'Protein Powder',
        slug: 'protein-powder',
        items: [
          'Whey Protein',
          'Whey Protein Isolate',
          'Casein Protein'
        ]
      },
      {
        name: 'Mass Gainer',
        slug: 'mass-gainer',
        items: [
          'Weight Gainer',
          'Carb Blends'
        ]
      },
      {
        name: 'Performance',
        slug: 'performance',
        items: [
          'BCAA',
          'Pre Workout',
          'Creatine',
          'Other Support'
        ]
      },
      {
        name: 'Weight Management',
        slug: 'weight-management',
        items: [
          'Fat Burners'
        ]
      },
      {
        name: 'Protein Foods',
        slug: 'protein-foods',
        items: [
          'Protein Bars'
        ]
      }
    ]
  },
  {
    id: 2,
    name: 'HEALTH NUTRITION',
    slug: 'health-nutrition',
    subcategories: [
      {
        name: 'Vitamins',
        slug: 'vitamins',
        items: [
          'Multivitamins',
          'Biotin',
          'Omega 3',
          'Fish Oil'
        ]
      },
      {
        name: 'Ayurveda & Herbs',
        slug: 'ayurveda-herbs',
        items: [
          'Ayurveda & Herbs',
          'Apple Cider Vinegar'
        ]
      },
      {
        name: 'Meal Solutions',
        slug: 'meal-solutions',
        items: [
          'Protein Shakes',
          'Meal Replacement',
          'Kids Protein'
        ]
      },
      {
        name: 'Healthy Foods',
        slug: 'healthy-foods',
        items: [
          'Peanut Butter',
          'Oats',
          'Muesli',
          'Cereals'
        ]
      }
    ]
  },
  {
    id: 3,
    name: 'FITNESS',
    slug: 'fitness',
    subcategories: [
      {
        name: 'Gym Accessories',
        slug: 'gym-accessories',
        items: [
          'Gym Shakers',
          'Resistance Bands',
          'Wrist Support',
          'Hand Grips'
        ]
      },
      {
        name: 'Yoga & Training',
        slug: 'yoga-training',
        items: [
          'Yoga Mats'
        ]
      },
      {
        name: 'Fitness Tech',
        slug: 'fitness-tech',
        items: [
          'Fitness Trackers'
        ]
      }
    ]
  },
  {
    id: 4,
    name: 'WELLNESS',
    slug: 'wellness',
    subcategories: [
      {
        name: 'Hair Care',
        slug: 'hair-care',
        items: [
          'Hair Oil',
          'Hair Serum',
          'Speciality Shampoo'
        ]
      },
      {
        name: 'Skin Care',
        slug: 'skin-care',
        items: [
          'Serum',
          'Cleansers'
        ]
      },
      {
        name: 'Personal Care',
        slug: 'personal-care',
        items: [
          'Men Grooming'
        ]
      }
    ]
  }
];

interface MegaMenuProps {
  isMobile?: boolean;
  onClose?: () => void;
}

const MegaMenu: React.FC<MegaMenuProps> = ({ isMobile = false, onClose }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedSubcategories, setExpandedSubcategories] = useState<Set<string>>(new Set());
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState(baseCategories);

  // Load bestseller products from API
  useEffect(() => {
    const loadBestsellers = async () => {
      try {
        const response = await productApi.getProducts({ limit: 100 });
        if (response.success) {
          // Filter bestseller products (featured, trending, or high rating)
          const bestsellerProducts = response.data.filter(product => 
            product.featured || product.trending || (product.rating && product.rating >= 4.5)
          );
          
          // Update categories with bestseller products
          const updatedCategories = baseCategories.map(category => {
            const categoryProducts = bestsellerProducts.filter(p => p.categorySlug === category.slug);
            
            const updatedSubcategories = category.subcategories.map(sub => {
              const subProducts = categoryProducts.filter(p => p.subcategorySlug === sub.slug);
              return {
                ...sub,
                items: subProducts.length > 0 
                  ? subProducts.map(p => ({ name: p.name, id: p.id, slug: p.id }))
                  : sub.items // Keep existing items if no API products
              };
            });
            
            return {
              ...category,
              subcategories: updatedSubcategories
            };
          });
          
          setCategories(updatedCategories);
        }
      } catch (error) {
        console.error('Failed to load bestsellers:', error);
      }
    };

    loadBestsellers();
  }, []);

  const handleLinkClick = () => {
    if (onClose) {
      onClose();
    }
  };

  const toggleSubcategory = (subcategorySlug: string) => {
    setExpandedSubcategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(subcategorySlug)) {
        newSet.delete(subcategorySlug);
      } else {
        newSet.add(subcategorySlug);
      }
      return newSet;
    });
  };

  if (isMobile) {
    const activeCategory = categories.find(cat => cat.slug === selectedCategory) || categories[0];
    
    return (
      <div className="font-sans bg-white">
        <div className="flex h-[75vh]">
          {/* Left Side - Categories */}
          <div className="w-2/5 bg-gray-50">
            <div className="overflow-y-auto h-full">
              {categories.map((category) => {
                const isSelected = selectedCategory === category.slug || (!selectedCategory && category === categories[0]);
                
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.slug)}
                    className={`w-full text-left px-4 py-4 text-sm transition-colors ${
                      isSelected 
                        ? 'bg-[#F9AD45] text-white font-medium' 
                        : 'text-gray-700 hover:bg-gray-100 font-normal'
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Side - Subcategories & Items */}
          <div className="flex-1 bg-white">
            <div className="overflow-y-auto h-full p-4">
              {/* Category Title */}
              <div className="mb-6">
                <h3 className="text-lg font-medium text-[#F9AD45]">
                  {activeCategory.name}
                </h3>
              </div>

              {/* Subcategories */}
              <div className="space-y-6">
                {activeCategory.subcategories?.map((sub) => {
                  const isSubExpanded = expandedSubcategories.has(sub.slug);
                  
                  return (
                    <div key={sub.slug}>
                      {/* Subcategory Header */}
                      <div className="flex items-center justify-between mb-3">
                        <Link
                          to={`/category/${activeCategory.slug}/${sub.slug}`}
                          className="text-base font-medium text-gray-800 hover:text-orange-500 transition-colors"
                          onClick={handleLinkClick}
                        >
                          {sub.name}
                        </Link>
                        
                        {sub.items && sub.items.length > 0 && (
                          <button
                            onClick={() => toggleSubcategory(sub.slug)}
                            className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                            aria-label={isSubExpanded ? 'Collapse items' : 'Expand items'}
                          >
                            {isSubExpanded ? (
                              <span className="text-lg font-light">−</span>
                            ) : (
                              <span className="text-lg font-light">+</span>
                            )}
                          </button>
                        )}
                      </div>

                      {/* Items List */}
                      {isSubExpanded && sub.items && sub.items.length > 0 && (
                        <div className="ml-4 space-y-2 mb-4">
                          {sub.items.slice(0, 10).map((item, index) => (
                            <Link
                              key={`${sub.slug}-${index}-${typeof item === 'object' ? item.id : item}`}
                              to={typeof item === 'object' ? `/product/${item.id}` : `/product/${item.toLowerCase().replace(/\s+/g, '-')}`}
                              className="block text-xs text-gray-500 hover:text-[#F9AD45] py-1 transition-colors leading-tight"
                              onClick={handleLinkClick}
                            >
                              {typeof item === 'object' ? item.name : item}
                            </Link>
                          ))}
                          {sub.items.length > 10 && (
                            <Link
                              to={`/category/${activeCategory.slug}/${sub.slug}`}
                              className="block text-xs text-[#F9AD45] hover:text-orange-600 font-medium mt-2 py-1 transition-colors"
                              onClick={handleLinkClick}
                            >
                              + {sub.items.length - 10} more options
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Desktop Version
  const activeCategory = categories.find(cat => cat.slug === hoveredCategory) || categories[0];
  
  return (
    <div className="w-full max-w-[1400px] bg-white border border-gray-200 shadow-xl rounded-b-lg font-montserrat flex max-h-[70vh] overflow-hidden">
      {/* Left Sidebar - Categories */}
      <div className="w-60 bg-gray-50 border-r border-gray-200">
        {categories.map((category) => (
          <div
            key={category.id}
            onMouseEnter={() => setHoveredCategory(category.slug)}
            className={`px-4 py-3 border-b border-gray-200 cursor-pointer transition-colors ${
              hoveredCategory === category.slug 
                ? 'bg-[#F9AD45] text-white' 
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            <Link
              to={`/category/${category.slug}`}
              className="block text-base font-medium w-full text-left"
              onClick={handleLinkClick}
            >
              {category.name}
              <span className="float-right">›</span>
            </Link>
          </div>
        ))}
      </div>

      {/* Right Content - Subcategories */}
      <div className="flex-1 p-4 overflow-y-auto">
        {activeCategory && (
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-2">
              {activeCategory.name}
            </h3>
            <div className="grid grid-cols-3 gap-6">
              {activeCategory.subcategories?.map((sub) => (
                <div key={sub.slug} className="space-y-2">
                  <Link
                    to={`/category/${activeCategory.slug}/${sub.slug}`}
                    className="block text-base font-semibold text-gray-700 hover:text-[#F9AD45] transition-colors"
                    onClick={handleLinkClick}
                  >
                    {sub.name}
                  </Link>
                  {sub.items && (
                    <div className="space-y-1">
                      {sub.items.slice(0, 15).map((item) => (
                        <Link
                          key={typeof item === 'object' ? item.id : item}
                          to={typeof item === 'object' ? `/product/${item.id}` : `/category/${activeCategory.slug}/${sub.slug}`}
                          className="block text-sm text-gray-600 hover:text-[#F9AD45] py-0.5 transition-colors leading-tight truncate"
                          onClick={handleLinkClick}
                          title={typeof item === 'object' ? item.name : item}
                        >
                          {typeof item === 'object' ? item.name : item}
                        </Link>
                      ))}
                      {sub.items.length > 15 && (
                        <Link
                          to={`/category/${activeCategory.slug}/${sub.slug}`}
                          className="block text-sm text-[#F9AD45] hover:text-orange-600 font-medium mt-1 py-0.5 transition-colors"
                          onClick={handleLinkClick}
                        >
                          + {sub.items.length - 15} more
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MegaMenu;