import React, { useState } from 'react';

// 1. IMPORT YOUR IMAGE
// The path '../img/image2.png' goes up one directory from 'components' 
// and then into the 'img' folder.
import profileImage from '../img/image2.png';

// --- TEXT CONTENT ---
const shortBio = `
  I’m Dietitian Karpagam, a practical and service-oriented nutrition professional with over 6 years of experience in clinical and lifestyle nutrition. After completing my M.Sc. in Clinical Nutrition and working at Apollo Hospitals, Chennai, I’ve helped hundreds of individuals transform their health through science-based, realistic diet plans.
`;

const longBio = `
  I’m Karpagam, Clinical dietitian—a practical, empathetic, and service-oriented nutrition professional with over 6 years of experience helping people achieve sustainable health transformations through the most powerful medicine—food.

  After completing my M.Sc. in Clinical Nutrition from Sri Ramachandra Institute of Higher Education and Research, I began my career at Apollo Hospitals, Greams Road, Chennai, where I gained rich hands-on experience managing diverse clinical and lifestyle cases.

  Over the years, I’ve helped individuals reclaim their health—from a 55-year-old prediabetic woman who has maintained normal A1c levels for over three years, to busy working professionals who achieved healthy weight loss without fad or restrictive diets.

  At Karps Wellness, I bring science-backed nutrition, practical meal planning, and lifestyle guidance together—to create customised diet programs that are easy to follow, enjoyable, and result-oriented.

  My approach is simple:
  ✨ No extremes. No deprivation.
  💡 Just conscious eating, consistent habits, and smart nutrition choices.

  Beyond consultations, I’ve also been part of several nutrition awareness programs, motivational talks, and health events, where I share one core message: wellness doesn’t begin in the lab or the gym—it begins on your plate.

  Whether it’s for weight loss, diabetes management, PCOS, chronic disease management or simply eating better—I’m here to help you make nutrition a part of your lifestyle, not a temporary fix.

  Because true wellness starts from within—and I’m here to guide you, one meal, one habit, and one conscious step at a time.
`;


// --- STYLES ---
const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '1100px',
    margin: '40px auto',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
  },
  title: {
    fontSize: '2.8rem',
    fontWeight: '700',
    color: '#1a202c',
    marginBottom: '30px',
    textAlign: 'center',
    borderBottom: '3px solid #a7ffeb',
    paddingBottom: '10px',
  },
  mainContent: {
    display: 'flex',
    flexDirection: 'row',
    gap: '40px',
    alignItems: 'flex-start',
  },
  textColumn: {
    flex: '2',
    fontSize: '1.1rem',
    color: '#4a5568',
    lineHeight: '1.7',
  },
  imageColumn: {
    flex: '1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    maxWidth: '100%',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  },
  highlight: {
    fontWeight: '600',
    color: '#2d3748',
  },
  quote: {
    fontStyle: 'italic',
    textAlign: 'center',
    fontSize: '1.2rem',
    margin: '30px 0',
    color: '#1a202c',
    padding: '15px',
    borderLeft: '5px solid #a7ffeb',
    backgroundColor: '#f0fffd',
  },
  button: {
    marginTop: '25px',
    padding: '12px 25px',
    backgroundColor: '#1a202c',
    color: '#a7ffeb',
    textDecoration: 'none',
    fontWeight: 'bold',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
    fontFamily: 'sans-serif',
    transition: 'background-color 0.3s ease, transform 0.2s ease',
  },
};


// --- COMPONENT ---
const AboutUs = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>About Dietitian Karpagam</h1>
      
      <div style={styles.mainContent}>
        {/* Left Column: Text Content */}
        <div style={styles.textColumn}>
          {isExpanded 
            ? longBio.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>) 
            : <p>{shortBio}</p>
          }

          <p>
            If you’re ready to eat better, feel better, and live better —
          </p>

          <blockquote style={styles.quote}>
            "Wellness doesn’t begin in the lab or gym — it begins on your plate."
          </blockquote>
          
          <button
            style={styles.button}
            onClick={handleToggle}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            {isExpanded ? 'Show Less' : 'Know More About Me →'}
          </button>
        </div>

        {/* Right Column: Image */}
        <div style={styles.imageColumn}>
          {/* 2. USE THE IMPORTED IMAGE VARIABLE HERE */}
          <img 
            src={profileImage} 
            alt="Dietitian Karpagam" 
            style={styles.image} 
          />
        </div>
      </div>
    </div>
  );
};

export default AboutUs;