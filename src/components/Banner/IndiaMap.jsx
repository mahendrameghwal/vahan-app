import React, { useState } from 'react';
import './IndiaMap.css';

const IndiaMap = () => {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <aside className="india-map-panel" aria-label="India Map">
      <div className="map-panel__header">
        <h2>Explore State Wise Vahan Services</h2>
      </div>
      <div className="india-map__body">
        <div className="india-map__container">
          {!imgLoaded && (
            <div className="india-map__skeleton" aria-hidden="true" />
          )}
          <img
            src="https://vahan.parivahan.gov.in/vahanservice/vahan/javax.faces.resource/India_map_new.png?ln=images"
            alt="Map of India — click a state to explore vehicle services"
            className={`india-map__img ${imgLoaded ? 'india-map__img--loaded' : ''}`}
            onLoad={() => setImgLoaded(true)}
            onError={(e) => { e.target.style.opacity = '0.4'; setImgLoaded(true); }}
            draggable={false}
          />
        </div>
      </div>
    </aside>
  );
};

export default IndiaMap;
