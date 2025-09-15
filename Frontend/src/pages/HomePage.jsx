
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function HomePage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [openFAQ, setOpenFAQ] = useState(null);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/signin');
      return;
    }
    if (searchTerm.trim()) {
      // Navigate to scholarships page with search parameter
      navigate(`/scholarships?search=${encodeURIComponent(searchTerm)}`);
    } else {
      navigate('/scholarships');
    }
  };

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "How do I know if I'm eligible for a scholarship?",
      answer: "Each scholarship has specific eligibility criteria including GPA requirements, field of study, financial need, or demographic factors. Check the detailed requirements on each scholarship page and use our eligibility checker tool."
    },
    {
      question: "When is the best time to apply for scholarships?",
      answer: "Start early! Many scholarships have deadlines 6-12 months before the academic year begins. We recommend starting your search in your junior year of high school or at least 1 year before you need funding."
    },
    {
      question: "Can I apply for multiple scholarships?",
      answer: "Absolutely! You can and should apply for multiple scholarships to increase your chances of receiving funding. There's no limit to how many scholarships you can receive, unless specifically stated by the provider."
    },
    {
      question: "What documents do I typically need?",
      answer: "Common requirements include transcripts, letters of recommendation, personal essays, proof of enrollment, financial aid forms (FAFSA), and sometimes portfolios or project samples depending on the field."
    },
    {
      question: "Is ScholarConnect free to use?",
      answer: "Yes! ScholarConnect is completely free for students. We believe education funding should be accessible to everyone. We never charge fees for searching, applying, or accessing scholarship information."
    },
    {
      question: "How do I write a winning scholarship essay?",
      answer: "Focus on your unique story, be authentic, follow the prompt exactly, and show (don't just tell) your achievements and goals. Use specific examples and proofread carefully. Check our essay writing guide for detailed tips."
    },
    {
      question: "What if I don't have perfect grades?",
      answer: "Many scholarships don't require perfect grades! Look for need-based scholarships, community service awards, leadership scholarships, or field-specific grants that value different qualities beyond just academic performance."
    },
    {
      question: "How will I know if I won a scholarship?",
      answer: "Winners are typically notified by email or phone within 2-8 weeks after the deadline. Keep track of your applications and follow up if you haven't heard back within the expected timeframe mentioned in the scholarship details."
    }
  ];
  return (
    <div className="bg-gradient-to-br from-blue-100 to-purple-100 min-h-screen">
      {/* Header */}
      {/* Hero Section */}
      <main className="py-12 lg:py-20">
        <section className="container mx-auto px-4 text-center mb-12 lg:mb-16">
          <div className="max-w-4xl mx-auto">
            <img src="/src/assets/scholarconnect-logo.svg" alt="ScholarConnect Logo" className="mx-auto mb-6 lg:mb-8 w-24 h-24 md:w-32 md:h-32" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-blue-600 mb-4 lg:mb-6 px-2">Student Awareness for Scholarships</h2>
            <p className="text-lg md:text-xl text-gray-600 mb-6 lg:mb-8 max-w-3xl mx-auto leading-relaxed px-4">
              Discover scholarships tailored for you! ScholarConnect helps students find, track, and apply for scholarships with ease. Stay informed, maximize your opportunities, and connect with your future.
            </p>
            <div className="mb-6 lg:mb-8 px-4">
              {isAuthenticated ? (
                <Link to="/scholarships">
                  <button className="bg-blue-500 text-white font-semibold px-6 md:px-8 py-3 md:py-4 rounded-lg shadow-lg hover:bg-blue-600 transition text-base md:text-lg mb-4 md:mb-6 w-full sm:w-auto">Get Started</button>
                </Link>
              ) : (
                <div className="mb-6">
                  <Link to="/signin">
                    <button className="bg-blue-500 text-white font-semibold px-8 py-4 rounded-lg shadow-lg hover:bg-blue-600 transition text-lg">Get Started</button>
                  </Link>
                  <p className="text-sm text-gray-600 mt-2">
                    <span className="inline-flex items-center">
                      <svg className="w-4 h-4 mr-1 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      Sign in required to access scholarships
                    </span>
                  </p>
                </div>
              )}
              
              {/* Quick Search Bar */}
              <form onSubmit={handleQuickSearch} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto px-4">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={isAuthenticated ? "Quick search for scholarships..." : "Sign in to search scholarships..."}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-md text-sm md:text-base"
                  disabled={!isAuthenticated}
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 md:px-6 py-3 rounded-full transition-colors duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base whitespace-nowrap"
                  disabled={!isAuthenticated}
                >
                  <span className="hidden sm:inline">{isAuthenticated ? 'Search' : 'Sign In to Search'}</span>
                  <span className="sm:hidden">{isAuthenticated ? 'Search' : 'Sign In'}</span>
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Latest Schemes Section */}
        <section className="container mx-auto px-4 mb-12 lg:mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-center text-blue-700 mb-6 lg:mb-8">Latest Scholarship Schemes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-white rounded-lg shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center mb-3 md:mb-4">
                <span className="text-blue-600 font-bold text-lg md:text-xl">🎓</span>
              </div>
              <h4 className="text-lg md:text-xl font-semibold text-blue-600 mb-2">Merit-Based Excellence Award</h4>
              <p className="text-gray-700 mb-3 text-sm md:text-base">For students with outstanding academic performance (GPA 3.8+)</p>
              <div className="text-xs md:text-sm text-gray-500 mb-2">Deadline: December 15, 2025</div>
              <div className="text-lg font-bold text-green-600 mb-3 md:mb-4">₹2,50,000</div>
              <button className="w-full bg-blue-600 text-white font-semibold py-2 px-3 md:px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm md:text-base">
                Apply Now
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow">
              <div className="bg-purple-100 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center mb-3 md:mb-4">
                <span className="text-purple-600 font-bold text-lg md:text-xl">💼</span>
              </div>
              <h4 className="text-lg md:text-xl font-semibold text-blue-600 mb-2">STEM Innovation Grant</h4>
              <p className="text-gray-700 mb-3 text-sm md:text-base">Supporting students pursuing Science, Technology, Engineering, and Mathematics</p>
              <div className="text-xs md:text-sm text-gray-500 mb-2">Deadline: January 30, 2026</div>
              <div className="text-lg font-bold text-green-600 mb-3 md:mb-4">₹1,00,000</div>
              <button className="w-full bg-blue-600 text-white font-semibold py-2 px-3 md:px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm md:text-base">
                Apply Now
              </button>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-4 md:p-6 hover:shadow-lg transition-shadow md:col-span-2 lg:col-span-1">
              <div className="bg-green-100 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center mb-3 md:mb-4">
                <span className="text-green-600 font-bold text-lg md:text-xl">🌟</span>
              </div>
              <h4 className="text-lg md:text-xl font-semibold text-blue-600 mb-2">Community Leader Scholarship</h4>
              <p className="text-gray-700 mb-3 text-sm md:text-base">Recognizing students who make a positive impact in their communities</p>
              <div className="text-xs md:text-sm text-gray-500 mb-2">Deadline: November 20, 2025</div>
              <div className="text-lg font-bold text-green-600 mb-3 md:mb-4">₹1,50,000</div>
              <button className="w-full bg-blue-600 text-white font-semibold py-2 px-3 md:px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm md:text-base">
                Apply Now
              </button>
            </div>
          </div>
        </section>

        {/* Importance of Scholarships Section */}
        <section className="container mx-auto px-4 mb-12 lg:mb-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl text-white p-6 md:p-8 lg:p-12">
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-6 lg:mb-8">Why Scholarships Matter</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mx-auto mb-3 md:mb-4">
                  <span className="text-3xl md:text-4xl">💰</span>
                </div>
                <h4 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">Reduce Student Debt</h4>
                <p className="text-blue-100 text-sm md:text-base">Scholarships help minimize student loans, allowing you to graduate with less financial burden and more freedom to pursue your dreams.</p>
              </div>
              
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mx-auto mb-3 md:mb-4">
                  <span className="text-3xl md:text-4xl">🎯</span>
                </div>
                <h4 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">Focus on Studies</h4>
                <p className="text-blue-100 text-sm md:text-base">With financial support, you can concentrate on your education without worrying about part-time jobs to cover expenses.</p>
              </div>
              
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mx-auto mb-3 md:mb-4">
                  <span className="text-3xl md:text-4xl">🚀</span>
                </div>
                <h4 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">Career Opportunities</h4>
                <p className="text-blue-100 text-sm md:text-base">Many scholarships come with networking opportunities, internships, and mentorship programs that boost your career prospects.</p>
              </div>
              
              <div className="text-center">
                <div className="bg-white bg-opacity-20 rounded-full w-16 h-16 md:w-20 md:h-20 flex items-center justify-center mx-auto mb-3 md:mb-4">
                  <span className="text-3xl md:text-4xl">🏆</span>
                </div>
                <h4 className="text-lg md:text-xl font-semibold mb-2 md:mb-3">Recognition & Merit</h4>
                <p className="text-blue-100 text-sm md:text-base">Scholarships recognize your achievements and talents, enhancing your resume and building confidence in your abilities.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Government & Private Scholarships Section */}
        <section className="container mx-auto px-4 mb-12 lg:mb-16">
          <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center text-blue-700 mb-3 md:mb-4">Popular Scholarship Programs</h3>
          <p className="text-lg md:text-xl text-gray-600 text-center mb-8 lg:mb-12 px-4">Explore government and private scholarships available to students</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Government Scholarships */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="bg-blue-100 rounded-full p-3 mr-4">
                  <span className="text-2xl">🏛️</span>
                </div>
                <h4 className="text-2xl font-bold text-blue-700">Government Scholarships</h4>
              </div>
              
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-800">Pell Grant</h5>
                      <p className="text-gray-600 text-sm">Need-based federal grant up to ₹6,00,000 per year for undergraduate students</p>
                    </div>
                    <button className="ml-4 bg-blue-600 text-white text-xs font-semibold py-1 px-3 rounded hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
                
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-800">National Merit Scholarship</h5>
                      <p className="text-gray-600 text-sm">Merit-based awards for high PSAT/NMSQT scores, up to ₹2,00,000</p>
                    </div>
                    <button className="ml-4 bg-blue-600 text-white text-xs font-semibold py-1 px-3 rounded hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
                
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-800">TEACH Grant</h5>
                      <p className="text-gray-600 text-sm">Up to ₹3,20,000 per year for students pursuing teaching careers</p>
                    </div>
                    <button className="ml-4 bg-blue-600 text-white text-xs font-semibold py-1 px-3 rounded hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
                
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-800">State Merit Scholarships</h5>
                      <p className="text-gray-600 text-sm">Varies by state - academic excellence awards for in-state students</p>
                    </div>
                    <button className="ml-4 bg-blue-600 text-white text-xs font-semibold py-1 px-3 rounded hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
                
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-800">Military Scholarships</h5>
                      <p className="text-gray-600 text-sm">ROTC and veteran education benefits covering tuition and living expenses</p>
                    </div>
                    <button className="ml-4 bg-blue-600 text-white text-xs font-semibold py-1 px-3 rounded hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Private Scholarships */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="bg-purple-100 rounded-full p-3 mr-4">
                  <span className="text-2xl">🏢</span>
                </div>
                <h4 className="text-2xl font-bold text-purple-700">Private Scholarships</h4>
              </div>
              
              <div className="space-y-4">
                <div className="border-l-4 border-purple-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-800">Coca-Cola Scholars Program</h5>
                      <p className="text-gray-600 text-sm">₹16,00,000 scholarship for outstanding high school seniors</p>
                    </div>
                    <button className="ml-4 bg-blue-600 text-white text-xs font-semibold py-1 px-3 rounded hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
                
                <div className="border-l-4 border-purple-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-800">Gates Scholarship</h5>
                      <p className="text-gray-600 text-sm">Full ride scholarship for minority students with exceptional academic records (up to ₹40,00,000)</p>
                    </div>
                    <button className="ml-4 bg-blue-600 text-white text-xs font-semibold py-1 px-3 rounded hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
                
                <div className="border-l-4 border-purple-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-800">Amazon Future Engineer</h5>
                      <p className="text-gray-600 text-sm">₹32,00,000 scholarship + internship for computer science students</p>
                    </div>
                    <button className="ml-4 bg-blue-600 text-white text-xs font-semibold py-1 px-3 rounded hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
                
                <div className="border-l-4 border-purple-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-800">Dell Scholars Program</h5>
                      <p className="text-gray-600 text-sm">₹16,00,000 + laptop + ongoing support for underrepresented students</p>
                    </div>
                    <button className="ml-4 bg-blue-600 text-white text-xs font-semibold py-1 px-3 rounded hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
                
                <div className="border-l-4 border-purple-500 pl-4 py-2">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex-1">
                      <h5 className="font-semibold text-gray-800">Jack Kent Cooke Foundation</h5>
                      <p className="text-gray-600 text-sm">Up to ₹44,00,000 per year for high-achieving students with financial need</p>
                    </div>
                    <button className="ml-4 bg-blue-600 text-white text-xs font-semibold py-1 px-3 rounded hover:bg-blue-700 transition-colors duration-200 whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">Ready to explore more scholarship opportunities?</p>
            <a 
              href="/scholarships" 
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Browse All Scholarships
            </a>
          </div>
        </section>

        {/* How to Apply Section */}
        <section className="container mx-auto px-4 mb-16">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-3xl font-bold text-center text-blue-700 mb-8">How to Apply</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">1</span>
                </div>
                <h4 className="text-xl font-semibold text-blue-600 mb-2">Create Account</h4>
                <p className="text-gray-700">Register on ScholarConnect with your basic information</p>
              </div>
              
              <div className="text-center">
                <div className="bg-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">2</span>
                </div>
                <h4 className="text-xl font-semibold text-blue-600 mb-2">Search & Filter</h4>
                <p className="text-gray-700">Browse scholarships that match your profile and interests</p>
              </div>
              
              <div className="text-center">
                <div className="bg-green-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">3</span>
                </div>
                <h4 className="text-xl font-semibold text-blue-600 mb-2">Prepare Documents</h4>
                <p className="text-gray-700">Gather required documents like transcripts and essays</p>
              </div>
              
              <div className="text-center">
                <div className="bg-orange-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-2xl">4</span>
                </div>
                <h4 className="text-xl font-semibold text-blue-600 mb-2">Submit Application</h4>
                <p className="text-gray-700">Complete and submit your application before the deadline</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container mx-auto px-4 mb-16">
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-blue-700 mb-4">Frequently Asked Questions</h3>
            <p className="text-xl text-gray-600">Get answers to the most common questions about scholarships</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-gray-200 last:border-b-0">
                  <button
                    className="w-full px-8 py-6 text-left hover:bg-blue-50 transition-colors duration-200 focus:outline-none focus:bg-blue-50"
                    onClick={() => toggleFAQ(index)}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-lg font-semibold text-gray-800 pr-8">
                        {faq.question}
                      </h4>
                      <div className="flex-shrink-0">
                        <div className={`w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center transition-transform duration-300 ${
                          openFAQ === index ? 'rotate-180 bg-blue-500' : ''
                        }`}>
                          <svg 
                            className={`w-5 h-5 transition-colors duration-300 ${
                              openFAQ === index ? 'text-white' : 'text-blue-500'
                            }`} 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </button>
                  
                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="px-8 pb-6">
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border-l-4 border-blue-500">
                        <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Contact CTA */}
            <div className="text-center mt-8">
              <p className="text-gray-600 mb-4">Still have questions?</p>
              <a 
                href="/contact" 
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Contact Support
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h5 className="text-xl font-bold mb-4">ScholarConnect</h5>
              <p className="text-gray-300">Connecting students with scholarship opportunities to make education accessible for everyone.</p>
            </div>
            
            <div>
              <h6 className="text-lg font-semibold mb-4">Quick Links</h6>
              <ul className="space-y-2">
                <li><a href="/scholarships" className="text-gray-300 hover:text-white">Browse Scholarships</a></li>
                <li><a href="/about" className="text-gray-300 hover:text-white">About Us</a></li>
                <li><a href="/contact" className="text-gray-300 hover:text-white">Contact</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h6 className="text-lg font-semibold mb-4">Resources</h6>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">Application Tips</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Essay Guide</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Success Stories</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h6 className="text-lg font-semibold mb-4">Contact Info</h6>
              <ul className="space-y-2 text-gray-300">
                <li>📧 info@scholarconnect.com</li>
                <li>📞 1-800-SCHOLAR</li>
                <li>📍 123 Education St, Learning City</li>
                <li className="flex space-x-4 mt-4">
                  <a href="#" className="text-gray-300 hover:text-white">Facebook</a>
                  <a href="#" className="text-gray-300 hover:text-white">Twitter</a>
                  <a href="#" className="text-gray-300 hover:text-white">LinkedIn</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 ScholarConnect. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
