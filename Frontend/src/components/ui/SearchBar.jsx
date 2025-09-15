import React, { useState } from 'react';

const SearchBar = ({ onSearch, onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [minAmount, setMinAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('');

  const categories = [
    'All', 
    'Academic Merit', 
    'STEM Fields', 
    'Arts & Humanities', 
    'Sports & Athletics', 
    'Need-Based', 
    'Minority Students', 
    'First Generation', 
    'Women in STEM', 
    'International Students',
    'Graduate Studies',
    'Undergraduate',
    'Community Service',
    'Leadership'
  ];

  const handleSearch = () => {
    onSearch({
      searchTerm,
      category: selectedCategory,
      minAmount: minAmount ? parseInt(minAmount.replace(/,/g, '')) : 0,
      maxAmount: maxAmount ? parseInt(maxAmount.replace(/,/g, '')) : Infinity
    });
  };

  const handleReset = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setMinAmount('');
    setMaxAmount('');
    onSearch({
      searchTerm: '',
      category: '',
      minAmount: 0,
      maxAmount: Infinity
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-6 md:mb-8">
      <h3 className="text-lg md:text-xl font-bold text-blue-700 mb-3 md:mb-4">Search Scholarships</h3>
      
      {/* Search Input */}
      <div className="mb-3 md:mb-4">
        <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">Search Keywords</label>
        <div className="relative">
          <input
            type="text"
            placeholder="Search by name, description, or field..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 md:py-3 pl-8 md:pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm md:text-base"
          />
          <svg className="absolute left-2 md:left-3 top-2.5 md:top-3.5 w-4 h-4 md:w-5 md:h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-6">
        {/* Category Filter */}
        <div>
          <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm md:text-base"
          >
            {categories.map(category => (
              <option key={category} value={category === 'All' ? '' : category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Min Amount */}
        <div>
          <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">Min Amount (₹)</label>
          <input
            type="text"
            placeholder="e.g., 1,00,000"
            value={minAmount}
            onChange={(e) => setMinAmount(e.target.value)}
            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm md:text-base"
          />
        </div>

        {/* Max Amount */}
        <div>
          <label className="block text-gray-700 font-medium mb-2 text-sm md:text-base">Max Amount (₹)</label>
          <input
            type="text"
            placeholder="e.g., 10,00,000"
            value={maxAmount}
            onChange={(e) => setMaxAmount(e.target.value)}
            className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm md:text-base"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-2">
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white font-medium py-2 px-3 md:px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center text-sm"
        >
          <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Search
        </button>
        <button
          onClick={handleReset}
          className="bg-gray-100 text-gray-700 font-medium py-2 px-3 md:px-4 rounded-md hover:bg-gray-200 transition-colors duration-200 text-sm"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
