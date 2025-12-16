import React from "react";
import { Link, useLocation } from "react-router-dom";
import user from "../images/user.jpg";

const ContactDetail = () => {
  const location = useLocation();
  const { name, email, phone } = location.state?.contact || {};

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {/* Back Link */}
          <Link 
            to="/" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 text-sm"
          >
            ← Back to Contacts
          </Link>

          {/* Profile */}
          <div className="text-center mb-8">
            <img 
              src={user} 
              alt={name} 
              className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-gray-200"
            />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{name}</h1>
            <p className="text-gray-600">Contact Details</p>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <div>
              <div className="text-sm text-gray-500 mb-1">Email Address</div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-900">{email}</span>
              </div>
            </div>

            <div>
              <div className="text-sm text-gray-500 mb-1">Contact ID</div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                </svg>
                <span className="font-mono text-gray-900">{location.state?.contact.id || "N/A"}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex gap-3">
              <Link 
                to="/"
                className="flex-1 py-2 border border-gray-300 text-gray-700 text-center rounded hover:bg-gray-50"
              >
                Done
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetail;