import React from 'react';
import './styles/global.css';
import './App.css';
import Header from './components/Header/index';
import ServiceSidebar from './components/Sidebar/ServiceSidebar';
import FraudAlert from './components/Banner/FraudAlert';
import IndiaMap from './components/Banner/IndiaMap';
import Footer from './components/Footer/Footer';

const App = () => {
  return (
    <div className="app-shell">
      <Header />

      <main className="app-main" role="main">
        <div className="main-layout">
          <ServiceSidebar />
          <FraudAlert />
          <IndiaMap />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
