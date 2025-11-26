import React, { useEffect, useState } from "react";
import {
  PencilIcon,
  TrashIcon,
  PlusIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import {
  getJobs,
  createJobPost,
  updateJobPost,
  deleteJobPost,
} from "../services/careerService"; 
import toast, { Toaster } from "react-hot-toast";


const CareerManagement = () => {
  const [jobs, setJobs] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    experience: "",
    deadline: "",
    category: "",
    description: "",
    status: true,
  });

  const categories = ["Design", "Development", "Infrastructure"];
  const experiences = ["1-3 years", "3-5 years", "4-8 years", "5+ years"];

  // ✅ Fetch jobs from API
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const res = await getJobs();
        if (res?.data?.status === "success") {
          setJobs(res.data.data);
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // ✅ Filter logic
  const filteredJobs = jobs.filter((job) => {
    const matchStatus =
      filterStatus === "All" ||
      (job.isActive ? "Active" : "Closed") === filterStatus;
    const matchCategory =
      filterCategory === "All" || job.department === filterCategory;
    return matchStatus && matchCategory;
  });

  // ✅ Open modal for add/edit
  const openModal = (job = null) => {
    setEditJob(job);
    if (job) {
      setFormData({
        title: job.title,
        experience: job.experience,
        deadline: job.deadline
          ? job.deadline.split("T")[0]
          : "", 
        category: job.department || "",
        description: job.description || "",
        status: job.isActive,
      });
    } else {
      setFormData({
        title: "",
        experience: "",
        deadline: "",
        category: "",
        description: "",
        status: true,
      });
    }
    setShowModal(true);
  };

  const handleSave = async () => {
    try {
      if (!formData.title || !formData.category || !formData.experience) {
        alert("Please fill all required fields.");
        return;
      }

      const jobPayload = {
        title: formData.title,
        description: formData.description,
        experience: formData.experience,
        location: "Chennai", 
        department: formData.category,
        salary: "5 LPA", 
        workingHours: "8 hours",
        workingDays: "6 days",
        isActive: formData.status,
      };

      if (editJob) {
        await updateJobPost(editJob._id, jobPayload);
        toast.success('Job Updated Successfully')
      } else {
        await createJobPost(jobPayload);
        toast.success('Job Created Successfully')
      }

      const res = await getJobs();
      if (res?.data?.status === "success") {
        setJobs(res.data.data);
      }

      setShowModal(false);
    } catch (error) {
      console.error("Error saving job:", error);
    }
  };

  const handleDelete = async (id) => {
    // if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      await deleteJobPost(id);
      setJobs((prev) => prev.filter((j) => j._id !== id));
      toast.success("Job Deleted Successfully")
    } catch (error) {
      toast.error("Error In Deleting Job")
      console.error("Error deleting job:", error);
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
                    <Toaster position="top-center" reverseOrder={false} />
        
        <div>
          <h2 className="text-2xl font-semibold">Career Management</h2>
          <p className="text-gray-500">Manage your job openings</p>
        </div>
        <button
          onClick={() => openModal()}
          className="flex items-center gap-2 cursor-pointer bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
        >
          <PlusIcon className="h-5 w-5" />
          Add Job Post
        </button>
      </div>

      {/* Filters */}
      <div className="bg-gray-50 rounded-xl p-4 mb-6 flex flex-wrap gap-4">
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border rounded-md px-3 py-2 text-gray-700"
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Closed">Closed</option>
        </select>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="border rounded-md px-3 py-2 text-gray-700"
        >
          <option value="All">All Categories</option>
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Job Table */}
      <div className="bg-white shadow rounded-xl overflow-x-auto">
        {loading ? (
          <p className="text-center py-8 text-gray-500">Loading jobs...</p>
        ) : (
          <table className="min-w-full text-left">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="py-3 px-4 text-sm font-semibold text-gray-600">
                  Title
                </th>
                <th className="py-3 px-4 text-sm font-semibold text-gray-600">
                  Experience
                </th>
                <th className="py-3 px-4 text-sm font-semibold text-gray-600">
                  Department
                </th>
                <th className="py-3 px-4 text-sm font-semibold text-gray-600">
                  Status
                </th>
                <th className="py-3 px-4 text-sm font-semibold text-gray-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.map((job) => (
                <tr key={job._id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{job.title}</td>
                  <td className="py-3 px-4">{job.experience}</td>
                  <td className="py-3 px-4">{job.department}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-sm font-medium ${
                        job.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {job.isActive ? "Active" : "Closed"}
                    </span>
                  </td>
                  <td className="py-3 px-4 flex gap-2">
                    <button
                      onClick={() => openModal(job)}
                      className="text-gray-600 hover:text-blue-600"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(job._id)}
                      className="text-gray-600 hover:text-red-600"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredJobs.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="text-center py-8 text-gray-500 italic"
                  >
                    No job postings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative">
            <button
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
              onClick={() => setShowModal(false)}
            >
              <XMarkIcon className="h-6 w-6" />
            </button>

            <h3 className="text-xl font-semibold mb-4">
              {editJob ? "Edit Job Post" : "Add New Job Post"}
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Job Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full border rounded-md px-3 py-2 focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Experience *
                  </label>
                  <select
                    value={formData.experience}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        experience: e.target.value,
                      })
                    }
                    className="w-full border rounded-md px-3 py-2"
                  >
                    <option value="">Select experience</option>
                    {experiences.map((exp) => (
                      <option key={exp}>{exp}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Deadline
                  </label>
                  <input
                    type="date"
                    value={formData.deadline}
                    onChange={(e) =>
                      setFormData({ ...formData, deadline: e.target.value })
                    }
                    className="w-full border rounded-md px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Department *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  className="w-full border rounded-md px-3 py-2"
                >
                  <option value="">Select department</option>
                  {categories.map((cat) => (
                    <option key={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full border rounded-md px-3 py-2"
                  rows={3}
                />
              </div>

              <div className="flex items-center gap-2">
                <label className="font-medium text-sm">Active</label>
                <input
                  type="checkbox"
                  checked={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.checked })
                  }
                />
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-md border"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  {editJob ? "Update" : "Create"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerManagement;
