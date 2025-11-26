import React, { useEffect, useState } from "react";
import {
  BellIcon,
  MagnifyingGlassIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";

const Navbar = () => {
  const [user, setUser] = useState({ name: "Admin User", role: "Super Admin" });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser({
          name: parsedUser.name || "Admin User",
          role: parsedUser.role || "Super Admin",
        });
      } catch (error) {
        console.error("Error parsing user from localStorage:", error);
      }
    }
  }, []);

  return (
    <div className="flex justify-between items-center bg-white p-4 shadow-sm">
      <h1 className="text-xl font-semibold"></h1>

      <div className="flex items-center gap-4">
        {/* <div className="relative">
          <MagnifyingGlassIcon className="h-5 w-5 absolute left-2 top-1 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-8 pr-3 py-1 border rounded-md text-sm focus:outline-green-500"
          />
        </div> */}

        <BellIcon className="h-6 w-6 text-gray-600 cursor-pointer" />

        <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
          <UserCircleIcon className="h-6 w-6 mr-1 text-green-600" />
          <div className="text-sm">
            <p className="font-medium">{user.name}</p>
            <p className="text-xs text-gray-500">{user.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
