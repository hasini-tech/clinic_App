import React from 'react';
import NaturalBackgroundImage from '../img/herosectionimg.png';

const styles = {
  section: {
    padding: '64px 24px',
    position: 'relative',
    textAlign: 'center',
    color: 'white',
    backgroundImage: `url(${NaturalBackgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed', // Keeps the background image fixed while scrolling
    minHeight: '60vh', // Ensure enough height for the content
    display: 'flex', // Use flexbox for vertical centering of content
    alignItems: 'center', // Center content vertically
    justifyContent: 'center', // Center content horizontally
  },
  // MODIFIED: Darkened the overlay and added a subtle blue tint
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)', // Darker black with a subtle blue tint (R, G, B, Opacity)
    // You can also try: 'rgba(0, 0, 0, 0.7)' for just darker black
    // Or: 'rgba(50, 0, 0, 0.7)' for a dark red tint
    zIndex: 1,
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    position: 'relative',
    zIndex: 2, // Ensure container content is above the overlay
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '20px', // Add some internal padding to the container
  },
  h2: {
    fontSize: '2.5rem',
    fontWeight: 'normal',
    color: '#ffffff',
    marginBottom: '8px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.6)', // Add text shadow for better readability
  },
  h3: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#a7ffeb', // A light teal, good for contrast
    marginBottom: '24px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.6)',
  },
  textContent: {
    color: '#f0f0f0',
    fontSize: '1.2rem',
    lineHeight: '1.7',
    maxWidth: '800px',
    textShadow: '1px 1px 3px rgba(0,0,0,0.5)',
  },
  button: {
    backgroundColor: '#00796b', // Original color
    color: '#ffffff',
    fontWeight: 'bold',
    padding: '12px 24px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    marginTop: '32px',
    fontSize: '1rem',
    transition: 'background-color 0.3s ease, transform 0.2s ease', // Added transform for a subtle hover effect
    boxShadow: '0 4px 8px rgba(0,0,0,0.3)', // Add a subtle shadow to the button
  },
  // New style for button hover state
  buttonHover: {
    backgroundColor: '#004d40', // Darker green on hover
    transform: 'translateY(-2px)', // Lift button slightly on hover
  }
};

const Hero = () => {
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <section id="about" style={styles.section}>
      <div style={styles.overlay}></div>
      <div style={styles.container}>
        <h2 style={styles.h2}>Getting to Know</h2>
        <h3 style={styles.h3}>"Coimbatore Dietitian Pradeepa"</h3>
        <div style={styles.textContent}>
          <p>
            <strong>Pradeepa Saravanan</strong> is a Coimbatore-based consultant Dietitian/Nutritionist...
          </p>
          <p style={{ marginTop: '16px' }}>
            She says, "Diet is the cornerstone of health and vitality..."
          </p>
          <button
            style={{ ...styles.button, ...(isHovered ? styles.buttonHover : {}) }} // Apply hover style conditionally
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            How do you feel being a dietitian?
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;