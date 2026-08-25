import React from 'react';
import JobCard from './JobCard';

const JobList = ({ jobs, updateJobStatus, deleteJob }) => {
  if (jobs.length === 0) {
    return (
      <div className="empty-state glass-panel">
        <p>No job applications tracked yet. Add one above to get started!</p>
      </div>
    );
  }

  return (
    <div className="job-grid">
      {jobs.map(job => (
        <JobCard 
          key={job.id} 
          job={job} 
          updateJobStatus={updateJobStatus} 
          deleteJob={deleteJob} 
        />
      ))}
    </div>
  );
};

export default JobList;
