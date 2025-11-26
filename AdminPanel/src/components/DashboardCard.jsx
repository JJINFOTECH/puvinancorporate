import React from "react";

const DashboardCard = ({ title, value, change, icon }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <h3 className="text-2xl font-semibold mt-1">{value}</h3>
        <p className="text-green-500 text-sm">{change}</p>
      </div>
      <div className="text-3xl">{icon}</div>
    </div>
  );
};

export default DashboardCard;
