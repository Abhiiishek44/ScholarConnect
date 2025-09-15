
const scholarships = [
  {
    name: 'Tech Innovators Scholarship',
    amount: '₹8,50,000',
    amountNumeric: 850000,
    deadline: 'December 15, 2025',
    eligibility: 'Computer science or related fields',
    description: 'For students pursuing a degree in computer science or related fields with innovative projects.',
    category: 'STEM Fields'
  },
  {
    name: 'Future Leaders Grant',
    amount: '₹4,25,000',
    amountNumeric: 425000,
    deadline: 'January 10, 2026',
    eligibility: 'Strong leadership background',
    description: 'For students who have demonstrated exceptional leadership skills in their community or academics.',
    category: 'Leadership'
  },
  {
    name: 'Creative Minds Award',
    amount: '₹6,35,000',
    amountNumeric: 635000,
    deadline: 'November 30, 2025',
    eligibility: 'Arts and humanities students',
    description: 'Supporting creative students in arts, literature, music, and other humanities fields.',
    category: 'Arts & Humanities'
  },
  {
    name: 'Environmental Impact Scholarship',
    amount: '₹5,00,000',
    amountNumeric: 500000,
    deadline: 'October 20, 2025',
    eligibility: 'Environmental science students',
    description: 'For students working on environmental sustainability and climate change solutions.',
    category: 'STEM Fields'
  },
  {
    name: 'Women in STEM Grant',
    amount: '₹7,50,000',
    amountNumeric: 750000,
    deadline: 'February 5, 2026',
    eligibility: 'Women pursuing STEM fields',
    description: 'Empowering women to excel in Science, Technology, Engineering, and Mathematics.',
    category: 'Women in STEM'
  },
  {
    name: 'First Generation College Scholarship',
    amount: '₹3,75,000',
    amountNumeric: 375000,
    deadline: 'March 15, 2026',
    eligibility: 'First-generation college students',
    description: 'Supporting students who are the first in their family to attend college.',
    category: 'First Generation'
  },
  {
    name: 'Academic Excellence Merit Award',
    amount: '₹12,00,000',
    amountNumeric: 1200000,
    deadline: 'January 20, 2026',
    eligibility: 'Students with GPA 3.8+',
    description: 'Recognizing outstanding academic achievement and scholastic excellence.',
    category: 'Academic Merit'
  },
  {
    name: 'Sports Excellence Scholarship',
    amount: '₹6,00,000',
    amountNumeric: 600000,
    deadline: 'December 1, 2025',
    eligibility: 'Student athletes with proven track record',
    description: 'Supporting student athletes who excel in sports while maintaining academic standards.',
    category: 'Sports & Athletics'
  },
  {
    name: 'Financial Need-Based Grant',
    amount: '₹4,50,000',
    amountNumeric: 450000,
    deadline: 'February 28, 2026',
    eligibility: 'Students demonstrating financial need',
    description: 'Providing financial assistance to deserving students from economically disadvantaged backgrounds.',
    category: 'Need-Based'
  },
  {
    name: 'International Student Excellence Award',
    amount: '₹9,00,000',
    amountNumeric: 900000,
    deadline: 'November 15, 2025',
    eligibility: 'International students studying in India',
    description: 'Supporting international students pursuing higher education in Indian institutions.',
    category: 'International Students'
  },
  {
    name: 'Graduate Research Fellowship',
    amount: '₹15,00,000',
    amountNumeric: 1500000,
    deadline: 'January 5, 2026',
    eligibility: 'Graduate students pursuing research',
    description: 'Supporting graduate students engaged in innovative research projects.',
    category: 'Graduate Studies'
  },
  {
    name: 'Undergraduate Merit Scholarship',
    amount: '₹5,50,000',
    amountNumeric: 550000,
    deadline: 'December 10, 2025',
    eligibility: 'Undergraduate students with excellent grades',
    description: 'Encouraging undergraduate students to pursue academic excellence.',
    category: 'Undergraduate'
  },
  {
    name: 'Community Service Leadership Award',
    amount: '₹4,00,000',
    amountNumeric: 400000,
    deadline: 'March 1, 2026',
    eligibility: 'Students with significant community service experience',
    description: 'Recognizing students who have made meaningful contributions to their communities.',
    category: 'Community Service'
  },
  {
    name: 'Minority Student Support Grant',
    amount: '₹6,50,000',
    amountNumeric: 650000,
    deadline: 'February 15, 2026',
    eligibility: 'Students from minority communities',
    description: 'Promoting diversity and inclusion by supporting students from underrepresented communities.',
    category: 'Minority Students'
  }
];

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchBar, ScholarshipDetails } from '../components';

function Scholarships() {
  const [searchParams] = useSearchParams();
  const [filteredScholarships, setFilteredScholarships] = useState(scholarships);
  const [searchResults, setSearchResults] = useState(scholarships.length);
  const [selectedScholarship, setSelectedScholarship] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Check if there's a search parameter from URL
    const urlSearchTerm = searchParams.get('search');
    if (urlSearchTerm) {
      // Perform initial search based on URL parameter
      handleSearch({
        searchTerm: urlSearchTerm,
        category: '',
        minAmount: 0,
        maxAmount: Infinity
      });
    }
  }, [searchParams]);

  const handleSearch = (filters) => {
    let filtered = scholarships.filter(scholarship => {
      const matchesSearch = !filters.searchTerm || 
        scholarship.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        scholarship.description.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        scholarship.eligibility.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        scholarship.category.toLowerCase().includes(filters.searchTerm.toLowerCase());

      const matchesCategory = !filters.category || scholarship.category === filters.category;

      const matchesAmount = scholarship.amountNumeric >= filters.minAmount && 
                          scholarship.amountNumeric <= filters.maxAmount;

      return matchesSearch && matchesCategory && matchesAmount;
    });

    setFilteredScholarships(filtered);
    setSearchResults(filtered.length);
  };

  const handleApplyClick = (scholarship) => {
    setSelectedScholarship(scholarship);
    setShowDetails(true);
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedScholarship(null);
  };

  const handleApplyNow = () => {
    // Here you would typically navigate to an application form or handle the application process
    alert(`Applying for ${selectedScholarship.name}. Application form would open here.`);
    setShowDetails(false);
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-3 md:mb-4">Available Scholarships</h2>
          <p className="text-lg md:text-xl text-gray-600 px-4">Discover scholarship opportunities tailored to your field and background</p>
        </div>
        
        {/* Search Component */}
        <SearchBar onSearch={handleSearch} />
        
        {/* Search Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            <span className="font-semibold text-blue-700">{searchResults}</span> scholarships found
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {filteredScholarships.length > 0 ? (
            filteredScholarships.map((scholarship, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow-lg p-4 md:p-6 hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-3 md:mb-4">
                    <span className="bg-blue-100 text-blue-600 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium">
                      {scholarship.category}
                    </span>
                    <span className="text-lg md:text-xl font-bold text-green-600">{scholarship.amount}</span>
                  </div>
                  
                  <h3 className="text-lg md:text-xl font-bold text-blue-600 mb-2 md:mb-3">{scholarship.name}</h3>
                  
                  <div className="space-y-1 md:space-y-2 mb-3 md:mb-4">
                    <p className="text-xs md:text-sm text-gray-500">
                      <span className="font-medium">Deadline:</span> {scholarship.deadline}
                    </p>
                    <p className="text-xs md:text-sm text-gray-500">
                      <span className="font-medium">Eligibility:</span> {scholarship.eligibility}
                    </p>
                  </div>
                  
                  <p className="text-gray-700 mb-4 md:mb-6 text-sm md:text-base">{scholarship.description}</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
                  <button 
                    onClick={() => handleApplyClick(scholarship)}
                    className="flex-1 bg-blue-600 text-white font-semibold py-2 px-3 md:px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm md:text-base"
                  >
                    Apply Now
                  </button>
                  <button 
                    onClick={() => handleApplyClick(scholarship)}
                    className="bg-gray-100 text-blue-600 font-semibold py-2 px-3 md:px-4 rounded-lg hover:bg-gray-200 transition-colors duration-200 text-sm md:text-base"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-8 md:py-12">
              <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 max-w-md mx-auto">
                <svg className="w-12 h-12 md:w-16 md:h-16 text-gray-400 mx-auto mb-3 md:mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.034 0-3.9.785-5.291 2.073M6.343 6.343A8 8 0 1012 4a7.97 7.97 0 00-5.657 2.343z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No Scholarships Found</h3>
                <p className="text-gray-500 mb-4">Try adjusting your search criteria or filters to find more scholarships.</p>
                <button 
                  onClick={() => handleSearch({ searchTerm: '', category: '', minAmount: 0, maxAmount: Infinity })}
                  className="bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Show All Scholarships
                </button>
              </div>
            </div>
          )}
        </div>
        
        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-blue-700 mb-4">Don't See What You're Looking For?</h3>
            <p className="text-gray-600 mb-6">
              We add new scholarships regularly. Sign up for notifications to be the first to know about new opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                Get Notifications
              </button>
              <a href="/contact" className="bg-gray-100 text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scholarship Details Modal */}
      {showDetails && selectedScholarship && (
        <ScholarshipDetails
          scholarship={selectedScholarship}
          onClose={handleCloseDetails}
          onApply={handleApplyNow}
        />
      )}
    </div>
  );
};

export default Scholarships;
