import React, { useState, useEffect } from 'react';
import JobForm from './components/JobForm';
import JobList from './components/JobList';
import JobOpenings from './components/JobOpenings';
import Home from './components/Home';
import Auth from './Auth';
import { Briefcase, List, BriefcaseBusiness, Home as HomeIcon, LogOut } from 'lucide-react';
import './index.css';

function App() {
  const [jobs, setJobs] = useState([]);
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'tracker', or 'openings'
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const API_URL = 'http://localhost:8080/api/jobs';

  useEffect(() => {
    if (user) {
      fetch(`${API_URL}?userId=${user.id}`)
        .then(res => res.json())
        .then(data => setJobs(data))
        .catch(err => console.error("Failed to fetch jobs:", err));
    }
  }, [user]);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    setJobs([]);
    setActiveTab('home');
  };

  const addJob = (job) => {
    if (!user) return;
    const jobWithUser = { ...job, userId: user.id };
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(jobWithUser)
    })
    .then(res => res.json())
    .then(newJob => setJobs([...jobs, newJob]))
    .catch(err => console.error("Error adding job:", err));
  };

  const updateJobStatus = (id, newStatus) => {
    fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    })
    .then(res => res.json())
    .then(updatedJob => {
      setJobs(jobs.map(job => job.id === id ? updatedJob : job));
    })
    .catch(err => console.error("Error updating job:", err));
  };

  const deleteJob = (id) => {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
    .then(() => {
      setJobs(jobs.filter(job => job.id !== id));
    })
    .catch(err => console.error("Error deleting job:", err));
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      {activeTab !== 'home' && (
        <>
          <header className="header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div style={{display: 'flex', alignItems: 'center'}}>
              <Briefcase className="header-icon" size={32} />
              <h1 style={{marginLeft: '10px'}}>Vantage: Discover & Track</h1>
            </div>
            <button 
              onClick={handleLogout}
              style={{background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px'}}
            >
              <LogOut size={18}/> Logout
            </button>
          </header>
          
          <div className="tabs-container">
            <button 
              className={`tab-btn ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              <HomeIcon size={18} /> Home
            </button>
            <button 
              className={`tab-btn ${activeTab === 'tracker' ? 'active' : ''}`}
              onClick={() => setActiveTab('tracker')}
            >
              <List size={18} /> My Applications
            </button>
            <button 
              className={`tab-btn ${activeTab === 'openings' ? 'active' : ''}`}
              onClick={() => setActiveTab('openings')}
            >
              <BriefcaseBusiness size={18} /> Job Openings
            </button>
          </div>
        </>
      )}

      {activeTab === 'home' && (
        <header style={{padding: '1rem', textAlign: 'right'}}>
          <button 
            onClick={handleLogout}
            style={{background: 'none', border: '1px solid #ccc', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px'}}
          >
            <LogOut size={16}/> Logout
          </button>
        </header>
      )}

      <main className="main-content" style={activeTab === 'home' ? { padding: '2rem 5%', maxWidth: '100%', paddingTop: 0 } : {}}>
        {activeTab === 'home' && <Home onNavigate={setActiveTab} />}
        {activeTab === 'tracker' && (
          <>
            <section className="form-section">
              <h2>Add New Application</h2>
              <JobForm addJob={addJob} />
            </section>
            <section className="list-section">
              <h2>Your Applications</h2>
              <JobList jobs={jobs} updateJobStatus={updateJobStatus} deleteJob={deleteJob} />
            </section>
          </>
        )}
        {activeTab === 'openings' && <JobOpenings onAddToTracker={addJob} />}
      </main>
    </div>
  );
}

export default App;
