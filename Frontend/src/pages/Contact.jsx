import React from 'react';

const Contact = () => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <section className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-10">
          <h2 className="text-4xl font-bold text-blue-700 mb-6 text-center">Contact Us</h2>
          <p className="text-lg text-gray-700 mb-8 text-center">
            Have questions? We'd love to hear from you.<br />Fill out the form below and our team will get back to you soon.
          </p>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Name</label>
              <input type="text" id="name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Your Name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email</label>
              <input type="email" id="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="you@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Message</label>
              <textarea id="message" rows="5" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Type your message here..."></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg shadow hover:bg-blue-700 transition">
              Send Message
            </button>
          </form>
          <div className="mt-10 text-center text-gray-500">
            <div className="mb-2">
              <span className="font-semibold text-gray-700">Email:</span> info@scholarconnect.com
            </div>
            <div className="mb-2">
              <span className="font-semibold text-gray-700">Phone:</span> +91-98765-43210
            </div>
            <div>
              <span className="font-semibold text-gray-700">Address:</span> 123 Education St, Learning City, India
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
