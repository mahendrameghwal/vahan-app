import React, { useState } from 'react';
import './TopBar.css';

const TopBar = () => {
  const [fontSize, setFontSize] = useState('normal');

  const handleFontSize = (size) => {
    setFontSize(size);
    const root = document.documentElement;
    if (size === 'large') root.style.fontSize = '16px';
    else if (size === 'xlarge') root.style.fontSize = '18px';
    else root.style.fontSize = '14px';
  };

  return (
    <div className="top-bar" role="banner">
      <div className="top-bar__alert">
        <marquee scrollamount="3" direction="left" behavior="scroll">
          F5 , CTRL+F5 and Right-Click are disabled on service pages due to security/technical reasons. If unable to view page properly, clear your cookies/browser history and then try again.
        </marquee>
      </div>
      <div className="top-bar__controls">
        <div className="top-bar__lang">
          <select aria-label="Select Language" defaultValue="English">
            <option>English</option>
            <option>हिन्दी</option>
          </select>
        </div>
        <div className="top-bar__font-controls" aria-label="Font size controls">
          <button
            className={`font-btn ${fontSize === 'xlarge' ? 'active' : ''}`}
            onClick={() => handleFontSize('xlarge')}
            title="Large font"
            aria-label="Increase font size large"
          >A+</button>
          <button
            className={`font-btn font-btn--mid ${fontSize === 'normal' ? 'active' : ''}`}
            onClick={() => handleFontSize('normal')}
            title="Normal font"
            aria-label="Normal font size"
          >A</button>
          <button
            className={`font-btn font-btn--sm ${fontSize === 'large' ? '' : ''}`}
            onClick={() => handleFontSize('small')}
            title="Small font"
            aria-label="Decrease font size"
          >A-</button>
        </div>
        <div className="top-bar__icons">
          <button className="icon-btn icon-btn--blue" title="Help" aria-label="Help">?</button>
          <button className="icon-btn icon-btn--orange" title="Contact" aria-label="Contact">✉</button>
          <button className="icon-btn icon-btn--teal" title="Phone" aria-label="Phone">📞</button>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
