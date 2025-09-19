import React from 'react';

export default function Footer({ footerText }) {
  return (
    <footer className="h-[5%] border-t border-[#d1d5db] flex items-center justify-center text-sm text-center text-[#374151] p-2 bg-[#ffffff]">
      {footerText || 'Footer information goes here'}
    </footer>
  );
}



   {/* <div className="flex space-x-6 border-b border-gray-200 mb-4">
        <button
          onClick={() => setActiveTab("uploaded")}
          className={`pb-2 text-sm font-medium ${
            activeTab === "uploaded"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Uploaded Letters
        </button>
       <button
    onClick={() => setActiveTab("create")}
    className={`pb-2 text-sm font-medium ${
      activeTab === "create"
        ? "border-b-2 border-blue-600 text-blue-600"
        : "text-gray-500 hover:text-gray-700"
    }`}
  >
    Create Letter
  </button>
        <button
          onClick={() => setActiveTab("requests")}
          className={`pb-2 text-sm font-medium ${
            activeTab === "requests"
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Letter Requests
        </button>
      </div> */}