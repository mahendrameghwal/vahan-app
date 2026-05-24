import React from 'react';
import './FraudAlert.css';

const FraudAlert = () => {
  return (
    <div className="fraud-alert">
      <img
        src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/mobile-number-by-citizens.jpg?ln=images"
        alt="Beware of Fraudulent Websites and Apps"
        className="fraud-alert__img"
        style={{ objectFit: 'cover', objectPosition: 'left center', width: '100%', height: '100%', display: 'block', backgroundColor: '#007481' }}
      />
    </div>
  );
};

export default FraudAlert;
