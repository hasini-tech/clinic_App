import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const styles = {
  footer: {
    backgroundColor: '#F0FFF0', 
    color: '#000000', // Changed to black for default text (copyright)
    padding: '30px 20px', 
    textAlign: 'center',
    borderTop: '1px solid #2d3748', 
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  nav: {
    marginBottom: '20px',
  },
  footerLink: {
    color: '#000000', // Changed to black for footer links
    textDecoration: 'none',
    margin: '0 15px',
    fontSize: '1rem',
    transition: 'color 0.3s ease', 
  },
  footerLinkHover: {
    color: '#333333', // A slightly lighter black for hover effect
  },
  copyright: {
    marginTop: '16px',
    fontSize: '0.9rem',
    color: '#000000', // Changed to black for copyright text
  }
};

const Footer = () => {
  const [hoveredLink, setHoveredLink] = useState(null);

  const handleMouseEnter = (linkName) => {
    setHoveredLink(linkName);
  };

  const handleMouseLeave = () => {
    setHoveredLink(null);
  };

  const footerLinks = [
    { text: 'Home', path: '/', isRouterLink: true },
    { text: 'About Us', path: '/about', isRouterLink: true },
    { text: 'Services', path: '/#services', isRouterLink: false },
    { text: 'Contact Us', path: '/#contact', isRouterLink: false },
    { text: 'Terms and Conditions', path: '/terms', isRouterLink: true },
  ];

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <nav style={styles.nav}>
          {footerLinks.map(({ text, path, isRouterLink }) => 
            isRouterLink ? (
              <Link
                key={text}
                to={path}
                style={{
                  ...styles.footerLink,
                  ...(hoveredLink === text ? styles.footerLinkHover : {}),
                }}
                onMouseEnter={() => handleMouseEnter(text)}
                onMouseLeave={handleMouseLeave}
              >
                {text}
              </Link>
            ) : (
              <a
                key={text}
                href={path}
                style={{
                  ...styles.footerLink,
                  ...(hoveredLink === text ? styles.footerLinkHover : {}),
                }}
                onMouseEnter={() => handleMouseEnter(text)}
                onMouseLeave={handleMouseLeave}
              >
                {text}
              </a>
            )
          )}
        </nav>
        <p style={styles.copyright}>
          &copy; {new Date().getFullYear()} Karpagam Clinic. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;