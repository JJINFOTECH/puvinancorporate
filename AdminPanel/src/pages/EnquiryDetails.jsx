import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getEnquiryById } from "../services/enquiryService";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";

const EnquiryDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [enquiry, setEnquiry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEnquiry();
  }, [id]);

  const fetchEnquiry = async () => {
    try {
      setLoading(true);
      const response = await getEnquiryById(id);
      console.log("Fetched enquiry:", response.data);

      if (response.status === 200 && response.data) {
        setEnquiry(response.data);
      } else {
        console.error("Invalid response structure:", response);
      }
    } catch (error) {
      console.error("Error fetching enquiry:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "Invalid Date";
    }
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center h-64">
        <p className="text-gray-600 text-lg">Loading enquiry details...</p>
      </div>
    );
  }

  if (!enquiry) {
    return (
      <div className="p-6 text-center text-gray-500">
        Enquiry not found or failed to load.
      </div>
    );
  }

  return (
    <div className="p-6">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-700 hover:text-blue-600 mb-4"
      >
        <ArrowLeftIcon className="h-5 w-5 mr-1" /> Back
      </button>

      <h2 className="text-2xl font-semibold mb-2">Enquiry Details</h2>
      <p className="text-gray-500 mb-6">View user enquiry details</p>

      <div className="bg-white rounded-xl shadow p-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-gray-600 text-sm">Full Name</p>
            <h3 className="text-lg font-medium">
              {enquiry.firstName} {enquiry.lastName}
            </h3>
          </div>

          <div>
            <p className="text-gray-600 text-sm">Email</p>
            <h3 className="text-lg font-medium">{enquiry.emailId}</h3>
          </div>

          <div>
            <p className="text-gray-600 text-sm">Phone</p>
            <h3 className="text-lg font-medium">{enquiry.phone}</h3>
          </div>

          <div className="col-span-2">
            <p className="text-gray-600 text-sm">Message</p>
            <h3 className="text-lg font-medium ">
              {enquiry.message}
            </h3>
          </div>

          {/* <div>
            <p className="text-gray-600 text-sm">Page URL</p>
            <a
              href={enquiry.pageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {enquiry.pageUrl}
            </a>
          </div> */}

          <div>
            <p className="text-gray-600 text-sm">Created On</p>
            <h3 className="text-lg font-medium">
              {formatDate(enquiry.createdAt)}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnquiryDetails;
