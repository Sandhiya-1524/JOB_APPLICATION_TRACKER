import React, { useState, useEffect } from 'react';
import JobForm from './components/JobForm';
import JobList from './components/JobList';
import { Briefcase } from 'lucide-react';
import './index.css';

function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem('jobs');
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  });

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
      <header className="header">
        <Briefcase className="header-icon" size={32} />
        <h1>Job Tracker</h1>
      </header>
      <main className="main-content">
        <section className="form-section">
          <h2>Add New Application</h2>
          <JobForm addJob={addJob} />
        </section>
        <section className="list-section">
          <h2>Your Applications</h2>
          <JobList jobs={jobs} updateJobStatus={updateJobStatus} deleteJob={deleteJob} />
        </section>
      </main>
    </div>
  );
}

export default App;
