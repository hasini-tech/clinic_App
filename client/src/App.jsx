import React from 'react';

// Import the separated components
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import AppointmentForm from './components/AppointmentForm.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <AppointmentForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;