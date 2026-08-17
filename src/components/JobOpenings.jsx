import React, { useState, useMemo } from 'react';
import { mockJobs } from '../data/mockJobs';
import { MapPin, Calendar, Users, Briefcase, DollarSign, GraduationCap, Clock, Filter } from 'lucide-react';

const JobOpenings = ({ onAddToTracker }) => {
  const [filterCategory, setFilterCategory] = useState(null);
  const [filterLocation, setFilterLocation] = useState('');
  const [filterSalary, setFilterSalary] = useState('All');
  const [filterExperience, setFilterExperience] = useState('All');
  const [filterEligibility, setFilterEligibility] = useState('All');

  // Derive unique options for dropdowns
  const uniqueSalaries = useMemo(() => {
    const sals = new Set(mockJobs.map(job => job.salary).filter(Boolean));
    return Array.from(sals).sort();
  }, []);

  const uniqueExperiences = useMemo(() => {
    const exps = new Set(mockJobs.map(job => job.experience).filter(Boolean));
    return Array.from(exps).sort();
  }, []);

  const uniqueEligibilities = useMemo(() => {
    const eligs = new Set(mockJobs.map(job => job.eligibility).filter(Boolean));
    return Array.from(eligs).sort();
  }, []);

  const filteredJobs = useMemo(() => {
    return mockJobs.filter(job => {
      const matchCategory = filterCategory === 'All' || job.category === filterCategory;
      const matchLocation = filterLocation === '' || job.location.toLowerCase().includes(filterLocation.toLowerCase());
      const matchSalary = filterSalary === 'All' || job.salary === filterSalary;
      const matchExperience = filterExperience === 'All' || job.experience === filterExperience;
      const matchEligibility = filterEligibility === 'All' || job.eligibility === filterEligibility;
      
      return matchCategory && matchLocation && matchSalary && matchExperience && matchEligibility;
    });
  }, [filterCategory, filterLocation, filterSalary, filterExperience, filterEligibility]);

  const clearFilters = () => {
    setFilterLocation('');
    setFilterSalary('All');
    setFilterExperience('All');
    setFilterEligibility('All');
  };

  return (
    <div className="job-openings">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '2rem' }}>
        
        {/* Banner Image - Exact same fitting as Home Page */}
        <div style={{ width: '100%', height: '450px', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(212, 193, 165, 0.4)', boxShadow: '0 12px 40px 0 rgba(62, 49, 36, 0.12)' }}>
          <img src="/job_openings_banner.jpg" alt="Job Openings Banner" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 80%' }} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', color: 'var(--text-primary)', margin: 0 }}>Available Job Openings</h2>
          {filterCategory !== null && (
            <button className="btn btn-secondary" onClick={clearFilters} style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', height: 'auto', background: 'transparent', color: 'var(--text-primary)', border: '1px solid rgba(212,193,165,0.4)', borderRadius: '6px', cursor: 'pointer' }}>
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {filterCategory === null ? (
        <div className="category-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {['IT Technical', 'Non Technical', 'Government - State', 'Government - Central'].map(category => (
            <div 
              key={category}
              className="category-box glass-panel"
              onClick={() => setFilterCategory(category)}
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1rem',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                border: '1px solid rgba(212, 193, 165, 0.4)'
              }}
            >
              <Briefcase size={32} color="var(--accent-color)" />
              <h3 style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', color: 'var(--text-primary)', margin: 0 }}>{category}</h3>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>View Jobs &rarr;</span>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div style={{ marginBottom: '1.5rem' }}>
            <button 
              onClick={() => { setFilterCategory(null); clearFilters(); }}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.5rem 1rem', background: 'transparent', border: '1px solid rgba(212, 193, 165, 0.5)',
                borderRadius: '999px', color: 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'inherit'
              }}
            >
              &larr; Back to Categories
            </button>
            <h3 style={{ fontFamily: 'Playfair Display', fontSize: '1.8rem', color: 'var(--text-primary)', marginTop: '1.5rem', marginBottom: '0.5rem' }}>
              {filterCategory} Jobs
            </h3>
          </div>
          
          <div className="advanced-filters glass-panel">
            <div className="filter-group">
              <label><MapPin size={14}/> Location</label>
              <input 
                type="text"
                placeholder="Search city or state..."
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
              />
            </div>

            <div className="filter-group">
              <label><DollarSign size={14}/> Expected Salary</label>
              <select value={filterSalary} onChange={(e) => setFilterSalary(e.target.value)}>
                <option value="All">Any Salary</option>
                {uniqueSalaries.map(sal => <option key={sal} value={sal}>{sal}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label><Clock size={14}/> Experience</label>
              <select value={filterExperience} onChange={(e) => setFilterExperience(e.target.value)}>
                <option value="All">Any Experience</option>
                {uniqueExperiences.map(exp => <option key={exp} value={exp}>{exp}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <label><GraduationCap size={14}/> Eligibility</label>
              <select value={filterEligibility} onChange={(e) => setFilterEligibility(e.target.value)}>
                <option value="All">Any Eligibility</option>
                {uniqueEligibilities.map(elig => <option key={elig} value={elig}>{elig}</option>)}
              </select>
            </div>
          </div>

          <div className="openings-list">
            {filteredJobs.length === 0 ? (
              <div className="no-jobs-msg" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', padding: '4rem 2rem' }}>
                <img src="/empty_state.jpg" alt="No jobs found" style={{ width: '250px', height: '250px', objectFit: 'cover', borderRadius: '50%', border: '4px solid rgba(255, 255, 255, 0.8)', boxShadow: '0 8px 32px rgba(62, 49, 36, 0.1)' }} />
                <h3 style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', color: 'var(--text-primary)', margin: 0 }}>No matching openings</h3>
                <p style={{ margin: 0 }}>No job openings found matching your exact filters.</p>
                <p style={{ fontSize: '0.9rem', opacity: 0.7, margin: 0 }}>Try removing some filters (like Salary or Location) to see more results.</p>
                <button onClick={clearFilters} style={{ marginTop: '1rem', padding: '0.75rem 1.5rem', background: 'var(--accent-color)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 'bold' }}>Reset Filters</button>
              </div>
            ) : (
              filteredJobs.map((job) => (
                <div key={job.id} className={`opening-card ${job.category.replace(/\s+/g, '-').replace(/[^a-zA-Z-]/g, '').toLowerCase()}`}>
                  <div className="opening-card-header">
                    <h3>{job.role}</h3>
                    <span className="company-name">{job.company}</span>
                    <span className={`category-badge ${job.category.replace(/\s+/g, '-').replace(/[^a-zA-Z-]/g, '').toLowerCase()}`}>
                      {job.category}
                    </span>
                  </div>
                  
                  <p className="job-description">{job.description}</p>
                  
                  <div className="job-meta advanced-meta">
                    <span className="meta-item"><MapPin size={16} /> {job.location}</span>
                    <span className="meta-item"><DollarSign size={16} /> {job.salary}</span>
                    <span className="meta-item"><Clock size={16} /> {job.experience}</span>
                    <span className="meta-item"><GraduationCap size={16} /> {job.eligibility}</span>
                    <span className="meta-item"><Users size={16} /> {job.requirementsCount} Openings</span>
                    <span className="meta-item"><Calendar size={16} /> Released: {job.releaseDate}</span>
                  </div>
                  
                  <button 
                    className="add-to-tracker-btn"
                    onClick={() => {
                      onAddToTracker({
                        company: job.company,
                        position: job.role,
                        status: 'Applied', 
                        dateApplied: new Date().toISOString().split('T')[0]
                      });
                      window.open(job.applyLink || 'https://www.linkedin.com/jobs/', '_blank');
                      alert(`Added ${job.role} at ${job.company} to your Tracker!\n\nRedirecting you to the official job application page...`);
                    }}
                  >
                    <Briefcase size={16} style={{ marginRight: '6px' }} /> Add to Tracker & Apply
                  </button>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default JobOpenings;
