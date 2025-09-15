import React, { useState, useEffect } from 'react';

const NotificationBanner = () => {
  const [notifications, setNotifications] = useState([]);
  const [currentNotification, setCurrentNotification] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const mockNotifications = [
    {
      id: 1,
      type: 'announcement',
      title: 'New Scholarship Alert!',
      message: 'Tech Innovation Scholarship 2025 applications are now open. Apply before December 31st.',
      priority: 'high',
      date: '2025-09-15',
      link: '/scholarships'
    },
    {
      id: 2,
      type: 'deadline',
      title: 'Application Deadline Reminder',
      message: 'Merit-Based Excellence Award deadline is approaching - Only 5 days left!',
      priority: 'urgent',
      date: '2025-09-14',
      link: '/scholarships'
    },
    {
      id: 3,
      type: 'update',
      title: 'Scholarship Program Update',
      message: 'Women in STEM Grant now includes additional support for research projects.',
      priority: 'medium',
      date: '2025-09-13',
      link: '/scholarships'
    },
    {
      id: 4,
      type: 'announcement',
      title: 'Success Story',
      message: 'Congratulations to 50+ students who received scholarships this month!',
      priority: 'low',
      date: '2025-09-12',
      link: '/about'
    }
  ];

  useEffect(() => {
    setNotifications(mockNotifications);
  }, []);

  useEffect(() => {
    if (notifications.length > 1) {
      const interval = setInterval(() => {
        setCurrentNotification((prev) => 
          prev === notifications.length - 1 ? 0 : prev + 1
        );
      }, 5000); // Change notification every 5 seconds

      return () => clearInterval(interval);
    }
  }, [notifications.length]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 border-red-500 text-red-800';
      case 'high': return 'bg-orange-100 border-orange-500 text-orange-800';
      case 'medium': return 'bg-blue-100 border-blue-500 text-blue-800';
      case 'low': return 'bg-green-100 border-green-500 text-green-800';
      default: return 'bg-gray-100 border-gray-500 text-gray-800';
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'announcement':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        );
      case 'deadline':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
      case 'update':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  if (!isVisible || notifications.length === 0) return null;

  const notification = notifications[currentNotification];

  return (
    <div className={`border-l-4 p-4 ${getPriorityColor(notification.priority)} relative`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          {getIcon(notification.type)}
        </div>
        <div className="ml-3 flex-1">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className="text-sm font-medium">{notification.title}</h3>
              <p className="text-sm mt-1">{notification.message}</p>
              <p className="text-xs mt-1 opacity-75">{new Date(notification.date).toLocaleDateString()}</p>
            </div>
            <div className="flex items-center space-x-2 ml-4">
              {notification.link && (
                <a
                  href={notification.link}
                  className="text-sm font-medium hover:underline"
                >
                  View →
                </a>
              )}
              <button
                onClick={() => setIsVisible(false)}
                className="text-sm opacity-75 hover:opacity-100"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Notification indicator dots */}
      {notifications.length > 1 && (
        <div className="flex justify-center mt-2 space-x-1">
          {notifications.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentNotification(index)}
              className={`w-2 h-2 rounded-full ${
                index === currentNotification ? 'bg-current' : 'bg-current opacity-30'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationBanner;
