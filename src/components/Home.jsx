import React from 'react';
import { Briefcase, List, Sparkles } from 'lucide-react';

const Home = ({ onNavigate }) => {
  return (
    <div className="home-container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Home Banner */}
      <div style={{ width: '100%', height: '450px', borderRadius: '24px', overflow: 'hidden', border: '1px solid rgba(212, 193, 165, 0.4)', boxShadow: '0 12px 40px 0 rgba(62, 49, 36, 0.12)' }}>
        <img src="/home_page_banner.jpg" alt="Vantage Home Banner" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>

      <div className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <Sparkles size={48} color="var(--accent-color)" />
        <h2 style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', color: 'var(--text-primary)', margin: 0 }}>Welcome to Vantage</h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '600px', lineHeight: 1.6 }}>
          Your sophisticated companion for navigating the modern job market. Vantage combines elegant design with powerful tools to help you discover new opportunities and track your application progress with ease.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer', transition: 'transform 0.2s ease', border: '1px solid rgba(212, 193, 165, 0.4)' }} onClick={() => onNavigate('openings')}>
          <Briefcase size={32} color="var(--accent-color)" />
          <h3 style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', color: 'var(--text-primary)', margin: 0 }}>Discover Opportunities</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>
            Browse a curated list of job openings across various sectors including IT, Government, and Non-Technical roles. Filter by location, salary, and experience to find your perfect match.
          </p>
          <button className="btn btn-primary" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>Explore Jobs</button>
        </div>

        <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer', transition: 'transform 0.2s ease', border: '1px solid rgba(212, 193, 165, 0.4)' }} onClick={() => onNavigate('tracker')}>
          <List size={32} color="var(--accent-color)" />
          <h3 style={{ fontFamily: 'Playfair Display', fontSize: '1.5rem', color: 'var(--text-primary)', margin: 0 }}>Track Applications</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>
            Keep your job search organized. Log new applications, update interview statuses, and monitor your progress all in one elegant, centralized dashboard.
          </p>
          <button className="btn btn-primary" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>Open Tracker</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
