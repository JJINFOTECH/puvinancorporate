import React from "react";
import { PieChart as RePieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const data = [
  { name: "Web Development", value: 35 },
  { name: "Mobile Apps", value: 25 },
  { name: "Consulting", value: 15 },
  { name: "Cloud Services", value: 20 },
  { name: "Other", value: 5 },
];

const COLORS = ["#22c55e", "#3b82f6", "#14b8a6", "#facc15", "#d1d5db"];

const PieChart = () => (
  <div className="bg-white p-4 rounded-xl shadow">
    <h3 className="font-semibold mb-4">Service Category Distribution</h3>
    <ResponsiveContainer width="100%" height={250}>
      <RePieChart>
        <Pie data={data} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </RePieChart>
    </ResponsiveContainer>
  </div>
);

export default PieChart;
