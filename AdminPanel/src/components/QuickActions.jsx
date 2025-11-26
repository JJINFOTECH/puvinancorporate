import React from "react";

const QuickActions = () => {
  return (
    <div className="bg-white p-4 rounded-xl shadow mt-4">
      <h2 className="font-semibold text-lg mb-3">Quick Actions</h2>
      <div className="flex gap-3">
        <button className="bg-green-600 text-white px-4 py-2 rounded-md">+ Add Job Post</button>
        <button className="bg-gray-200 px-4 py-2 rounded-md">View All Applicants</button>
        <button className="bg-gray-200 px-4 py-2 rounded-md">Manage Services</button>
      </div>
    </div>
  );
};

export default QuickActions;
