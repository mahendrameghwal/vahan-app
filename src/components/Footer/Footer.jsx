import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <p className="footer__line">
          VAHAN 4.0 (Citizen Services) ~onlineapp01~135~8015 vahan.parivahan.gov.in (Build Version:052020261200)
        </p>
        <p className="footer__line">
          Site Best viewed in Google Chrome
        </p>
        <p className="footer__line">
          This Website belongs to Ministry of Road Transport & Highways (MoRTH)
        </p>
        <p className="footer__line footer__line--bold">
          Government of India
        </p>
      </div>
    </footer>
  );
};

export default Footer;
