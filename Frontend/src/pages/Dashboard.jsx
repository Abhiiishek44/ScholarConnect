import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, updateUserProfile, loading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john.doe@email.com',
    phone: user?.phone || '+91 9876543210',
    dateOfBirth: user?.dateOfBirth || '1999-05-15',
    address: user?.address || '123 Main Street, Mumbai, Maharashtra',
    institution: user?.institution || 'Mumbai University',
    course: user?.course || 'Computer Science',
    year: user?.year || '3rd Year',
    gpa: user?.gpa || '8.5',
    interests: user?.interests || 'Technology, Innovation, Research',
    bio: user?.bio || 'Passionate computer science student interested in AI and machine learning.'
  });
  const [activeTab, setActiveTab] = useState('profile');
  const [uploadingDoc, setUploadingDoc] = useState(null);
  
  const [documents, setDocuments] = useState({
    marksheet: user?.documents?.marksheet || null,
    casteCertificate: user?.documents?.casteCertificate || null,
    collegeIdCard: user?.documents?.collegeIdCard || null
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-blue-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 font-medium">Error: User data not found</p>
        </div>
      </div>
    );
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    const updatedData = { ...formData, documents };
    updateUserProfile(updatedData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || 'John Doe',
      email: user?.email || 'john.doe@email.com',
      phone: user?.phone || '+91 9876543210',
      dateOfBirth: user?.dateOfBirth || '1999-05-15',
      address: user?.address || '123 Main Street, Mumbai, Maharashtra',
      institution: user?.institution || 'Mumbai University',
      course: user?.course || 'Computer Science',
      year: user?.year || '3rd Year',
      gpa: user?.gpa || '8.5',
      interests: user?.interests || 'Technology, Innovation, Research',
      bio: user?.bio || 'Passionate computer science student interested in AI and machine learning.'
    });
    setDocuments({
      marksheet: user?.documents?.marksheet || null,
      casteCertificate: user?.documents?.casteCertificate || null,
      collegeIdCard: user?.documents?.collegeIdCard || null
    });
    setIsEditing(false);
  };

  const handleFileUpload = async (docType, file) => {
    if (!file) return;
    
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      alert('Please upload only JPG, PNG, or PDF files');
      return;
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('File size should be less than 5MB');
      return;
    }

    setUploadingDoc(docType);
    
    // Simulate file upload
    setTimeout(() => {
      const fileUrl = URL.createObjectURL(file);
      setDocuments(prev => ({
        ...prev,
        [docType]: {
          name: file.name,
          url: fileUrl,
          type: file.type,
          uploadDate: new Date().toISOString()
        }
      }));
      setUploadingDoc(null);
    }, 2000);
  };

  const handleRemoveDocument = (docType) => {
    setDocuments(prev => ({
      ...prev,
      [docType]: null
    }));
  };

  const appliedScholarships = [
    { name: 'Tech Innovators Scholarship', status: 'Pending', amount: '₹8,50,000', appliedDate: '2025-08-15' },
    { name: 'Future Leaders Grant', status: 'Approved', amount: '₹4,25,000', appliedDate: '2025-07-20' },
    { name: 'Creative Minds Award', status: 'Under Review', amount: '₹6,35,000', appliedDate: '2025-09-01' }
  ];

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'under review': return 'text-blue-600 bg-blue-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-4 md:py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center w-full sm:w-auto">
              <div className="bg-blue-100 rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mr-3 md:mr-4 flex-shrink-0">
                <span className="text-blue-600 font-bold text-lg md:text-2xl">
                  {formData.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-xl md:text-3xl font-bold text-blue-700 truncate">Welcome, {formData.name}!</h1>
                <p className="text-gray-600 text-sm md:text-base truncate">{formData.course} • {formData.institution}</p>
              </div>
            </div>
            <div className="text-left sm:text-right w-full sm:w-auto">
              <p className="text-xs md:text-sm text-gray-500">Last login</p>
              <p className="text-blue-600 font-medium text-sm md:text-base">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-6 md:mb-8">
          <div className="flex flex-wrap border-b overflow-x-auto">
            <button
              onClick={() => setActiveTab('profile')}
              className={`px-3 md:px-6 py-3 md:py-4 font-medium text-sm md:text-base whitespace-nowrap ${
                activeTab === 'profile'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Profile Info
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`px-3 md:px-6 py-3 md:py-4 font-medium text-sm md:text-base whitespace-nowrap ${
                activeTab === 'documents'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Documents
            </button>
            <button
              onClick={() => setActiveTab('scholarships')}
              className={`px-3 md:px-6 py-3 md:py-4 font-medium text-sm md:text-base whitespace-nowrap ${
                activeTab === 'scholarships'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Scholarships
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 md:px-6 py-3 md:py-4 font-medium text-sm md:text-base whitespace-nowrap ${
                activeTab === 'analytics'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Analytics
            </button>
          </div>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div className="p-4 md:p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 md:mb-6 gap-4">
                <h2 className="text-xl md:text-2xl font-bold text-blue-700">Profile Information</h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm md:text-base"
                  >
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto">
                    <button
                      onClick={handleSave}
                      className="w-full sm:w-auto bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 text-sm md:text-base"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={handleCancel}
                      className="w-full sm:w-auto bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-200 text-sm md:text-base"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Personal Information</h3>
                  
                  <div>
                    <label className="block text-gray-600 font-medium mb-2">Full Name</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    ) : (
                      <p className="text-gray-800">{formData.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-600 font-medium mb-2">Email</label>
                    {isEditing ? (
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    ) : (
                      <p className="text-gray-800">{formData.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-600 font-medium mb-2">Phone</label>
                    {isEditing ? (
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    ) : (
                      <p className="text-gray-800">{formData.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-600 font-medium mb-2">Date of Birth</label>
                    {isEditing ? (
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    ) : (
                      <p className="text-gray-800">{new Date(formData.dateOfBirth).toLocaleDateString()}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-600 font-medium mb-2">Address</label>
                    {isEditing ? (
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    ) : (
                      <p className="text-gray-800">{formData.address}</p>
                    )}
                  </div>
                </div>

                {/* Academic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Academic Information</h3>
                  
                  <div>
                    <label className="block text-gray-600 font-medium mb-2">Institution</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="institution"
                        value={formData.institution}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    ) : (
                      <p className="text-gray-800">{formData.institution}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-600 font-medium mb-2">Course</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="course"
                        value={formData.course}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    ) : (
                      <p className="text-gray-800">{formData.course}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-600 font-medium mb-2">Year of Study</label>
                    {isEditing ? (
                      <select
                        name="year"
                        value={formData.year}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      >
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                        <option value="Graduate">Graduate</option>
                        <option value="Post Graduate">Post Graduate</option>
                      </select>
                    ) : (
                      <p className="text-gray-800">{formData.year}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-600 font-medium mb-2">GPA/Percentage</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="gpa"
                        value={formData.gpa}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      />
                    ) : (
                      <p className="text-gray-800">{formData.gpa}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-600 font-medium mb-2">Interests</label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="interests"
                        value={formData.interests}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="e.g., Technology, Research, Arts"
                      />
                    ) : (
                      <p className="text-gray-800">{formData.interests}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-600 font-medium mb-2">Bio</label>
                    {isEditing ? (
                      <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleInputChange}
                        rows="4"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Tell us about yourself..."
                      />
                    ) : (
                      <p className="text-gray-800">{formData.bio}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div className="p-4 md:p-6">
              <h2 className="text-xl md:text-2xl font-bold text-blue-700 mb-4 md:mb-6">Document Management</h2>
              <p className="text-gray-600 mb-6 md:mb-8 text-sm md:text-base">Upload and manage your important documents for scholarship applications.</p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {/* Marksheet Upload */}
                <div className="bg-gray-50 rounded-lg p-4 md:p-6 border border-gray-200">
                  <div className="text-center">
                    <div className="bg-blue-100 rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-3 md:mb-4">
                      <svg className="w-6 h-6 md:w-8 md:h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h3 className="text-base md:text-lg font-semibold text-gray-800 mb-2">Marksheet</h3>
                    <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4">Upload your latest academic marksheet</p>
                    
                    {documents.marksheet ? (
                      <div className="space-y-3">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <p className="text-green-700 font-medium text-sm">{documents.marksheet.name}</p>
                          <p className="text-green-600 text-xs">Uploaded on {new Date(documents.marksheet.uploadDate).toLocaleDateString()}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => window.open(documents.marksheet.url, '_blank')}
                            className="flex-1 bg-blue-600 text-white text-sm py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleRemoveDocument('marksheet')}
                            className="bg-red-600 text-white text-sm py-2 px-3 rounded-lg hover:bg-red-700 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {uploadingDoc === 'marksheet' ? (
                          <div className="flex items-center justify-center py-4">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                            <span className="ml-2 text-blue-600 text-sm">Uploading...</span>
                          </div>
                        ) : (
                          <label className="cursor-pointer bg-blue-600 text-white text-sm py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors inline-block">
                            Upload Marksheet
                            <input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png"
                              onChange={(e) => handleFileUpload('marksheet', e.target.files[0])}
                              className="hidden"
                            />
                          </label>
                        )}
                        <p className="text-xs text-gray-500">PDF, JPG, PNG (Max 5MB)</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Caste Certificate Upload */}
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="text-center">
                    <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Caste Certificate</h3>
                    <p className="text-sm text-gray-600 mb-4">Upload your caste certificate (if applicable)</p>
                    
                    {documents.casteCertificate ? (
                      <div className="space-y-3">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <p className="text-green-700 font-medium text-sm">{documents.casteCertificate.name}</p>
                          <p className="text-green-600 text-xs">Uploaded on {new Date(documents.casteCertificate.uploadDate).toLocaleDateString()}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => window.open(documents.casteCertificate.url, '_blank')}
                            className="flex-1 bg-blue-600 text-white text-sm py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleRemoveDocument('casteCertificate')}
                            className="bg-red-600 text-white text-sm py-2 px-3 rounded-lg hover:bg-red-700 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {uploadingDoc === 'casteCertificate' ? (
                          <div className="flex items-center justify-center py-4">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600"></div>
                            <span className="ml-2 text-purple-600 text-sm">Uploading...</span>
                          </div>
                        ) : (
                          <label className="cursor-pointer bg-purple-600 text-white text-sm py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors inline-block">
                            Upload Certificate
                            <input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png"
                              onChange={(e) => handleFileUpload('casteCertificate', e.target.files[0])}
                              className="hidden"
                            />
                          </label>
                        )}
                        <p className="text-xs text-gray-500">PDF, JPG, PNG (Max 5MB)</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* College ID Card Upload */}
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <div className="text-center">
                    <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">College ID Card</h3>
                    <p className="text-sm text-gray-600 mb-4">Upload your college identification card</p>
                    
                    {documents.collegeIdCard ? (
                      <div className="space-y-3">
                        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                          <p className="text-green-700 font-medium text-sm">{documents.collegeIdCard.name}</p>
                          <p className="text-green-600 text-xs">Uploaded on {new Date(documents.collegeIdCard.uploadDate).toLocaleDateString()}</p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => window.open(documents.collegeIdCard.url, '_blank')}
                            className="flex-1 bg-blue-600 text-white text-sm py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleRemoveDocument('collegeIdCard')}
                            className="bg-red-600 text-white text-sm py-2 px-3 rounded-lg hover:bg-red-700 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {uploadingDoc === 'collegeIdCard' ? (
                          <div className="flex items-center justify-center py-4">
                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-600"></div>
                            <span className="ml-2 text-green-600 text-sm">Uploading...</span>
                          </div>
                        ) : (
                          <label className="cursor-pointer bg-green-600 text-white text-sm py-2 px-4 rounded-lg hover:bg-green-700 transition-colors inline-block">
                            Upload ID Card
                            <input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png"
                              onChange={(e) => handleFileUpload('collegeIdCard', e.target.files[0])}
                              className="hidden"
                            />
                          </label>
                        )}
                        <p className="text-xs text-gray-500">PDF, JPG, PNG (Max 5MB)</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Document Tips */}
              <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-blue-800 mb-3">📋 Document Upload Tips</h4>
                <ul className="text-blue-700 text-sm space-y-2">
                  <li>• Ensure documents are clear and readable</li>
                  <li>• Upload high-quality scans (300 DPI recommended)</li>
                  <li>• File size should be under 5MB</li>
                  <li>• Accepted formats: PDF, JPG, PNG</li>
                  <li>• Keep original documents safe for verification</li>
                </ul>
              </div>
            </div>
          )}

          {/* Scholarships Tab */}
          {activeTab === 'scholarships' && (
            <div className="p-4 md:p-6">
              <h2 className="text-xl md:text-2xl font-bold text-blue-700 mb-4 md:mb-6">Applied Scholarships</h2>
              <div className="space-y-3 md:space-y-4">
                {appliedScholarships.map((scholarship, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-3 md:p-4 border border-gray-200">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base md:text-lg font-semibold text-blue-600 mb-1 md:mb-2 truncate">{scholarship.name}</h3>
                        <p className="text-gray-600 text-xs md:text-sm">Applied on: {new Date(scholarship.appliedDate).toLocaleDateString()}</p>
                        <p className="text-green-600 font-semibold text-base md:text-lg mt-1 md:mt-2">{scholarship.amount}</p>
                      </div>
                      <div className="flex-shrink-0">
                        <span className={`px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-medium ${getStatusColor(scholarship.status)}`}>
                          {scholarship.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="p-4 md:p-6">
              <h2 className="text-xl md:text-2xl font-bold text-blue-700 mb-4 md:mb-6">Your Analytics</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                <div className="bg-blue-50 rounded-lg p-4 md:p-6 text-center">
                  <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-1 md:mb-2">3</div>
                  <div className="text-gray-600 text-sm md:text-base">Total Applications</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 md:p-6 text-center">
                  <div className="text-2xl md:text-3xl font-bold text-green-600 mb-1 md:mb-2">1</div>
                  <div className="text-gray-600 text-sm md:text-base">Approved</div>
                </div>
                <div className="bg-yellow-50 rounded-lg p-4 md:p-6 text-center">
                  <div className="text-2xl md:text-3xl font-bold text-yellow-600 mb-1 md:mb-2">2</div>
                  <div className="text-gray-600 text-sm md:text-base">Pending/Under Review</div>
                </div>
              </div>
              
              <div className="mt-6 md:mt-8 bg-gray-50 rounded-lg p-4 md:p-6">
                <h3 className="text-base md:text-lg font-semibold text-gray-700 mb-3 md:mb-4">Success Rate</h3>
                <div className="w-full bg-gray-200 rounded-full h-3 md:h-4">
                  <div className="bg-green-600 h-3 md:h-4 rounded-full" style={{width: '33.33%'}}></div>
                </div>
                <p className="text-xs md:text-sm text-gray-600 mt-2">33.33% success rate (1 out of 3 applications approved)</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
