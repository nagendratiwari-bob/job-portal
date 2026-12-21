import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "https://job-portal-r3ii.onrender.com";


function AdminDashboard({
  jobs = [],
  onAddJob,
  onDeleteJob,
  appliedJobs = [],
  onUpdateStatus,
}) {
  const [activeTab, setActiveTab] = useState("jobs");
  const [applicants, setApplicants] = useState(appliedJobs);

  useEffect(() => {
  setApplicants(appliedJobs);
}, [appliedJobs]);


useEffect(() => {
  const fetchAllApplications = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/application/allApplication`, {
        withCredentials: true,
      });
      const list = Array.isArray(res.data)
        ? res.data
        : res.data.applications || res.data.application || [];
      if (list.length > 0) {
        setApplicants(list);
      }
    } catch (err) {
      console.error(
        "Failed to fetch all applications:",
        err.response?.data?.message || err.message
      );
    }
  };

  fetchAllApplications();
}, []);

  const [formData, setFormData] = useState({
    companyName: "",
    post: "",
    tag1: "Full time",
    tag2: "Mid level",
    pay: "",
    location: "",
    brandLogo: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.companyName || !formData.post || !formData.pay || !formData.location) {
      return;
    }

    onAddJob(formData);

    // Reset form fields after posting
    setFormData({
      companyName: "",
      post: "",
      tag1: "Full time",
      tag2: "Mid level",
      pay: "",
      location: "",
      brandLogo: "",
      description: "",
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-card job-details-wide">
        <div className="auth-links job-details-back">
          <Link to="/">← Back to Jobs</Link>
        </div>

        <h2>Admin Dashboard</h2>
        <p className="auth-subtitle">
          Post new openings, manage listings, and review applicants
        </p>

        {/* Tab Switcher */}
        <div className="admin-tabs">
          <button
            type="button"
            className={activeTab === "jobs" ? "admin-tab active" : "admin-tab"}
            onClick={() => setActiveTab("jobs")}
          >
            Manage Jobs ({jobs.length})
          </button>
          <button
            type="button"
            className={
              activeTab === "applicants" ? "admin-tab active" : "admin-tab"
            }
            onClick={() => setActiveTab("applicants")}
          >
            Applicants ({applicants.length})
          </button>
        </div>

        {activeTab === "jobs" ? (
          <div>
            {/* Post New Job Form */}
            <form className="admin-form" onSubmit={handleSubmit}>
              <h3 className="admin-section-title">Post a New Job</h3>

              <div className="admin-form-grid">
                <div className="auth-field">
                  <label>Company Name</label>
                  <input
                    type="text"
                    name="companyName"
                    placeholder="e.g. Stripe"
                    value={formData.companyName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="auth-field">
                  <label>Job Role / Title</label>
                  <input
                    type="text"
                    name="post"
                    placeholder="e.g. Frontend Developer"
                    value={formData.post}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="auth-field">
                  <label>Job Type</label>
                  <select
                    name="tag1"
                    value={formData.tag1}
                    onChange={handleChange}
                    className="admin-select"
                  >
                    <option value="Full time">Full time</option>
                    <option value="Part time">Part time</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>

                <div className="auth-field">
                  <label>Experience Level</label>
                  <select
                    name="tag2"
                    value={formData.tag2}
                    onChange={handleChange}
                    className="admin-select"
                  >
                    <option value="Junior level">Junior level</option>
                    <option value="Mid level">Mid level</option>
                    <option value="Senior level">Senior level</option>
                  </select>
                </div>

                <div className="auth-field">
                  <label>Pay Rate</label>
                  <input
                    type="text"
                    name="pay"
                    placeholder="e.g. $85/hr"
                    value={formData.pay}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="auth-field">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    placeholder="e.g. Bengaluru, India"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label>Brand Logo URL (Optional)</label>
                <input
                  type="text"
                  name="brandLogo"
                  placeholder="https://..."
                  value={formData.brandLogo}
                  onChange={handleChange}
                />
              </div>

              <div className="auth-field">
                <label>Job Description</label>
                <textarea
                  name="description"
                  rows="3"
                  placeholder="Describe the role, responsibilities, and stack..."
                  value={formData.description}
                  onChange={handleChange}
                  className="admin-textarea"
                />
              </div>

              <button type="submit" className="auth-btn">
                + Publish Job
              </button>
            </form>

            {/* Existing Jobs List */}
            <h3 className="admin-section-title">Active Listings</h3>
            <div className="applications-list">
              {jobs.map((job, idx) => {
                const jobId = job._id || job.id;
      

                return (
                  <div key={jobId || `job-${idx}`} className="application-item">
                    <div className="application-header">
                      <div>
                        <p className="application-company">
                          {job.companyName} • {job.location}
                        </p>
                        <h3 className="application-role">{job.post}</h3>
                      </div>
                      <button
                        type="button"
                        className="withdraw-btn"
                        disabled={!jobId}
                        onClick={() => {if(jobId) onDeleteJob(jobId)}}
                      >
                        Delete
                      </button>
                    </div>

                    <div className="job-details-tags">
                      <span className="job-detail-tag">{job.tag1}</span>
                      <span className="job-detail-tag">{job.tag2}</span>
                      <span className="job-detail-tag">{job.pay}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (

          /* Applicants Tab */
          <div>
            {applicants.length === 0 ? (
              <div className="applications-empty">
                <p>No applications submitted yet.</p>
              </div>
            ) : (
              <div className="applications-list">
                {applicants.map((app, idx) => {
                  const jobId = app._id || app.id || app.jobId;
                
                return(
                  <div key={appId ||`app-${idx}`} className="application-item">
                    <div className="application-header">
                      <div>
                        <p className="application-company">
                          {app.companyName} • Applied on {app.appliedDate}
                        </p>
                        <h3 className="application-role">{app.post}</h3>
                      </div>

                      <select
                        value={app.status}
                        disabled={!appId}
                        onChange={(e) =>{
                           if(appId) onUpdateStatus(appId, e.target.value)
                        }}
                        className="admin-status-select"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Accepted">Accepted</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </div>

                    <div className="job-details-tags">
                      <span className="job-detail-tag">{app.pay}</span>
                      <span className="job-detail-tag">{app.location}</span>
                    </div>
                  </div>
                );
               })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;