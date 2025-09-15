import React from 'react';

const ScholarshipDetails = ({ scholarship, onClose, onApply }) => {
  if (!scholarship) return null;

  const eligibilityCriteria = {
    'Tech Innovators Scholarship': [
      'Must be enrolled in Computer Science, Software Engineering, or related technology field',
      'Minimum GPA of 3.0 or equivalent',
      'Must demonstrate innovative project work or research',
      'Currently in 2nd year or above',
      'Age between 18-25 years'
    ],
    'Future Leaders Grant': [
      'Demonstrated leadership experience in student organizations or community',
      'Minimum GPA of 3.2 or equivalent',
      'Must submit leadership portfolio with examples',
      'Currently enrolled in any undergraduate or graduate program',
      'Must provide two letters of recommendation'
    ],
    'Creative Minds Award': [
      'Enrolled in Arts, Literature, Music, Design, or Humanities program',
      'Portfolio of creative work required',
      'Minimum GPA of 2.8 or equivalent',
      'Must demonstrate artistic achievement or potential',
      'Age between 17-26 years'
    ],
    'Environmental Impact Scholarship': [
      'Studying Environmental Science, Sustainability, or related field',
      'Must have participated in environmental projects or initiatives',
      'Minimum GPA of 3.0 or equivalent',
      'Essay required on environmental sustainability topic',
      'Currently in 2nd year or above'
    ],
    'Women in STEM Grant': [
      'Must identify as female',
      'Enrolled in Science, Technology, Engineering, or Mathematics program',
      'Minimum GPA of 3.0 or equivalent',
      'Must demonstrate interest in STEM career',
      'Currently enrolled in undergraduate or graduate program'
    ],
    'First Generation College Scholarship': [
      'Must be the first in immediate family to attend college',
      'Demonstrate financial need',
      'Minimum GPA of 2.5 or equivalent',
      'Currently enrolled in any undergraduate program',
      'Must provide family education background documentation'
    ],
    'Academic Excellence Merit Award': [
      'Minimum GPA of 3.8 or equivalent percentage (85%+)',
      'Must be enrolled in any recognized undergraduate or graduate program',
      'Demonstrate consistent academic performance',
      'Submit academic transcripts for all previous years',
      'Age between 18-26 years'
    ],
    'Sports Excellence Scholarship': [
      'Must be a registered student athlete',
      'Participate in inter-college or state-level competitions',
      'Minimum GPA of 2.5 or equivalent',
      'Submit sports achievement certificates',
      'Currently enrolled in any undergraduate program'
    ],
    'Financial Need-Based Grant': [
      'Family annual income below ₹5,00,000',
      'Currently enrolled in any undergraduate or graduate program',
      'Minimum GPA of 2.0 or equivalent',
      'Submit income certificate and financial documents',
      'Must demonstrate genuine financial hardship'
    ],
    'International Student Excellence Award': [
      'Must hold valid student visa for studying in India',
      'Enrolled in recognized Indian educational institution',
      'Minimum GPA of 3.2 or equivalent',
      'Submit proof of international student status',
      'Age between 18-28 years'
    ],
    'Graduate Research Fellowship': [
      'Currently enrolled in Master\'s or PhD program',
      'Must have research proposal approved by institution',
      'Minimum GPA of 3.5 or equivalent',
      'Submit detailed research plan and methodology',
      'Must have faculty supervisor endorsement'
    ],
    'Undergraduate Merit Scholarship': [
      'Currently enrolled in undergraduate program (any year)',
      'Minimum GPA of 3.5 or equivalent (80%+)',
      'Demonstrate leadership potential',
      'Submit academic transcripts and recommendation letters',
      'Age between 17-24 years'
    ],
    'Community Service Leadership Award': [
      'Minimum 100 hours of documented community service',
      'Leadership role in community service projects',
      'Currently enrolled in any undergraduate or graduate program',
      'Submit community service certificates and impact reports',
      'Must provide supervisor recommendations'
    ],
    'Minority Student Support Grant': [
      'Must belong to recognized minority community',
      'Submit community certificate as proof',
      'Currently enrolled in any undergraduate or graduate program',
      'Minimum GPA of 2.5 or equivalent',
      'Demonstrate commitment to community development'
    ]
  };

  const requiredDocuments = {
    'Tech Innovators Scholarship': [
      'Academic transcripts',
      'Portfolio of technical projects',
      'Statement of Purpose (500 words)',
      'Two letters of recommendation',
      'Resume/CV'
    ],
    'Future Leaders Grant': [
      'Academic transcripts',
      'Leadership portfolio',
      'Personal statement (750 words)',
      'Two letters of recommendation from mentors/supervisors',
      'Certificate of leadership activities'
    ],
    'Creative Minds Award': [
      'Academic transcripts',
      'Creative portfolio (10-15 samples)',
      'Artist statement (600 words)',
      'One letter of recommendation from art instructor',
      'Resume highlighting artistic achievements'
    ],
    'Environmental Impact Scholarship': [
      'Academic transcripts',
      'Environmental project documentation',
      'Essay on sustainability (800 words)',
      'One letter of recommendation',
      'Certificate of environmental activities'
    ],
    'Women in STEM Grant': [
      'Academic transcripts',
      'STEM project portfolio',
      'Career goals statement (500 words)',
      'Two letters of recommendation',
      'Proof of STEM program enrollment'
    ],
    'First Generation College Scholarship': [
      'Academic transcripts',
      'Financial need documentation',
      'Personal essay (700 words)',
      'Family education background form',
      'One letter of recommendation'
    ]
  };

  const applicationDeadline = new Date(scholarship.deadline);
  const today = new Date();
  const daysRemaining = Math.ceil((applicationDeadline - today) / (1000 * 60 * 60 * 24));

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center rounded-t-xl">
          <h2 className="text-2xl font-bold text-blue-700">{scholarship.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {/* Scholarship Overview */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{scholarship.amount}</div>
                <div className="text-sm text-gray-600">Award Amount</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-blue-600">{scholarship.deadline}</div>
                <div className="text-sm text-gray-600">Application Deadline</div>
              </div>
              <div className="text-center">
                <div className={`text-xl font-bold ${daysRemaining > 30 ? 'text-green-600' : daysRemaining > 7 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {daysRemaining > 0 ? `${daysRemaining} days` : 'Expired'}
                </div>
                <div className="text-sm text-gray-600">Time Remaining</div>
              </div>
            </div>
            <div className="text-center">
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                {scholarship.category}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">About This Scholarship</h3>
            <p className="text-gray-700 leading-relaxed">{scholarship.description}</p>
          </div>

          {/* Eligibility Criteria */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Eligibility Criteria</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <ul className="space-y-2">
                {(eligibilityCriteria[scholarship.name] || []).map((criteria, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2 mt-1">✓</span>
                    <span className="text-gray-700">{criteria}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Required Documents */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Required Documents</h3>
            <div className="bg-blue-50 rounded-lg p-4">
              <ul className="space-y-2">
                {(requiredDocuments[scholarship.name] || []).map((document, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-500 mr-2 mt-1">📄</span>
                    <span className="text-gray-700">{document}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Application Process */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Application Process</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <h4 className="font-medium text-gray-800">Review Criteria</h4>
                <p className="text-sm text-gray-600">Check eligibility requirements</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-bold">2</span>
                </div>
                <h4 className="font-medium text-gray-800">Gather Documents</h4>
                <p className="text-sm text-gray-600">Prepare required materials</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-bold">3</span>
                </div>
                <h4 className="font-medium text-gray-800">Submit Application</h4>
                <p className="text-sm text-gray-600">Complete online form</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-bold">4</span>
                </div>
                <h4 className="font-medium text-gray-800">Track Status</h4>
                <p className="text-sm text-gray-600">Monitor in dashboard</p>
              </div>
            </div>
          </div>

          {/* Selection Criteria */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Selection Criteria</h3>
            <div className="bg-yellow-50 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">40%</div>
                  <div className="text-sm text-gray-600">Academic Performance</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">35%</div>
                  <div className="text-sm text-gray-600">Project/Portfolio Quality</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">25%</div>
                  <div className="text-sm text-gray-600">Personal Statement</div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t">
            <button
              onClick={onApply}
              disabled={daysRemaining <= 0}
              className={`flex-1 ${
                daysRemaining <= 0
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              } text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center`}
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.034 0-3.9.785-5.291 2.073M6.343 6.343A8 8 0 1012 4a7.97 7.97 0 00-5.657 2.343z" />
              </svg>
              {daysRemaining <= 0 ? 'Application Closed' : 'Apply Now'}
            </button>
            <button
              onClick={() => window.open(`mailto:?subject=Scholarship Opportunity: ${scholarship.name}&body=Check out this scholarship: ${scholarship.name} - ${scholarship.amount}`, '_blank')}
              className="bg-gray-100 text-gray-700 font-semibold py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors duration-200 flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
              Share
            </button>
            <button
              onClick={onClose}
              className="bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-gray-700 transition-colors duration-200"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipDetails;
