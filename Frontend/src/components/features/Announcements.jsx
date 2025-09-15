import React, { useState, useEffect } from 'react';

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [filter, setFilter] = useState('all');

  const mockAnnouncements = [
    {
      id: 1,
      type: 'scholarship',
      title: 'New Merit-Based Scholarship Program Launched',
      content: 'We are excited to announce the launch of our new Merit-Based Excellence Award program. This scholarship is designed to support outstanding students who have demonstrated exceptional academic performance with a GPA of 3.8 or higher. The scholarship amount is ₹2,50,000 and applications are open until December 15, 2025.',
      date: '2025-09-15',
      priority: 'high',
      author: 'ScholarConnect Team',
      tags: ['merit-based', 'academic', 'new-program'],
      image: null,
      isNew: true
    },
    {
      id: 2,
      type: 'deadline',
      title: 'Upcoming Application Deadlines - Don\'t Miss Out!',
      content: 'Several scholarship application deadlines are approaching. Please note the following important dates: Tech Innovators Scholarship (Dec 15), Future Leaders Grant (Jan 10), Creative Minds Award (Nov 30). Make sure to submit your applications before these deadlines.',
      date: '2025-09-14',
      priority: 'urgent',
      author: 'Admissions Office',
      tags: ['deadlines', 'applications', 'reminder'],
      image: null,
      isNew: true
    },
    {
      id: 3,
      type: 'update',
      title: 'Enhanced Application Process - Now Mobile Friendly',
      content: 'We have updated our scholarship application process to be more user-friendly and mobile responsive. You can now complete your applications on any device. We have also added document upload features and real-time application tracking.',
      date: '2025-09-13',
      priority: 'medium',
      author: 'Technical Team',
      tags: ['update', 'mobile', 'user-experience'],
      image: null,
      isNew: false
    },
    {
      id: 4,
      type: 'success',
      title: 'September 2025 Scholarship Winners Announced',
      content: 'Congratulations to all 52 students who received scholarships this month! The total amount distributed was ₹1.2 crores across various scholarship programs. We are proud to support these talented students in their educational journey.',
      date: '2025-09-12',
      priority: 'low',
      author: 'Awards Committee',
      tags: ['winners', 'congratulations', 'success-stories'],
      image: null,
      isNew: false
    },
    {
      id: 5,
      type: 'policy',
      title: 'Updated Eligibility Criteria for International Students',
      content: 'We have expanded our scholarship programs to include international students. New eligibility criteria have been established for non-resident students. Additional documentation requirements and language proficiency standards have been implemented.',
      date: '2025-09-10',
      priority: 'medium',
      author: 'Policy Committee',
      tags: ['international', 'eligibility', 'policy-update'],
      image: null,
      isNew: false
    },
    {
      id: 6,
      type: 'workshop',
      title: 'Free Workshop: "How to Write Winning Scholarship Essays"',
      content: 'Join our free online workshop on September 25th at 6 PM IST. Learn from successful scholarship recipients and expert advisors. Topics include essay structure, storytelling techniques, and common mistakes to avoid. Registration is required.',
      date: '2025-09-08',
      priority: 'medium',
      author: 'Student Success Team',
      tags: ['workshop', 'essay-writing', 'free-event'],
      image: null,
      isNew: false
    }
  ];

  useEffect(() => {
    setAnnouncements(mockAnnouncements);
  }, []);

  const filteredAnnouncements = announcements.filter(announcement => {
    if (filter === 'all') return true;
    return announcement.type === filter;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'border-l-red-500 bg-red-50';
      case 'high': return 'border-l-orange-500 bg-orange-50';
      case 'medium': return 'border-l-blue-500 bg-blue-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'scholarship':
        return '🎓';
      case 'deadline':
        return '⏰';
      case 'update':
        return '🔄';
      case 'success':
        return '🏆';
      case 'policy':
        return '📋';
      case 'workshop':
        return '📚';
      default:
        return '📢';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'scholarship': return 'New Scholarship';
      case 'deadline': return 'Deadline Alert';
      case 'update': return 'System Update';
      case 'success': return 'Success Story';
      case 'policy': return 'Policy Update';
      case 'workshop': return 'Workshop';
      default: return 'Announcement';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center mb-3 md:mb-0">
          <span className="text-2xl mr-2">📢</span>
          <h2 className="text-xl md:text-2xl font-bold text-blue-700">Latest Announcements</h2>
        </div>
        
        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'all' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('scholarship')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'scholarship' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Scholarships
          </button>
          <button
            onClick={() => setFilter('deadline')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'deadline' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Deadlines
          </button>
          <button
            onClick={() => setFilter('update')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'update' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Updates
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredAnnouncements.map((announcement) => (
          <div
            key={announcement.id}
            className={`border-l-4 p-4 rounded-r-lg ${getPriorityColor(announcement.priority)} hover:shadow-md transition-shadow`}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <span className="text-lg mr-2">{getTypeIcon(announcement.type)}</span>
                  <span className="bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-600">
                    {getTypeLabel(announcement.type)}
                  </span>
                  {announcement.isNew && (
                    <span className="ml-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                      NEW
                    </span>
                  )}
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {announcement.title}
                </h3>
                
                <p className="text-gray-600 text-sm md:text-base mb-3 leading-relaxed">
                  {announcement.content}
                </p>
                
                <div className="flex flex-wrap items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4 mb-2 md:mb-0">
                    <span>By {announcement.author}</span>
                    <span>•</span>
                    <span>{new Date(announcement.date).toLocaleDateString()}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {announcement.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-200 text-gray-600 px-2 py-1 rounded text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredAnnouncements.length === 0 && (
        <div className="text-center py-8">
          <span className="text-4xl mb-4 block">📭</span>
          <h3 className="text-lg font-medium text-gray-600 mb-2">No Announcements Found</h3>
          <p className="text-gray-500">No announcements match the selected filter.</p>
        </div>
      )}
    </div>
  );
};

export default Announcements;
