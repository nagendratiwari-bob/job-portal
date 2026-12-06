import { useParams, Link } from "react-router-dom";

function JobDetails({ jobOpenings = [], appliedJobs = [], onApply }) {
  const { id } = useParams();

  const job =
    jobOpenings.find((item) => String(item._id ?? item.id) === String(id)) ||
    jobOpenings[Number(id)];

  const isApplied = appliedJobs.some((item)=>{
        const appliedJobId = item.jobId ||item.job?._id || item.job;
        return String(appliedJobId) === String(id)
  }
  );

  if (!job) {
    return (
      <div className="auth-page">
        <div className="auth-card job-details-wide">
          <h2>Job Not Found</h2>
          <p className="auth-subtitle">
            This job opening may have been removed or the link is invalid.
          </p>
          <div className="auth-links">
            <Link to="/">← Back to Jobs</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-card job-details-wide">
        <div className="auth-links job-details-back">
          <Link to="/">← Back to Jobs</Link>
        </div>

        <p className="auth-subtitle">
          {job.companyName} • {job.datePosted}
        </p>
        <h2>{job.post}</h2>

        <div className="job-details-tags">
          {job.tag1 && <span className="job-detail-tag">{job.tag1}</span>}
          {job.tag2 && <span className="job-detail-tag">{job.tag2}</span>}
        </div>

        <div className="job-details-info">
          <p>
            <strong>Pay:</strong> {job.pay}
          </p>
          <p>
            <strong>Location:</strong> {job.location}
          </p>
          <p className="job-details-description">
            {job.description ||
              `We are looking for a talented ${job.post} to join ${job.companyName} in ${job.location}. You will collaborate with cross-functional teams to build and scale modern user experiences.`}
          </p>
        </div>

        {isApplied ? (
          <div>
            <button className="auth-btn auth-btn-disabled" disabled>
              ✓ Application Submitted
            </button>
            <div className="auth-links">
              <Link to="/my-applications">View My Applications →</Link>
            </div>
          </div>
        ) : (
          <button className="auth-btn" onClick={() => onApply(job, id)}>
            Confirm Application
          </button>
        )}
      </div>
    </div>
  );
}

export default JobDetails;