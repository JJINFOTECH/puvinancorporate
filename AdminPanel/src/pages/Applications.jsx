import React, { useEffect, useState } from "react";
import {
  ArrowDownTrayIcon,
  EyeIcon,
  DocumentIcon,
} from "@heroicons/react/24/outline";
import { getApplication } from "../services/applicationService";
import { useNavigate } from "react-router-dom";

const Applications = () => {
  const [filterRole, setFilterRole] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadApplicationData();
  }, []);

  const loadApplicationData = async () => {
    try {
      setLoading(true);
      // debugger
      const response = await getApplication();
      console.log("API Response:", response);

      if (response && response.data.status === "success" && Array.isArray(response.data.data)) {
        setApplications(response.data.data);
      } else {
        console.log("Unexpected response format:", response);
        setApplications([]);
      }
    } catch (error) {
      console.log('Error Fetching Application:', error);
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  const uniqueRoles = ["All", ...new Set(applications.map(app => app.jobId?.title).filter(Boolean))];

  const filteredApplications = applications.filter((app) => {
    const matchRole = filterRole === "All" || app.jobId?.title === filterRole;
    const matchStatus = filterStatus === "All" || app.status === filterStatus;
    return matchRole && matchStatus;
  });

  const total = applications.length;
  const pending = applications.filter((a) => a.status === "pending").length;
  const shortlisted = applications.filter((a) => a.status === "shortlisted").length;
  const hired = applications.filter((a) => a.status === "hired").length;
  const rejected = applications.filter((a) => a.status === "rejected").length;

  const getStatusColor = (status) => {
    switch (status) {
      case "shortlisted":
        return "bg-blue-100 text-blue-700";
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "hired":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return "Invalid Date";
    }
  };

  const capitalizeFirstLetter = (string) => {
    if (!string) return '';
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg text-gray-600">Loading applications...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Application Management</h2>
          <p className="text-gray-500">
            Track and manage candidate applications
          </p>
        </div>
        <button className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-200">
          <ArrowDownTrayIcon className="h-5 w-5" />
          Export
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4 mb-6">
        <div className="bg-white border rounded-xl p-4">
          <p className="text-gray-600 text-sm">Total Applications</p>
          <h3 className="text-2xl font-semibold mt-1">{total}</h3>
        </div>
        <div className="bg-white border rounded-xl p-4">
          <p className="text-gray-600 text-sm">Pending Review</p>
          <h3 className="text-2xl font-semibold mt-1">{pending}</h3>
        </div>
        <div className="bg-white border rounded-xl p-4">
          <p className="text-gray-600 text-sm">Shortlisted</p>
          <h3 className="text-2xl font-semibold mt-1">{shortlisted}</h3>
        </div>
        <div className="bg-white border rounded-xl p-4">
          <p className="text-gray-600 text-sm">Hired</p>
          <h3 className="text-2xl font-semibold mt-1">{hired}</h3>
        </div>
        <div className="bg-white border rounded-xl p-4">
          <p className="text-gray-600 text-sm">Rejected</p>
          <h3 className="text-2xl font-semibold mt-1">{rejected}</h3>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 rounded-xl p-4 flex flex-wrap gap-4 mb-6 justify-end">
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="border rounded-md px-3 py-2 text-gray-700 min-w-[150px]"
        >
          <option value="All">All Roles</option>
          {uniqueRoles.filter(role => role !== "All").map((role) => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border rounded-md px-3 py-2 text-gray-700 min-w-[150px]"
        >
          <option value="All">All Status</option>
          <option value="pending">Pending</option>
          <option value="shortlisted">Shortlisted</option>
          <option value="hired">Hired</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Applications Table */}
      <div className="bg-white shadow rounded-xl overflow-x-auto">
        <table className="min-w-full text-left">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Applicant Name</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Role Applied</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Phone</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Applied Date</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Resume</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Status</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredApplications.length > 0 ? (
              filteredApplications.map((app) => (
                <tr key={app._id} className="border-b hover:bg-gray-50 transition">
                  <td className="py-3 px-4">
                    <p className="font-medium">{app.name}</p>
                    <p className="text-gray-500 text-sm">{app.email}</p>
                  </td>
                  <td className="py-3 px-4">
                    {app.jobId?.title || "N/A"}
                  </td>
                  <td className="py-3 px-4">{app.phone}</td>
                  <td className="py-3 px-4">
                    {formatDate(app.appliedDate)}
                  </td>
                  <td className="py-3 px-4">
                    <a
                      href={`http://localhost:5000/${app.resumePath}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline flex items-center gap-1"
                    >
                      <DocumentIcon className="h-4 w-4" /> View
                    </a>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}
                    >
                      {capitalizeFirstLetter(app.status)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => navigate(`/applications/${app._id}`)}
                      className="flex items-center gap-1 text-gray-700 hover:text-blue-600 transition"
                    >
                      <EyeIcon className="h-5 w-5" /> View
                    </button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="py-8 text-center text-gray-500">
                  <div className="flex flex-col items-center justify-center">
                    <DocumentIcon className="h-12 w-12 text-gray-300 mb-2" />
                    <p className="text-lg">No applications found</p>
                    <p className="text-sm">
                      {applications.length === 0
                        ? "There are no applications yet."
                        : "No applications match the current filters."}
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Applications;