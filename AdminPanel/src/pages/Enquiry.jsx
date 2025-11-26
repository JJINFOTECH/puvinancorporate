import React, { useEffect, useState } from "react";
import { EyeIcon, DocumentIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import { getEnquiry } from "../services/enquiryService";

const Enquiry = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadEnquiryData();
  }, []);

  const loadEnquiryData = async () => {
    try {
      setLoading(true);
      const response = await getEnquiry();
      console.log("API Response:", response);

      if (response && response.data.status === "success" && Array.isArray(response.data.data)) {
        setEnquiries(response.data.data);
      } else {
        console.log("Unexpected response format:", response);
        setEnquiries([]);
      }
    } catch (error) {
      console.log("Error fetching Enquiries:", error);
      setEnquiries([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <p className="text-lg text-gray-600">Loading Enquiries...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Enquiry Management</h2>
      </div>

      <div className="bg-white shadow rounded-xl overflow-x-auto">
        <table className="min-w-full text-left">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Name</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Email</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Phone</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Message</th>
              {/* <th className="py-3 px-4 text-sm font-semibold text-gray-600">Page URL</th> */}
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Date</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-600">Action</th>
            </tr>
          </thead>

          <tbody>
            {enquiries.length > 0 ? (
              enquiries.map((item) => (
                <tr key={item._id} className="border-b hover:bg-gray-50 transition">
                  <td className="py-3 px-4 font-medium">
                    {item.firstName} {item.lastName}
                  </td>
                  <td className="py-3 px-4">{item.emailId}</td>
                  <td className="py-3 px-4">{item.phone}</td>
                  <td className="py-3 px-4">{item.message}</td>
                  {/* <td className="py-3 px-4 text-blue-600">
                    <a href={item.pageUrl} target="_blank" rel="noreferrer">
                      {item.pageUrl}
                    </a>
                  </td> */}
                  <td className="py-3 px-4">{formatDate(item.createdAt)}</td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => navigate(`/enquiry/${item._id}`)}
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
                    <p className="text-lg">No enquiries found</p>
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

export default Enquiry;
