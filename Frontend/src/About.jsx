import React from 'react';

const About = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        
        {/* Hero Section */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold text-blue-700 mb-6">About ScholarConnect</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Empowering students worldwide by connecting them with life-changing scholarship opportunities. 
            We believe education should be accessible to everyone, regardless of financial circumstances.
          </p>
        </section>

        {/* Mission, Vision, Values */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
            <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🎯</span>
            </div>
            <h3 className="text-2xl font-bold text-blue-700 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              To democratize access to education by connecting students with scholarships, grants, and financial aid opportunities that match their unique profiles and aspirations.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
            <div className="bg-purple-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">👁️</span>
            </div>
            <h3 className="text-2xl font-bold text-blue-700 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed">
              A world where every deserving student can pursue their educational dreams without financial barriers, creating a more educated and equitable society.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
            <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">💎</span>
            </div>
            <h3 className="text-2xl font-bold text-blue-700 mb-4">Our Values</h3>
            <p className="text-gray-600 leading-relaxed">
              Integrity, accessibility, innovation, and student success drive everything we do. We're committed to transparency and building trust with our community.
            </p>
          </div>
        </section>
        {/* What We Offer */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-blue-700 mb-12 text-center">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h4 className="text-xl font-semibold text-blue-700 mb-3">Smart Search</h4>
              <p className="text-gray-600 text-sm">AI-powered matching system that finds scholarships tailored to your profile</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h4 className="text-xl font-semibold text-blue-700 mb-3">Application Tracking</h4>
              <p className="text-gray-600 text-sm">Keep track of deadlines, requirements, and application status in one place</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💡</span>
              </div>
              <h4 className="text-xl font-semibold text-blue-700 mb-3">Expert Guidance</h4>
              <p className="text-gray-600 text-sm">Tips, templates, and resources to help you craft winning applications</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h4 className="text-xl font-semibold text-blue-700 mb-3">Community Support</h4>
              <p className="text-gray-600 text-sm">Connect with other students and share experiences in our supportive community</p>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl text-white p-12 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of students who have found their perfect scholarship match through ScholarConnect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/scholarships" 
              className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg shadow hover:bg-blue-50 transition-colors duration-300"
            >
              Browse Scholarships
            </a>
            <a 
              href="/contact" 
              className="inline-block bg-transparent border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Contact Us
            </a>
          </div>
        </section>

      </div>
    </div>
  );
};

export default About;
