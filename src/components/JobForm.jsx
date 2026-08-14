import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const JobForm = ({ addJob }) => {
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('');
  const [status, setStatus] = useState('Applied');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!company.trim() || !position.trim()) return;
    
    addJob({
      company,
      position,
      status,
      dateApplied: new Date().toISOString().split('T')[0]
    });
    
    setCompany('');
    setPosition('');
    setStatus('Applied');
  };

  return (
    <form className="job-form glass-panel" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Company</label>
        <input 
          type="text" 
          value={company} 
          onChange={(e) => setCompany(e.target.value)} 
          placeholder="e.g. Google"
          required 
        />
      </div>
      <div className="form-group">
        <label>Position</label>
        <input 
          type="text" 
          value={position} 
          onChange={(e) => setPosition(e.target.value)} 
          placeholder="e.g. Frontend Engineer"
          required 
        />
      </div>
      <div className="form-group">
        <label>Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Applied">Applied</option>
          <option value="Interviewing">Interviewing</option>
          <option value="Offer">Offer</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>
      <button type="submit" className="btn btn-primary">
        <PlusCircle size={18} /> Add Job
      </button>
    </form>
  );
};

export default JobForm;
