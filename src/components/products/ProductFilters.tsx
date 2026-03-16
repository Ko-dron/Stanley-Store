import React from 'react';
import { ChevronDown } from 'lucide-react';

interface ProductFiltersProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
}) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <button 
        className="lg:hidden flex items-center justify-between w-full mb-4"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-semibold">Filters</span>
        <ChevronDown className={`w-5 h-5 transition ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <div className={`${isOpen ? 'block' : 'hidden'} lg:block`}>
        {/* Categories */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Categories</h3>
          <div className="space-y-2">
            {categories.map(category => (
              <label key={category} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={selectedCategory === category}
                  onChange={(e) => onCategoryChange(e.target.value)}
                  className="mr-2"
                />
                <span className="capitalize text-gray-700">
                  {category === 'all' ? 'All Categories' : category}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">Price Range</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Min: ${priceRange[0]}</span>
              <span className="text-gray-600">Max: ${priceRange[1]}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[0]}
              onChange={(e) => onPriceRangeChange([Number(e.target.value), priceRange[1]])}
              className="w-full"
            />
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[1]}
              onChange={(e) => onPriceRangeChange([priceRange[0], Number(e.target.value)])}
              className="w-full"
            />
          </div>
        </div>

        {/* In Stock Only */}
        <div className="mb-6">
          <label className="flex items-center cursor-pointer">
            <input type="checkbox" className="mr-2" />
            <span className="text-gray-700">In Stock Only</span>
          </label>
        </div>

        {/* Clear Filters */}
        <button 
          onClick={() => {
            onCategoryChange('all');
            onPriceRangeChange([0, 1000]);
          }}
          className="text-blue-600 hover:text-blue-700 text-sm font-semibold"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
};

export default ProductFilters;