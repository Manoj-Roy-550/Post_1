import React from 'react';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, BriefcaseBusiness, Building2, Mail, MapPin,
  Pause, Play, RefreshCw, Users, Phone, UserRound
} from 'lucide-react';

const API_URL = 'https://randomuser.me/api/?results=12&nat=us,gb,ca,au,in&inc=name,email,phone,location,picture,login,gender';

function formatName(person) {
  return `${person.name.first} ${person.name.last}`;
}

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isPlaying, setIsPlaying] = useState(true);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('The employee service is unavailable.');
      const data = await response.json();
      if (!data.results?.length) throw new Error('No employee records were returned.');
      setEmployees(data.results);
      setActiveIndex(0);
    } catch (err) {
      setError(err.message || 'Something went wrong. Pleasee try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadEmployees(); }, [loadEmployees]);

  const nextEmployee = useCallback(() => {
    setActiveIndex((current) => (current + 1) % employees.length);
  }, [employees.length]);

  const previousEmployee = () => {
    setActiveIndex((current) => (current - 1 + employees.length) % employees.length);
  };

  useEffect(() => {
    if (!isPlaying || employees.length < 2 || loading) return undefined;
    const timer = window.setInterval(nextEmployee, 5000);
    return () => window.clearInterval(timer);
  }, [isPlaying, employees.length, loading, nextEmployee]);

  const employee = employees[activeIndex];

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="PeopleSpace home">
          <span className="brand-mark"><Users size={21} /></span>
          <span>people<span className="brand-light">space</span></span>
        </a>
        <div className="topbar-tag"><span className="live-dot" /> TEAM DIRECTORY</div>
      </header>

      <section className="intro" id="home">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
          <p className="eyebrow">GET TO KNOW THE PEOPLE</p>
          <h1>Great people make<br /><span>great things happen.</span></h1>
          <p className="intro-copy">Meet the talented people behind the work. Explore our employee directory, one profile at a time.</p>
        </motion.div>
      </section>

      <section className="showcase" aria-label="Employee profiles">
        <div className="section-heading">
          <div><p className="eyebrow">OUR PEOPLE</p><h2>Employee spotlight</h2></div>
          <div className="count-pill"><Users size={15} /> {employees.length || '—'} members</div>
        </div>

        {loading ? (
          <div className="state-card"><div className="spinner" /><h3>Finding our people...</h3><p>Loading employee profiles for you.</p></div>
        ) : error ? (
          <div className="state-card error-state"><div className="state-icon">!</div><h3>We couldn't load the team</h3><p>{error}</p><button className="primary-button" onClick={loadEmployees}><RefreshCw size={16} /> Try again</button></div>
        ) : employee ? (
          <>
            <div className="card-stage">
              <AnimatePresence mode="wait">
                <motion.article
                  key={employee.login.uuid}
                  className="employee-card"
                  initial={{ opacity: 0, y: 24, scale: .975, rotateX: 4 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0, y: -18, scale: .98 }}
                  transition={{ duration: .42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="card-banner"><span className="profile-label"><span className="live-dot" /> TEAM MEMBER</span><span className="employee-number">PROFILE {String(activeIndex + 1).padStart(2, '0')}</span></div>
                  <div className="profile-main">
                    <motion.img key={employee.picture.large} className="avatar" src={employee.picture.large} alt={formatName(employee)} initial={{ scale: .8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: .12, duration: .35 }} />
                    <div className="profile-copy"><span className="role-chip"><BriefcaseBusiness size={13} /> Team associate</span><h3>{formatName(employee)}</h3><p className="profile-subtitle">{employee.location.city}, {employee.location.country}</p></div>
                  </div>
                  <div className="card-divider" />
                  <div className="details-grid">
                    <div className="detail-item"><span className="detail-icon"><Mail size={17} /></span><div><small>EMAIL ADDRESS</small><a href={`mailto:${employee.email}`}>{employee.email}</a></div></div>
                    <div className="detail-item"><span className="detail-icon"><Phone size={17} /></span><div><small>PHONE NUMBER</small><a href={`tel:${employee.phone}`}>{employee.phone}</a></div></div>
                    <div className="detail-item"><span className="detail-icon"><MapPin size={17} /></span><div><small>LOCATION</small><strong>{employee.location.city}, {employee.location.state}</strong></div></div>
                    <div className="detail-item"><span className="detail-icon"><UserRound size={17} /></span><div><small>GENDER</small><strong className="capitalize">{employee.gender}</strong></div></div>
                  </div>
                  <div className="card-footer"><span><Building2 size={15} /> PeopleSpace team</span><span>Connecting people <span className="heart">✦</span></span></div>
                </motion.article>
              </AnimatePresence>
            </div>

            <div className="controls">
              <button className="icon-button" onClick={previousEmployee} aria-label="Previous employee"><ArrowLeft size={19} /></button>
              <div className="progress-area"><div className="progress-label"><span>EMPLOYEE <b>{String(activeIndex + 1).padStart(2, '0')}</b></span><span>{String(employees.length).padStart(2, '0')} TOTAL</span></div><div className="progress-track"><motion.div className="progress-fill" animate={{ width: `${((activeIndex + 1) / employees.length) * 100}%` }} transition={{ duration: .35 }} /></div></div>
              <button className="icon-button" onClick={nextEmployee} aria-label="Next employee"><ArrowRight size={19} /></button>
              <button className="play-button" onClick={() => setIsPlaying((value) => !value)} aria-label={isPlaying ? 'Pause autoplay' : 'Resume autoplay'}>{isPlaying ? <Pause size={16} /> : <Play size={16} />}{isPlaying ? 'Pause' : 'Auto play'}</button>
            </div>
            <p className="auto-note">{isPlaying ? 'AUTOMATICALLY SHOWING NEXT PROFILE EVERY 5 SECONDS' : 'AUTOPLAY PAUSED · USE THE ARROWS TO BROWSE'}</p>
          </>
        ) : null}
      </section>

      <footer className="footer"><span>© 2026 PeopleSpace</span><span>Built with React <span className="heart">✦</span></span></footer>
    </main>
  );
}
