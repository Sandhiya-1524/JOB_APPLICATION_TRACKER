import React from 'react';
import { Trash2, Calendar, Building2 } from 'lucide-react';

const JobCard = ({ job, updateJobStatus, deleteJob }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied': return 'status-applied';
      case 'Interviewing': return 'status-interviewing';
      case 'Offer': return 'status-offer';
      case 'Rejected': return 'status-rejected';
      default: return 'status-default';
    }
  };

  return (
    <div className="job-card glass-panel fade-in">
      <div className="card-header">
        <h3 className="position-title">{job.position}</h3>
        <span className={`status-badge ${getStatusColor(job.status)}`}>
          {job.status}
        </span>
      </div>
      <div className="card-body">
        <div className="info-row">
          <Building2 size={16} className="icon" />
          <span>{job.company}</span>
        </div>
        <div className="info-row">
          <Calendar size={16} className="icon" />
          <span>{job.dateApplied}</span>
        </div>
      </div>
      <div className="card-footer">
        <select 
          className="status-select" 
          value={job.status} 
          onChange={(e) => updateJobStatus(job.id, e.target.value)}
        >
          <option value="Applied">Applied</option>
          <option value="Interviewing">Interviewing</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
        <button 
          className="btn-icon btn-danger" 
          onClick={() => deleteJob(job.id)}
          aria-label="Delete job"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default JobCard;
