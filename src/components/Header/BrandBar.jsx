import React from 'react';
import './BrandBar.css';

const BrandBar = () => {
  return (
    <div className="brand-bar">
      <div className="brand-bar__left">
        {/* Vahan Citizen Services Logo */}
        <div className="brand-bar__vahan">
          <img
            src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/top-header-icons/VahanCitzenServicelogo.png?ln=images"
            alt="Vahan Citizen Services"
            className="brand-bar__vahan-logo"
          />
        </div>

        <div className="brand-bar__divider" />

        {/* Ministry Info */}
        <div className="brand-bar__ministry-info">
          <span className="brand-bar__gov-english">Government of India</span>
          <span className="brand-bar__ministry-english">MINISTRY OF ROAD TRANSPORT AND HIGHWAYS</span>
        </div>
      </div>

      {/* Right logos */}
      <div className="brand-bar__right">
        <div className="brand-bar__tagline">
          <span className="tagline-hindi">एक कदम स्वच्छता की ओर</span>
        </div>
        <img
          src="https://vahan.parivahan.gov.in/vahanservice/resources/images/swachh_bharat.png"
          alt="Swachh Bharat"
          className="brand-logo swachh-logo"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>
    </div>
  );
};

export default BrandBar;
