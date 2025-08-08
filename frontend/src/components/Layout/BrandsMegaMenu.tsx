import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productApi, Product } from '@/services/api';

interface BrandsMegaMenuProps {
  isMobile?: boolean;
  onClose?: () => void;
}

const BrandsMegaMenu: React.FC<BrandsMegaMenuProps> = ({ isMobile = false, onClose }) => {
  const [brandsWithData, setBrandsWithData] = useState<Array<{name: string, productCount: number, slug: string}>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBrands = async () => {
      try {
        const response = await productApi.getProducts({ limit: 100 });
        if (response.success) {
          // Extract unique brands from API data
          const brandMap = new Map<string, number>();
          
          response.data.forEach(product => {
            const brandName = product.customBrand || product.brand || 'Other';
            brandMap.set(brandName, (brandMap.get(brandName) || 0) + 1);
          });
          
          const brands = Array.from(brandMap.entries())
            .map(([name, count]) => ({
              name,
              productCount: count,
              slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
            }))
            .sort((a, b) => b.productCount - a.productCount); // Sort by product count
          
          setBrandsWithData(brands);
        }
      } catch (error) {
        console.error('Failed to load brands:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBrands();
  }, []);

  const handleLinkClick = () => {
    if (onClose) {
      onClose();
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-4">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-32 mb-4"></div>
          <div className="grid grid-cols-2 gap-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-8 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isMobile) {
    return (
      <div className="bg-white p-4">
        <h3 className="text-lg font-semibold text-[#F9A246] mb-4">Popular Brands</h3>
        <div className="grid grid-cols-2 gap-2">
          {brandsWithData.slice(0, 8).map((brand) => (
            <Link
              key={brand.name}
              to={`/brand/${brand.slug}`}
              className="block p-2 text-sm text-gray-700 hover:text-[#F9A246] hover:bg-gray-50 rounded-lg transition-colors relative"
              onClick={handleLinkClick}
            >
              <div className="font-medium">{brand.name}</div>
              {brand.productCount > 0 && (
                <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full"></div>
              )}
            </Link>
          ))}
        </div>
        <Link
          to="/brands"
          className="block mt-4 text-center text-sm text-[#F9A246] hover:text-orange-600 font-medium"
          onClick={handleLinkClick}
        >
          View All Brands →
        </Link>
      </div>
    );
  }

  // Desktop Version
  return (
    <div className="w-full max-w-[600px] bg-white border border-gray-200 shadow-xl rounded-b-lg p-6">
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Popular Brands</h3>
        <p className="text-sm text-gray-600">Discover products from top nutrition brands</p>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-4">
        {brandsWithData.slice(0, 12).map((brand) => (
          <Link
            key={brand.name}
            to={`/brand/${brand.slug}`}
            className="block p-3 border border-gray-200 rounded-lg hover:border-[#F9A246] hover:shadow-md transition-all group relative"
            onClick={handleLinkClick}
          >
            <div className="font-medium text-gray-800 group-hover:text-[#F9A246] transition-colors">
              {brand.name}
            </div>
            {brand.productCount > 0 && (
              <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full"></div>
            )}
          </Link>
        ))}
      </div>
      
      <div className="border-t border-gray-200 pt-4">
        <Link
          to="/brands"
          className="inline-flex items-center text-[#F9A246] hover:text-orange-600 font-medium text-sm transition-colors"
          onClick={handleLinkClick}
        >
          View All {brandsWithData.length} Brands →
        </Link>
      </div>
    </div>
  );
};

export default BrandsMegaMenu;