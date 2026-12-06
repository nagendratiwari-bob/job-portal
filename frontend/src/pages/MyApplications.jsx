import { Link } from "react-router-dom";

function MyApplications({ appliedJobs = [], onWithdraw }) {
  return (
    <div className="auth-page">
      <div className="auth-card job-details-wide">
        <div className="auth-links job-details-back">
          <Link to="/">← Back to Jobs</Link>
        </div>

        <h2>My Applications</h2>
        <p className="auth-subtitle">
          Track the jobs you have applied to ({appliedJobs.length})
        </p>

        {appliedJobs.length === 0 ? (
          <div className="applications-empty">
            <p>You haven't applied to any jobs yet.</p>
            <Link to="/" className="auth-btn applications-browse-btn">
              Browse Open Jobs
            </Link>
          </div>
        ) : (
          <div className="applications-list">
            {appliedJobs.map((app) => (
              <div key={app.jobId} className="application-item">
                <div className="application-header">
                  <div>
                    <p className="application-company">
                      {app.companyName} • Applied on {app.appliedDate}
                    </p>
                    <h3 className="application-role">{app.post}</h3>
                  </div>
                  <span className="status-badge">{app.status}</span>
                </div>

                <div className="job-details-tags">
                  {app.tag1 && (
                    <span className="job-detail-tag">{app.tag1}</span>
                  )}
                  {app.tag2 && (
                    <span className="job-detail-tag">{app.tag2}</span>
                  )}
                  <span className="job-detail-tag">{app.pay}</span>
                </div>

                <div className="application-actions">
                  <Link
                    to={`/jobs/${app.jobId}`}
                    className="application-view-link"
                  >
                    View Job
                  </Link>
                  <button
                    className="withdraw-btn"
                    onClick={() => onWithdraw(app.jobId)}
                  >
                    Withdraw
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyApplications;