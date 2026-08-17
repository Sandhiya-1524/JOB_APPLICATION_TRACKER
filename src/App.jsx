import React, { useState, useEffect } from 'react';
import JobForm from './components/JobForm';
import JobList from './components/JobList';
import JobOpenings from './components/JobOpenings';
import Home from './components/Home';
import { Briefcase, List, BriefcaseBusiness, Home as HomeIcon } from 'lucide-react';
import './index.css';

function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem('jobs');
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  });
  
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'tracker', or 'openings'

  useEffect(() => {
    localStorage.setItem('jobs', JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (job) => {
    setJobs([...jobs, { ...job, id: Date.now() }]);
  };

  const updateJobStatus = (id, newStatus) => {
    setJobs(jobs.map(job => job.id === id ? { ...job, status: newStatus } : job));
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter(job => job.id !== id));
  };

  return (
    <div className="app-container">
      {activeTab !== 'home' && (
        <>
          <header className="header">
            <Briefcase className="header-icon" size={32} />
            <h1>Vantage: Discover & Track</h1>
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

      <main className="main-content" style={activeTab === 'home' ? { padding: '2rem 5%', maxWidth: '100%' } : {}}>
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
