import React from "react";
import { Link } from "react-router-dom"


const Header =({title,setTitle,selectedType,setSelectedType,selectedExperince,setSelectedExperince,currentUser,onLogout, showSavedOnly,
  setShowSavedOnly,savedCount })=>{
     return (
    <div>
      <header className="navbar">
        <Link to="/" className="logo header-logo">
          <strong>JOBIFY</strong> | React
        </Link>
        <input
          type="text"
          placeholder="Search"
          className="search-input"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <div className="profile header-links">
          <Link to="/admin" className="header-link">
            Post a Job
          </Link>
          <Link to="/my-applications" className="header-link">
            My Profile
          </Link>

          {currentUser ? (
            <div className="header-user-box">
              <span className="header-greeting">Hello! {currentUser.name}</span>
              <button
                type="button"
                className="header-logout-btn"
                onClick={onLogout}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="header-login-btn">
              Login
            </Link>
          )}
        </div>
      </header>
        <div className='filter-bar'>
            <div className='filter-group'>
                <label>Job Type:</label>
                <select value={selectedType}onChange={(e)=>setSelectedType(e.target.value)}>
                    <option value='All'>All Types</option>
                    <option value='Full Time'>Full Time</option>
                    <option value='Part Time'>Part Time</option>
                </select>
            </div>
        <div className='filter-group'>
            <label>Experince Level:</label>
            <select value={selectedExperince} onChange={(e)=>setSelectedExperince(e.target.value)}>
                <option value='All'>All Level</option>
                <option value='Senior Level'>Senior Level</option>
                <option value='Mid Level'>Mid Level</option>
                <option value='Junior Level'>Junior Level</option>
                <option value='Entry Level'>Entry Level</option>
            </select>
        </div>
        <div className='filter-group'>
        <button
          type='button'
          className={showSavedOnly ? 'saved-filter-btn active' : 'saved-filter-btn'}
          onClick={() => setShowSavedOnly(!showSavedOnly)}
        >
          {showSavedOnly ? `Showing Saved (${savedCount})` : `Saved Jobs (${savedCount})`}
        </button>
      </div>
        </div>
       </div>
    
    )
}

export default Header