'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, X, AlertCircle } from 'lucide-react';
import Image from 'next/image';
import Group1 from '../../../../public/Group1.png';
import { addApplication, getJobs } from '@/services/jobsservices';
import toast, { Toaster } from "react-hot-toast";


export default function Careers() {
    const [jobs, setJobs] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedId, setExpandedId] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [showApplyForm, setShowApplyForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        resume: '',
    });
    const [formErrors, setFormErrors] = useState({});
    const [touched, setTouched] = useState({});

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            setLoading(true);
            const response = await getJobs();
            
            if (response && response.data) {
                const jobsData = response.data;
                setJobs(jobsData);
                
                // Extract unique categories from jobs
                const uniqueCategories = [...new Set(jobsData.map(job => job.department || job.category || 'General'))];
                setCategories(uniqueCategories);
                
                if (uniqueCategories.length > 0) {
                    setSelectedCategory(uniqueCategories[0]);
                }
            }
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    // Validation functions
    const validateName = (name) => {
        if (!name.trim()) return 'Full name is required';
        if (name.trim().length < 2) return 'Name must be at least 2 characters';
        if (!/^[a-zA-Z\s]+$/.test(name)) return 'Name can only contain letters and spaces';
        return '';
    };

    const validateEmail = (email) => {
        if (!email.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) return 'Please enter a valid email address';
        return '';
    };

    const validatePhone = (phone) => {
        if (!phone.trim()) return 'Phone number is required';
        const phoneDigits = phone.replace(/\D/g, '');
        if (phoneDigits.length < 10) return 'Phone number must be at least 10 digits';
        if (phoneDigits.length > 15) return 'Phone number cannot exceed 15 digits';
        
        const phoneRegex = /^[\+]?[\d\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(phone)) return 'Please enter a valid phone number';
        return '';
    };

    const validateResume = (file) => {
        if (!file) return 'Resume is required';
        
        const allowedTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        ];
        
        if (!allowedTypes.includes(file.type)) {
            return 'Resume must be a PDF, DOC, or DOCX file';
        }
        
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            return 'Resume file size must be less than 5MB';
        }
        
        return '';
    };

    const validateForm = () => {
        const errors = {};
        
        errors.name = validateName(formData.name);
        errors.email = validateEmail(formData.email);
        errors.phone = validatePhone(formData.phone);
        errors.resume = validateResume(formData.resume);
        
        Object.keys(errors).forEach(key => {
            if (!errors[key]) delete errors[key];
        });
        
        return errors;
    };

    const toggleExpand = (id) => {
        if (expandedId === id) {
            setExpandedId(null);
            setShowApplyForm(false);
            resetForm();
        } else {
            setExpandedId(id);
            setShowApplyForm(false);
            resetForm();
        }
    };

  const resetForm = () => {
    setFormData({
        name: '',
        email: '',
        phone: '',
        resume: null, 
    });
    setFormErrors({});
    setTouched({});
};
const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    
    if (name === 'resume') {
        if (files && files.length > 0) {
            setFormData(prev => ({
                ...prev,
                resume: files[0]
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                resume: null
            }));
        }
    } else {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }


        // Real-time validation for touched fields
        if (touched[name]) {
            const errors = { ...formErrors };
            
            switch (name) {
                case 'name':
                    errors.name = validateName(newValue);
                    break;
                case 'email':
                    errors.email = validateEmail(newValue);
                    break;
                case 'phone':
                    errors.phone = validatePhone(newValue);
                    break;
                case 'resume':
                    errors.resume = validateResume(newValue);
                    break;
            }
            
            // Remove error if validation passes
            if (!errors[name]) {
                delete errors[name];
            }
            
            setFormErrors(errors);
        }
    };

    const handleInputBlur = (e) => {
        const { name } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));
        
      
        const errors = { ...formErrors };
        switch (name) {
            case 'name':
                errors.name = validateName(formData.name);
                break;
            case 'email':
                errors.email = validateEmail(formData.email);
                break;
            case 'phone':
                errors.phone = validatePhone(formData.phone);
                break;
            case 'resume':
                errors.resume = validateResume(formData.resume);
                break;
        }
        
       
        if (!errors[name]) {
            delete errors[name];
        }
        
        setFormErrors(errors);
    };

const handleApplySubmit = async (e) => {
  e.preventDefault();

  setTouched({
    name: true,
    email: true,
    phone: true,
    resume: true,
  });

  const errors = validateForm();
  setFormErrors(errors);

  if (Object.keys(errors).length > 0) {
    const firstErrorField = Object.keys(errors)[0];
    const errorElement = document.querySelector(`[name="${firstErrorField}"]`);
    if (errorElement) {
      errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      errorElement.focus();
    }
    return;
  }

  try {
    setSubmitting(true);

    if (!formData.resume) {
      setFormErrors(prev => ({ ...prev, resume: 'Resume is required' }));
      setSubmitting(false);
      return;
    }

    if (!expandedId) {
      toast.error("Job ID is missing. Please try again.");
      setSubmitting(false);
      return;
    }

    const applicationData = new FormData();
    applicationData.append('name', formData.name.trim());
    applicationData.append('email', formData.email.trim());
    applicationData.append('phone', formData.phone.trim());
    applicationData.append('jobId', expandedId);
    applicationData.append('resume', formData.resume, formData.resume.name);

    const response = await addApplication(applicationData);

    if (response && response.data) {
      toast.success("✅ Application submitted successfully!", {
        duration: 3000,
      });

      // Reset form cleanly after short delay to let toast show clearly
      setTimeout(() => {
        resetForm();
        setShowApplyForm(false);
        setExpandedId(null);
      }, 500);
    }
  } catch (error) {
    console.error("Error submitting application:", error);
    toast.error(error.response?.data?.message || "Error submitting application. Please try again.");
  } finally {
    setSubmitting(false);
  }
};

   
    const filteredJobs = jobs.filter((job) => 
        (job.department || job.category || 'General') === selectedCategory
    );

    if (loading) {
        return (
            <div className="bg-[#F5FAFE] min-h-screen py-12 px-4 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#F76680] mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading job openings...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-[#F5FAFE] min-h-screen py-12 px-4">
                   <Toaster position="top-right" reverseOrder={false} />
            <div className="max-w-6xl mx-auto">
                <h5 className="font-bold text-center mb-4 text-gray-800">Come Join Us</h5>
                <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">Career Openings</h2>
                <p className="text-center text-sm text-gray-600">
                    We're always looking for creative, talented self-starters to join the puvinan family.
                </p>
                <p className="text-center text-sm text-gray-600 mb-8">
                    Check out our open roles below and fill out an application.
                </p>

                {/* Category Tabs */}
                {categories.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-3 mb-6">
                        {categories.map((cat) => {
                            const count = jobs.filter((job) => 
                                (job.department || job.category || 'General') === cat
                            ).length;
                            return (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`text-sm font-medium transition-colors duration-200 ${
                                        selectedCategory === cat 
                                            ? 'text-[#D2232A]' 
                                            : 'text-black hover:text-red-500'
                                    }`}
                                >
                                    {cat} ({count})
                                </button>
                            );
                        })}
                    </div>
                )}

                {/* Job List */}
                <div className="flex flex-col items-center gap-6">
                    {filteredJobs.length === 0 ? (
                        <div className="text-center py-8">
                            <p className="text-gray-600">No job openings available in this category.</p>
                        </div>
                    ) : (
                        filteredJobs.map((job) => (
                            <div key={job._id} className="w-full flex flex-col items-center">
                                <div
                                    onClick={() => toggleExpand(job._id)}
                                    className="cursor-pointer w-full max-w-3xl bg-white border shadow rounded-lg p-4 hover:bg-gray-50 flex justify-between items-center group transition-all duration-200"
                                >
                                    <div className="flex items-center justify-between w-full text-gray-800">
                                        <span className="font-semibold text-lg">{job.title}</span>
                                        <div className="text-sm text-center">
                                            <p className="text-gray-400">Experience</p>
                                            <p className="font-semibold">{job.experience || 'Not specified'}</p>
                                        </div>
                                        <div className="text-sm text-center">
                                            <p className="text-gray-400">Deadline</p>
                                            <p className="font-semibold">
                                                {job.postedDate ? new Date(job.postedDate).toLocaleDateString() : 'N/A'}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="ml-4 flex items-center gap-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setExpandedId(job._id);
                                                setShowApplyForm(true);
                                                resetForm();
                                            }}
                                            className="bg-[#F76680] cursor-pointer text-white text-xs px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            Apply
                                        </button>
                                        {expandedId === job._id ? <ChevronUp /> : <ChevronDown />}
                                    </div>
                                </div>

                                <AnimatePresence>
                                    {expandedId === job._id && (
                                        <motion.div
                                            key="modal"
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="w-full max-w-5xl bg-white shadow-xl rounded-xl p-6 mt-4 relative"
                                        >
                                            <div className="flex justify-between items-center mb-6">
                                                <h3 className="text-xl font-bold text-gray-800">{job.title}</h3>
                                                <button
                                                    onClick={() => {
                                                        setExpandedId(null);
                                                        setShowApplyForm(false);
                                                        resetForm();
                                                    }}
                                                    className="text-gray-500 hover:text-red-500 transition"
                                                >
                                                    <X size={20} />
                                                </button>
                                            </div>

                                            {!showApplyForm ? (
                                                <div className="flex flex-col lg:flex-row gap-8 lg:ml-9">
                                                    {/* Left Content */}
                                                    <div className="flex-1 space-y-6 text-sm text-gray-700">
                                                        {job.requirements && (
                                                            <div>
                                                                <h4 className="font-semibold mb-3 text-gray-800">Requirements</h4>
                                                                <ul className="list-disc pl-5 space-y-1">
                                                                    {Array.isArray(job.requirements) ? 
                                                                        job.requirements.map((item, i) => (
                                                                            <li key={i}>{item}</li>
                                                                        )) :
                                                                        <li>{job.requirements}</li>
                                                                    }
                                                                </ul>
                                                            </div>
                                                        )}
                                                        
                                                        {job.description && (
                                                            <div>
                                                                <h4 className="font-semibold mb-3 text-gray-800">Job Description</h4>
                                                                <p>{job.description}</p>
                                                            </div>
                                                        )}
                                                          {job.department && (
                                                            <div>
                                                                <h4 className="font-semibold mb-3 text-gray-800">Department</h4>
                                                                <p>● {job.department}</p>
                                                            </div>
                                                        )}
                                                        
                                                        {job.location && (
                                                            <div>
                                                                <h4 className="font-semibold mb-3 text-gray-800">Location</h4>
                                                                <p>● {job.location}</p>
                                                            </div>
                                                        )}
                                                        
                                                        <button
                                                            onClick={() => {
                                                                setShowApplyForm(true);
                                                                resetForm();
                                                            }}
                                                            className="bg-[#F76680] cursor-pointer text-white px-6 py-2 rounded hover:bg-[#F76680] transition-colors"
                                                        >
                                                            Apply
                                                        </button>
                                                    </div>

                                                    {/* Right Sidebar */}
                                                    <div className="lg:w-80 space-y-6 text-sm text-gray-700">
                                                        <div className="flex justify-center">
                                                            <Image src={Group1} alt="Job" width={180} height={180} />
                                                        </div>
                                                        

                                                        {job.salary && (
                                                            <div>
                                                                <h4 className="font-semibold mb-3 text-gray-800">Salary</h4>
                                                                <p>● {job.salary}</p>
                                                            </div>
                                                        )}
                                                          {job.workingHours && (
                                                            <div>
                                                                <h4 className="font-semibold mb-3 text-gray-800">Working Hours</h4>
                                                                <p>● {job.workingHours}</p>
                                                            </div>
                                                        )}
                                                          {job.workingDays && (
                                                            <div>
                                                                <h4 className="font-semibold mb-3 text-gray-800">Working Days</h4>
                                                                <p>● {job.workingDays}</p>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div>
                                                    <h4 className="text-lg font-semibold mb-4 text-gray-800">Apply for {job.title}</h4>
                                                    <form onSubmit={handleApplySubmit} className="space-y-6" noValidate>
                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                            {/* Name Field */}
                                                            <div>
                                                                <input
                                                                    type="text"
                                                                    name="name"
                                                                    placeholder="Full Name *"
                                                                    required
                                                                    value={formData.name}
                                                                    onChange={handleInputChange}
                                                                    onBlur={handleInputBlur}
                                                                    className={`w-full border text-gray-800 placeholder-gray-500 rounded p-3 focus:outline-none focus:ring-2 transition-colors ${
                                                                        formErrors.name 
                                                                            ? 'border-red-300 focus:ring-red-500' 
                                                                            : 'border-gray-300 focus:ring-[#F76680]'
                                                                    }`}
                                                                />
                                                                {formErrors.name && (
                                                                    <div className="flex items-center mt-1 text-red-600 text-sm">
                                                                        <AlertCircle size={16} className="mr-1" />
                                                                        {formErrors.name}
                                                                    </div>
                                                                )}
                                                            </div>

                                                            {/* Email Field */}
                                                            <div>
                                                                <input
                                                                    type="email"
                                                                    name="email"
                                                                    placeholder="Email Address *"
                                                                    required
                                                                    value={formData.email}
                                                                    onChange={handleInputChange}
                                                                    onBlur={handleInputBlur}
                                                                    className={`w-full border text-gray-800 placeholder-gray-500  rounded p-3 focus:outline-none focus:ring-2 transition-colors ${
                                                                        formErrors.email 
                                                                            ? 'border-red-300 focus:ring-red-500' 
                                                                            : 'border-gray-300 focus:ring-[#F76680]'
                                                                    }`}
                                                                />
                                                                {formErrors.email && (
                                                                    <div className="flex items-center mt-1 text-red-600 text-sm">
                                                                        <AlertCircle size={16} className="mr-1" />
                                                                        {formErrors.email}
                                                                    </div>
                                                                )}
                                                            </div>

                                                            {/* Phone Field */}
                                                            <div>
                                                                <input
                                                                    type="tel"
                                                                    name="phone"
                                                                    placeholder="Phone Number *"
                                                                    required
                                                                    value={formData.phone}
                                                                    onChange={handleInputChange}
                                                                    onBlur={handleInputBlur}
                                                                    className={`w-full border text-gray-800 placeholder-gray-500  rounded p-3 focus:outline-none focus:ring-2 transition-colors ${
                                                                        formErrors.phone 
                                                                            ? 'border-red-300 focus:ring-red-500' 
                                                                            : 'border-gray-300 focus:ring-[#F76680]'
                                                                    }`}
                                                                />
                                                                {formErrors.phone && (
                                                                    <div className="flex items-center mt-1 text-red-600 text-sm">
                                                                        <AlertCircle size={16} className="mr-1" />
                                                                        {formErrors.phone}
                                                                    </div>
                                                                )}
                                                            </div>

                                                            {/* Resume Field */}
                                                            <div>
                                                                <input
                                                                    type="file"
                                                                    name="resume"
                                                                    required
                                                                    accept=".pdf,.doc,.docx"
                                                                    placeholder='Upload resume'
                                                                    onChange={handleInputChange}
                                                                    onBlur={handleInputBlur}
                                                                    className={`w-full border placeholder-gray-500 text-gray-800  rounded p-3 focus:outline-none focus:ring-2 transition-colors ${
                                                                        formErrors.resume 
                                                                            ? 'border-red-300 focus:ring-red-500' 
                                                                            : 'border-gray-300 focus:ring-[#F76680]'
                                                                    }`}
                                                                />
                                                                <p className="text-xs text-gray-500 mt-1">
                                                                    Upload your resume (PDF, DOC, DOCX - Max 5MB) *
                                                                </p>
                                                                {formErrors.resume && (
                                                                    <div className="flex items-center mt-1 text-red-600 text-sm">
                                                                        <AlertCircle size={16} className="mr-1" />
                                                                        {formErrors.resume}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                        
                                                        <div className="flex gap-4">
                                                            <button
                                                                type="submit"
                                                                disabled={submitting}
                                                                className={`px-6 py-2 rounded cursor-pointer transition-colors ${
                                                                    submitting 
                                                                        ? 'bg-gray-400 cursor-not-allowed' 
                                                                        : 'bg-[#F76680] hover:bg-[#F76680]'
                                                                } text-white`}
                                                            >
                                                                {submitting ? 'Submitting...' : 'Submit Application'}
                                                            </button>
                                                            
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    setShowApplyForm(false);
                                                                    resetForm();
                                                                }}
                                                                className="px-6 py-2 cursor-pointer border text-gray-500 border-gray-300 rounded hover:bg-gray-50 transition-colors"
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    </form>
                                                </div>
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}