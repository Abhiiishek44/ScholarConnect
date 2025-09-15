import React from 'react';
import { Announcements } from '../components';

const NotificationsPage = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-700 mb-3 md:mb-4">
            📢 Notifications & Announcements
          </h1>
          <p className="text-lg md:text-xl text-gray-600 px-4">
            Stay updated with the latest scholarship news, deadlines, and important announcements
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 text-center">
            <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">6</div>
            <div className="text-gray-600 text-sm md:text-base">Active Announcements</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 text-center">
            <div className="text-2xl md:text-3xl font-bold text-orange-600 mb-2">3</div>
            <div className="text-gray-600 text-sm md:text-base">Urgent Deadlines</div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 text-center">
            <div className="text-2xl md:text-3xl font-bold text-green-600 mb-2">2</div>
            <div className="text-gray-600 text-sm md:text-base">New Scholarships</div>
          </div>
        </div>

        {/* Main Announcements Component */}
        <Announcements />

        {/* Notification Settings */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-4 md:p-6">
          <h2 className="text-xl md:text-2xl font-bold text-blue-700 mb-4">
            📧 Notification Preferences
          </h2>
          <p className="text-gray-600 mb-4">
            Customize how you receive scholarship notifications and announcements.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <label className="flex items-center">
                <input type="checkbox" className="mr-3 text-blue-600" defaultChecked />
                <span className="text-gray-700">Email notifications for new scholarships</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-3 text-blue-600" defaultChecked />
                <span className="text-gray-700">Deadline reminders (7 days before)</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-3 text-blue-600" />
                <span className="text-gray-700">Weekly scholarship digest</span>
              </label>
            </div>
            
            <div className="space-y-3">
              <label className="flex items-center">
                <input type="checkbox" className="mr-3 text-blue-600" defaultChecked />
                <span className="text-gray-700">Application status updates</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-3 text-blue-600" />
                <span className="text-gray-700">Success stories and tips</span>
              </label>
              <label className="flex items-center">
                <input type="checkbox" className="mr-3 text-blue-600" />
                <span className="text-gray-700">SMS notifications for urgent deadlines</span>
              </label>
            </div>
          </div>
          
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Save Preferences
            </button>
            <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition-colors">
              Reset to Default
            </button>
          </div>
        </div>

        {/* Subscription Box */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 md:p-8 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            📬 Never Miss an Opportunity!
          </h2>
          <p className="text-blue-100 mb-6 text-sm md:text-base">
            Subscribe to our newsletter and get instant notifications about new scholarships, 
            deadlines, and exclusive opportunities delivered straight to your inbox.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Subscribe
            </button>
          </form>
          
          <p className="text-blue-100 text-xs mt-3">
            ✨ Join 10,000+ students who never miss scholarship opportunities
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
