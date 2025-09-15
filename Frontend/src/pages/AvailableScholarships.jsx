import React from 'react';

const scholarships = [
  {
    name: 'Merit-Based Excellence Award',
    amount: '₹2,50,000',
    deadline: 'December 15, 2025',
    eligibility: 'Outstanding academic performance (GPA 3.8+)',
    description: 'For students who have demonstrated exceptional academic achievement.'
  },
  {
    name: 'STEM Innovation Grant',
    amount: '₹1,00,000',
    deadline: 'January 30, 2026',
    eligibility: 'Pursuing Science, Technology, Engineering, or Mathematics',
    description: 'Supporting students in STEM fields with innovative ideas.'
  },
  {
    name: 'Community Leader Scholarship',
    amount: '₹1,50,000',
    deadline: 'November 20, 2025',
    eligibility: 'Positive impact in community',
    description: 'Recognizing students who make a difference in their communities.'
  },
  {
    name: 'Coca-Cola Scholars Program',
    amount: '₹16,00,000',
    deadline: 'October 1, 2025',
    eligibility: 'Outstanding high school seniors',
    description: 'For students who show leadership and academic excellence.'
  },
  {
    name: 'Gates Scholarship',
    amount: 'Up to ₹40,00,000',
    deadline: 'September 15, 2025',
    eligibility: 'Minority students with exceptional academic records',
    description: 'Full ride scholarship for minority students.'
  },
  {
    name: 'Amazon Future Engineer',
    amount: '₹32,00,000 + internship',
    deadline: 'August 31, 2025',
    eligibility: 'Computer science students',
    description: 'Scholarship and internship for students in computer science.'
  },
];

const AvailableScholarships = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-blue-700 mb-10 text-center">Available Scholarships</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {scholarships.map((scholarship, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg p-8 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
              <div>
                <h3 className="text-2xl font-bold text-blue-600 mb-2">{scholarship.name}</h3>
                <p className="text-lg text-green-600 font-semibold mb-2">{scholarship.amount}</p>
                <p className="text-sm text-gray-500 mb-2">Deadline: {scholarship.deadline}</p>
                <p className="text-sm text-gray-700 mb-2">Eligibility: {scholarship.eligibility}</p>
                <p className="text-gray-600 mb-4">{scholarship.description}</p>
              </div>
              <button className="mt-4 bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg shadow hover:bg-blue-700 transition">Apply Now</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AvailableScholarships;
