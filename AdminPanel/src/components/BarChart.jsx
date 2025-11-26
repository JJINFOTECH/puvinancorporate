import React from "react";
import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { month: "Jun", applications: 40 },
  { month: "Jul", applications: 55 },
  { month: "Aug", applications: 35 },
  { month: "Sep", applications: 60 },
  { month: "Oct", applications: 50 },
  { month: "Nov", applications: 65 },
];

const BarChart = () => (
  <div className="bg-white p-4 rounded-xl shadow">
    <h3 className="font-semibold mb-4">Application Trends (Last 6 Months)</h3>
    <ResponsiveContainer width="100%" height={250}>
      <ReBarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="applications" fill="#22c55e" />
      </ReBarChart>
    </ResponsiveContainer>
  </div>
);

export default BarChart;
