import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getApplicationById, updateApplicationStatus } from "../services/applicationService";
import { ArrowLeftIcon, DocumentIcon } from "@heroicons/react/24/outline";
import toast, { Toaster } from "react-hot-toast";


const ApplicationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [applicant, setApplicant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchApplicant();
  }, [id]);

  const fetchApplicant = async () => {
    try {
      setLoading(true);
      const response = await getApplicationById(id);
      if (response.status === 200) {
        setApplicant(response.data);
      } else {
        console.error("Invalid response:", response);
      }
    } catch (error) {
      console.error("Error fetching applicant:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async () => {
    try {
      setUpdating(true);
      const response = await updateApplicationStatus(id, applicant.status);
      if (response.status === 200) {
        // alert("Application status updated successfully!");
        toast.success("Application Status Updated Successfully")
        setTimeout(() =>  navigate('/applications') , 1500)
       
      } else {
        toast.error("Failed to update status. Please try again.");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Something went wrong while updating status.");
    } finally {
      setUpdating(false);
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
        <p className="text-gray-600 text-lg">Loading applicant details...</p>
      </div>
    );
  }

  if (!applicant) {
    return (
      <div className="p-6 text-center text-gray-500">
        Applicant not found or failed to load.
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-700 hover:text-blue-600 mb-4"
      >
        <ArrowLeftIcon className="h-5 w-5 mr-1" /> Back
      </button>
            <Toaster position="top-center" reverseOrder={false} />
      

      {/* Header */}
      <h2 className="text-2xl font-semibold mb-2">Applicant Details</h2>
      <p className="text-gray-500 mb-6">Review and manage this application</p>

      {/* Applicant Info */}
      <div className="bg-white rounded-xl shadow p-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-gray-600 text-sm">Full Name</p>
            <h3 className="text-lg font-medium">{applicant.name}</h3>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Email</p>
            <h3 className="text-lg font-medium">{applicant.email}</h3>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Phone</p>
            <h3 className="text-lg font-medium">{applicant.phone}</h3>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Applied Role</p>
            <h3 className="text-lg font-medium">{applicant.jobId?.title || "N/A"}</h3>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Applied On</p>
            <h3 className="text-lg font-medium">{formatDate(applicant.appliedDate)}</h3>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Resume</p>
            <a
              href={`http://localhost:5000/${applicant.resumePath}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline flex items-center gap-1"
            >
              <DocumentIcon className="h-4 w-4" /> View Resume
            </a>
          </div>
        </div>

        {/* Status Update */}
        <div className="mt-6 border-t pt-6">
          <label className="block text-gray-600 text-sm mb-2">
            Application Status
          </label>
          <select
            value={applicant.status}
            onChange={(e) => setApplicant({ ...applicant, status: e.target.value })}
            className="border rounded-md px-3 py-2 text-gray-700 min-w-[200px]"
          >
            <option value="pending">Pending</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="hired">Hired</option>
            <option value="rejected">Rejected</option>
          </select>

          <button
            onClick={handleStatusUpdate}
            disabled={updating}
            className={`ml-4 px-4 py-2 rounded-md text-white ${
              updating ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {updating ? "Updating..." : "Update Status"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationDetails;
