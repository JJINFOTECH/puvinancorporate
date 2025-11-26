import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  HomeIcon,
  BriefcaseIcon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
  CubeIcon,
  UsersIcon,
} from "@heroicons/react/24/outline";
import Puvinan_Logo from '../assets/puvinan_logo.png';

const Sidebar = () => {

  const navigate = useNavigate();
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <HomeIcon className="h-5 w-5" /> },
    { name: "Career Management", path: "/career-management", icon: <BriefcaseIcon className="h-5 w-5" /> },
    { name: "Applications", path: "/applications", icon: <ClipboardDocumentListIcon className="h-5 w-5" /> },
    // { name: "Services", path: "/services", icon: <Cog6ToothIcon className="h-5 w-5" /> },
    // { name: "Products", path: "/products", icon: <CubeIcon className="h-5 w-5" /> },
    // { name: "Users", path: "/users", icon: <UsersIcon className="h-5 w-5" /> },
    {name : "Enquiries" , path : "/enquiry" ,icon :  <CubeIcon className="h-5 w-5" /> },
    { name: "Settings", path: "/settings", icon: <Cog6ToothIcon className="h-5 w-5" /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  }

  return (
    <aside className="w-54 bg-gray-900 text-white flex flex-col">
      <div className="px-6 py-4 text-lg font-semibold text-green-400">
        {/* Puvinan Infotech */}
        <img
        src={Puvinan_Logo}
        className="h-20 w-60"
        >
        </img>
        <p className="text-lg ml-8 text-gray-300 -mt-5 mb-10 font-extrabold">Admin Panel</p>
      </div>
      <nav className="flex-1 px-2 space-y-2">
        {menuItems.map((item, i) => (
          <NavLink
            key={i}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2 rounded-md cursor-pointer transition ${
                isActive
                  ? "bg-green-600 text-white"
                  : "text-gray-300 hover:bg-green-600 hover:text-white"
              }`
            }
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div 
      onClick={handleLogout}
      className="px-6 py-4 border-t border-gray-700 text-gray-400 cursor-pointer hover:text-white">
        Logout
      </div>
    </aside>
  );
};

export default Sidebar;
