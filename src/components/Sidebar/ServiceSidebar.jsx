import React, { useState } from 'react';
import './ServiceSidebar.css';

const STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
  'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
  'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
  'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana',
  'Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
  'Delhi','Jammu & Kashmir','Ladakh','Chandigarh','Puducherry',
];

const RTO_BY_STATE = {
  'Rajasthan': ['RJ01 - Alwar','RJ02 - Barmer','RJ03 - Bharatpur','RJ04 - Bikaner',
    'RJ06 - Churu','RJ07 - Dungarpur','RJ09 - Jaipur','RJ14 - Jodhpur','RJ20 - Udaipur'],
  'default': ['Select RTO'],
};

const ServiceSidebar = () => {
  const [activeTab, setActiveTab] = useState('reg');
  const [regNo, setRegNo] = useState('');
  const [state, setState] = useState('');
  const [rto, setRto] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState({});

  const getRTOs = () => RTO_BY_STATE[state] || RTO_BY_STATE['default'];

  const validate = () => {
    const e = {};
    if (!regNo.trim()) e.regNo = 'Registration number is required';
    if (activeTab === 'reg' && !state) e.state = 'Please select a state';
    if (!accepted) e.accepted = 'Please accept terms';
    return e;
  };

  const handleProceed = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      alert(`Proceeding with: ${regNo.toUpperCase()}`);
    }
  };

  return (
    <aside className="service-sidebar" aria-label="Service Options">
      <div className="sidebar__header">
        <h2>Choose option to avail Services</h2>
      </div>

      <div className="sidebar__tabs" role="tablist">
        <button
          className={`tab-btn ${activeTab === 'reg' ? 'tab-btn--active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'reg'}
          onClick={() => setActiveTab('reg')}
        >
          <img
            src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/byregnNo.png?ln=images"
            alt="Vehicle Registration"
            className="tab-icon"
            onError={(e) => { e.target.style.display='none'; }}
          />
          <span>Vehicle<br />Registration No.</span>
        </button>

        <button
          className={`tab-btn ${activeTab === 'rto' ? 'tab-btn--active' : ''}`}
          role="tab"
          aria-selected={activeTab === 'rto'}
          onClick={() => setActiveTab('rto')}
        >
          <img
            src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/mobile-number-by-citizens.jpg?ln=images"
            alt="Registering Authority"
            className="tab-icon"
            onError={(e) => { e.target.style.display='none'; }}
          />
          <span>Registering<br />Authority.</span>
        </button>
      </div>

      <div className="sidebar__form">
        <div className="form-group">
          <input
            type="text"
            className={`form-input ${errors.regNo ? 'form-input--error' : ''}`}
            placeholder="ENTER REGISTRATION NUMBER"
            value={regNo}
            onChange={(e) => {
              setRegNo(e.target.value.toUpperCase());
              setErrors(prev => ({ ...prev, regNo: '' }));
            }}
            aria-label="Vehicle Registration Number"
            aria-invalid={!!errors.regNo}
          />
          {errors.regNo && <span className="form-error">{errors.regNo}</span>}
        </div>

        {activeTab === 'reg' && (
          <>
            <div className="form-group">
              <select
                className={`form-select ${errors.state ? 'form-input--error' : ''}`}
                value={state}
                onChange={(e) => {
                  setState(e.target.value);
                  setRto('');
                  setErrors(prev => ({ ...prev, state: '' }));
                }}
                aria-label="Select State"
              >
                <option value="">SELECT STATE</option>
                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.state && <span className="form-error">{errors.state}</span>}
            </div>

            <div className="form-group">
              <select
                className="form-select"
                value={rto}
                onChange={(e) => setRto(e.target.value)}
                aria-label="Select RTO"
                disabled={!state}
              >
                <option value="">SELECT RTO</option>
                {state && getRTOs().map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </>
        )}

        <div className="form-group form-group--checkbox">
          <label className={`checkbox-label ${errors.accepted ? 'checkbox-label--error' : ''}`}>
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => {
                setAccepted(e.target.checked);
                setErrors(prev => ({ ...prev, accepted: '' }));
              }}
              aria-label="Accept privacy policy and terms of service"
            />
            <span>
              I accept to have read the{' '}
              <button className="text-link" onClick={(e) => e.preventDefault()}>Privacy Policy</button>
              {' '}and{' '}
              <button className="text-link" onClick={(e) => e.preventDefault()}>Terms of Service</button>
              {' '}for processing of my personal data into the system
            </span>
          </label>
          {errors.accepted && <span className="form-error">{errors.accepted}</span>}
        </div>

        <button
          className="proceed-btn"
          onClick={handleProceed}
          aria-label="Proceed with vehicle lookup"
        >
          Proceed
        </button>
      </div>
    </aside>
  );
};

export default ServiceSidebar;
