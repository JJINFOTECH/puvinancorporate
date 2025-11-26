import React from "react";
import AdminLayout from "../layouts/AdminLayout";
import DashboardCard from "../components/DashboardCard";
import BarChart from "../components/BarChart";
import PieChart from "../components/PieChart";
import QuickActions from "../components/QuickActions";

const Dashboard = () => {
  const cards = [
    { title: "Total Applicants", value: "142", change: "+12%", icon: "👤" },
    { title: "Active Job Posts", value: "8", change: "+2", icon: "💼" },
    { title: "Active Services", value: "15", change: "0", icon: "🛠️" },
    { title: "Products Listed", value: "23", change: "+5", icon: "📦" },
  ];

  return (
    // <AdminLayout>
    <>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {cards.map((c, i) => (
          <DashboardCard key={i} {...c} />
        ))}
      </div>
      {/* <QuickActions /> */}
      <div className="grid grid-cols-2 gap-6 mt-6">
        <BarChart />
        <PieChart />
      </div>
    {/* </AdminLayout> */}
    </>
  );
};

export default Dashboard;
