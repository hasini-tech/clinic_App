import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  const styles = {
    header: {
      backgroundColor: '#ffffff',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    },
    nav: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    logo: {
      fontSize: '1.8rem',
      fontWeight: 'bold',
      color: '#2d3748',
      textDecoration: 'none',
    },
    navLinks: {
      display: 'flex',
      gap: '2rem',
      alignItems: 'center',
      listStyle: 'none',
      margin: 0,
      padding: 0,
    },
    navLink: {
      textDecoration: 'none',
      color: '#4a5568',
      fontWeight: '600',
      padding: '0.5rem 1rem',
      borderRadius: '6px',
      transition: 'all 0.3s ease',
    },
    activeNavLink: {
      backgroundColor: '#00796b',
      color: 'white',
    },
    mobileMenuButton: {
      display: 'none',
      background: 'none',
      border: 'none',
      fontSize: '1.5rem',
      cursor: 'pointer',
      color: '#2d3748',
    },
    mobileNav: {
      display: 'none',
      flexDirection: 'column',
      gap: '1rem',
      padding: '1rem 2rem',
      backgroundColor: '#ffffff',
      borderTop: '1px solid #e2e8f0',
    },
    mobileNavLink: {
      textDecoration: 'none',
      color: '#4a5568',
      fontWeight: '600',
      padding: '0.5rem 0',
      borderBottom: '1px solid #f7fafc',
    },
    activeMobileNavLink: {
      color: '#00796b',
      borderBottom: '2px solid #00796b',
    },
  };

  return (
    <header style={styles.header}>
      <nav style={styles.nav}>
        <Link to="/" style={styles.logo}>
          Karpagam Clinic
        </Link>

        {/* Desktop Navigation */}
        <ul style={styles.navLinks}>
          <li>
            <Link 
              to="/" 
              style={{
                ...styles.navLink,
                ...(isActiveLink('/') && styles.activeNavLink)
              }}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/about" 
              style={{
                ...styles.navLink,
                ...(isActiveLink('/about') && styles.activeNavLink)
              }}
            >
              About Us
            </Link>
          </li>
          <li>
            <Link 
              to="/services" 
              style={{
                ...styles.navLink,
                ...(isActiveLink('/services') && styles.activeNavLink)
              }}
            >
              Services
            </Link>
          </li>
          <li>
            <Link 
              to="/contact" 
              style={{
                ...styles.navLink,
                ...(isActiveLink('/contact') && styles.activeNavLink)
              }}
            >
              Contact Us
            </Link>
          </li>
          <li>
            <Link 
              to="/enquiry-form" 
              style={{
                ...styles.navLink,
                ...(isActiveLink('/enquiry-form') && styles.activeNavLink)
              }}
            >
              Enquiry Form
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button 
          style={styles.mobileMenuButton}
          onClick={toggleMenu}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div style={styles.mobileNav}>
          <Link 
            to="/" 
            style={{
              ...styles.mobileNavLink,
              ...(isActiveLink('/') && styles.activeMobileNavLink)
            }}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/about" 
            style={{
              ...styles.mobileNavLink,
              ...(isActiveLink('/about') && styles.activeMobileNavLink)
            }}
            onClick={() => setIsMenuOpen(false)}
          >
            About Us
          </Link>
          <Link 
            to="/services" 
            style={{
              ...styles.mobileNavLink,
              ...(isActiveLink('/services') && styles.activeMobileNavLink)
            }}
            onClick={() => setIsMenuOpen(false)}
          >
            Services
          </Link>
          <Link 
            to="/contact" 
            style={{
              ...styles.mobileNavLink,
              ...(isActiveLink('/contact') && styles.activeMobileNavLink)
            }}
            onClick={() => setIsMenuOpen(false)}
          >
            Contact Us
          </Link>
          <Link 
            to="/enquiry-form" 
            style={{
              ...styles.mobileNavLink,
              ...(isActiveLink('/enquiry-form') && styles.activeMobileNavLink)
            }}
            onClick={() => setIsMenuOpen(false)}
          >
            Enquiry Form
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;