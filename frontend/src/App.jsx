import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import JobDetails from "./pages/JobDetails";
import MyApplications from "./pages/MyApplications";
import AdminDashboard from "./pages/AdminDashboard";
import axios from "axios"

 const initialJobs = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Engineer",
    tag1: "Full time",
    tag2: "Junior level",
    pay: "$65/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "4 days ago",
    post: "UI/UX Developer",
    tag1: "Full time",
    tag2: "Mid level",
    pay: "$75/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Engineer",
    tag1: "Full time",
    tag2: "Junior level",
    pay: "$70/hr",
    location: "Gurugram, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Software Development Engineer (SDE I)",
    tag1: "Full time",
    tag2: "Entry level",
    pay: "$55/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "Senior Frontend Engineer",
    tag1: "Full time",
    tag2: "Senior level",
    pay: "$110/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "5 days ago",
    post: "Web Developer Consultant",
    tag1: "Part time",
    tag2: "Mid level",
    pay: "$60/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "3 weeks ago",
    post: "Web Applications Engineer",
    tag1: "Full time",
    tag2: "Senior level",
    pay: "$95/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/uber.com",
    companyName: "Uber",
    datePosted: "1 day ago",
    post: "Frontend Infrastructure Engineer",
    tag1: "Full time",
    tag2: "Mid level",
    pay: "$80/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/adobe.com",
    companyName: "Adobe",
    datePosted: "6 days ago",
    post: "UI Integration Specialist",
    tag1: "Part time",
    tag2: "Junior level",
    pay: "$50/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/salesforce.com",
    companyName: "Salesforce",
    datePosted: "1 month ago",
    post: "Full Stack Engineer",
    tag1: "Full time",
    tag2: "Mid level",
    pay: "$72/hr",
    location: "Bengaluru, India"
  }
];



 const API_URL = import.meta.env.VITE_API_URL || "https://job-portal-r3ii.onrender.com";



function App() {

  // Track saved job IDs per user (persisted in localStorage)
  const [savedByUser, setSavedByUser] = useState(() => {
    const saved = localStorage.getItem("savedJobsByUser");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("savedJobsByUser", JSON.stringify(savedByUser));
  }, [savedByUser]);

  // Track the logged-in user (persisted in localStorage)
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("currentUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("currentUser");
    }
  }, [currentUser]);

  // Current user's saved job IDs ([] when logged out)
  const savedJobIds = currentUser ? savedByUser[currentUser.email] || [] : [];

  

  // Toggle saving / unsaving a job for the logged-in user

  const [toastMsg, setToastMsg] = useState("");

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg("");
    }, 2500);
  };

  const handleToggleSave = (jobId) => {
    if (!currentUser){
      showToast("Please login first to save jobs!")
      return;
    } 

    const userKey = currentUser.email;
    const idStr = String(jobId);
    const currentList = savedByUser[userKey] || [];

    const updatedList = currentList.includes(idStr)
      ? currentList.filter((id) => id !== idStr)
      : [...currentList, idStr];

    setSavedByUser({
      ...savedByUser,
      [userKey]: updatedList,
    });
  };

  const handleLogin = (userData) => {
    setCurrentUser(userData);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };


  // 1. Manage jobs in state with localStorage persistence
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem("jobOpenings");
    return savedJobs ? JSON.parse(savedJobs) : initialJobs;
  });

  useEffect(() => {
    localStorage.setItem("jobOpenings", JSON.stringify(jobs));
  }, [jobs]);

  useEffect(()=>{

    axios.get(`${API_URL}/api/jobs/`, {withCredentials: true})
    .then((res)=>{
      setJobs(res.data.job)
    })
    .catch((err)=>{
      console.log(err)
    })
  }, [])

  // 2. Existing appliedJobs state
const [appliedJobs, setAppliedJobs] = useState([]);

useEffect(() => {
  if (!currentUser) {
    setAppliedJobs([]);
    return;
  }

  const fetchAppliedJobs = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/api/application/applied`,
        { withCredentials: true }
      );

      const formatted = res.data.map((app) => ({
        _id: app._id,
        jobId: app.job?._id || app.job,
        companyName: app.job?.companyName || "",
        post: app.job?.post || "",
        location: app.job?.location || "",
        pay: app.job?.pay || "",
        tag1: app.job?.tag1 || "",
        tag2: app.job?.tag2 || "",
        appliedDate: app.createdAt
          ? new Date(app.createdAt).toLocaleDateString()
          : new Date().toLocaleDateString(),
        status: app.status || "Pending",
      }));

      setAppliedJobs(formatted);
    } catch (err) {
      console.error("Failed to fetch applied jobs:", err.response?.data?.message || err.message);
    }
  };

  fetchAppliedJobs();
}, [currentUser]);

  // 3. Add a new job from AdminDashboard
 const handleAddJob = async (newJobData) => {
  try {
    const payload = new FormData();
    payload.append("companyName", newJobData.companyName);
    payload.append("post", newJobData.post);
    payload.append("tag1", newJobData.tag1);
    payload.append("tag2", newJobData.tag2);
    payload.append("pay", newJobData.pay);
    payload.append("location", newJobData.location);
    payload.append("description", newJobData.description);

    if (newJobData.brandLogoFile) {
      payload.append("brandLogo", newJobData.brandLogoFile);
    }

    const res = await axios.post(
      `${API_URL}}/api/jobs/job`,
      payload,
      { withCredentials: true }
    );

    const createdJob = res.data.job || res.data;
    setJobs([createdJob, ...jobs]);
  } catch (err) {
    alert(err.response?.data?.message || "Failed to publish job");
  }
};

  // 4. Delete a job listing
 const handleDeleteJob = async (jobId) => {
  try {
    await axios.delete(
        `${API_URL}/api/jobs/delete/${jobId}`, 
      { withCredentials: true }
    );

    setJobs((prev) =>
      prev.filter((job) => String(job._id || job.id) !== String(jobId))
    );
  } catch (err) {
    alert(err.response?.data?.message || "Failed to delete job");
  }
};

  // 5. Update application status (Pending / Accepted / Rejected)
  const handleUpdateStatus = async (applicationId, newStatus) => {
  try {
    await axios.patch(
      `${API_URL}/api/application/updateStatus/${applicationId}`, 
      { status: newStatus },
      { withCredentials: true }
    );

    setAppliedJobs((prev) =>
      prev.map((item) =>
        String(item._id) === String(applicationId) || String(item.jobId) === String(applicationId)
          ? { ...item, status: newStatus }
          : item
      )
    );
  } catch (err) {
    console.error("Failed to update status:", err.response?.data?.message || err.message);
  }
};

  // Existing apply & withdraw handlers
  const handleApplyJob = async (job, jobId) => {
  if (!currentUser) {
    navigate("/Login");
    return;
  }

  const actualJobId = job._id || jobId;

  const alreadyApplied = appliedJobs.some(
    (item) => String(item.jobId) === String(actualJobId)
  );
  if (alreadyApplied) return;

  try {
    const res = await axios.post(
      `${API_URL}/api/application/apply/${actualJobId}`,
      {},
      { withCredentials: true }
    );

    const createdApp = res.data.application;

    const newApplication = {
      _id: createdApp?._id,
      jobId: actualJobId,
      companyName: job.companyName,
      post: job.post,
      location: job.location,
      pay: job.pay,
      tag1: job.tag1,
      tag2: job.tag2,
      appliedDate: new Date().toLocaleDateString(),
      status: createdApp?.status || "Pending",
    };

    setAppliedJobs([newApplication, ...appliedJobs]);
  } catch (err) {
    alert(err.response?.data?.message || "Could not apply for job");
  }
  }

  const handleWithdrawJob = async (jobId) => {
  try {
    await axios.delete(
      `${API_URL}/api/application/withdraw/${jobId}`, 
      { withCredentials: true }
    );

    setAppliedJobs((prev) =>
      prev.filter((item) => String(item.jobId) !== String(jobId))
    );
  } catch (err) {
    console.error("Failed to withdraw:", err.response?.data?.message || err.message);
  }
};

    

  return (
    <>

    {toastMsg && <div className="toast-banner">{toastMsg}</div>}

    <Routes>
      <Route path="/" element={<Home jobOpenings={jobs} currentUser={currentUser} onLogout={handleLogout} savedJobIds={savedJobIds} onToggleSave={handleToggleSave} />} />
      <Route path="/login" element={<Login onLogin={handleLogin}/>} />
      <Route path="/register" element={<Register onLogin={handleLogin}/>} />
      <Route
        path="/jobs/:id"
        element={
          <JobDetails
            jobOpenings={jobs}
            appliedJobs={appliedJobs}
            onApply={handleApplyJob}
          />
        }
      />
      <Route
        path="/my-applications"
        element={
          <MyApplications
            appliedJobs={appliedJobs}
            onWithdraw={handleWithdrawJob}
          />
        }
      />
      <Route
        path="/admin"
        element={
          <AdminDashboard
            jobs={jobs}
            onAddJob={handleAddJob}
            onDeleteJob={handleDeleteJob}
            appliedJobs={appliedJobs}
            onUpdateStatus={handleUpdateStatus}
          />
        }
      />
    </Routes>
    </>
  );
}

export default App;

