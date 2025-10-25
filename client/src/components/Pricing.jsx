import React, { useState } from 'react';
import { FaUserMd, FaLeaf, FaDumbbell, FaTimes, FaWhatsapp } from 'react-icons/fa';

// --- DATA FOR THE CLINIC ---
const pricingPlans = [
  {
    icon: <FaUserMd size={30} />,
    title: 'ONE-TIME NUTRITION CONSULTATION',
    subtitle: 'Perfect for those who need quick expert guidance.',
    price: '699',
    priceDetails: '/session',
    features: [
      '30-40 min consultation (Zoom / voice call / in-person)',
      'Nutritional assessment & goal setting',
      'General diet advice tailored to your lifestyle',
      'One follow-up message for clarification (within 7 days)',
      'Guidance on next steps if you plan to enrol later',
    ],
    idealFor: 'First-time clients seeking professional direction before starting a plan.',
    buttonText: 'BOOK CONSULTATION',
    planType: 'One-time Consultation'
  },
  {
    icon: <FaLeaf size={30} />,
    title: '1-MONTH HEALTHY EATING PROGRAM',
    subtitle: 'Focus on building sustainable healthy eating habits.',
    price: '3999',
    priceDetails: '/30 days',
    features: [
      'Nutritional assessment & goal setting',
      'Personalised diet chart (shared within 24 hrs post-assessment)',
      'Diet explanation call for you & a family member',
      'Weekly WhatsApp check-ins',
      'Recipes & easy meal swaps',
      'Minor modifications to plan during the month',
    ],
    idealFor: 'Those who want to understand their body, improve consistency, and eat mindfully before committing long-term.',
    buttonText: 'JOIN 1-MONTH PLAN',
    planType: '1-Month Plan'
  },
  {
    icon: <FaDumbbell size={30} />,
    title: '100 DAYS DIET PROGRAM',
    subtitle: 'Transform your eating habits and metabolism — the sustainable way.',
    price: '10999',
    priceDetails: '/100 days',
    features: [
      'In-depth nutritional assessment (Zoom / Call / In-person)',
      'Personalized 100-day diet plan',
      'Diet explanation call for you & a family member',
      'Recipes & easy meal swaps',
      'Daily WhatsApp follow-up & accountability',
      'Fortnightly progress reviews',
      'Plan adjustments for travel, illness, or lifestyle changes',
      'Ongoing motivation & expert monitoring',
      'Optional home workout guidance by a Certified Fitness Coach (available at extra cost based on the number of sessions opted)',
    ],
    idealFor: 'Clients looking for lasting results, hormonal balance, and consistent progress.',
    buttonText: 'JOIN 100 DAYS PROGRAM',
    planType: '100 Days Program'
  },
];

// --- Main Pricing Component ---
const Pricing = () => {
  const [showForm, setShowForm] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');
  const [formData, setFormData] = useState({
    enquiringFor: '',
    relation: '',
    fullName: '',
    age: '',
    gender: '',
    contactNumber: '',
    email: '',
    location: '',
    occupation: '',
    goals: {
      weightLoss: false,
      weightGain: false,
      pcos: false,
      diabetes: false,
      thyroid: false,
      cholesterol: false,
      hypertension: false,
      pregnancy: false,
      childNutrition: false,
      generalWellness: false,
    },
    otherGoal: '',
    height: '',
    currentWeight: '',
    waistCircumference: '',
    hipCircumference: '',
    medicalConditions: '',
    consultationMode: '',
    howDidYouHear: '',
    selectedPlan: ''
  });

  // Nutrition goals data
  const nutritionGoals = [
    { key: 'weightLoss', label: 'Weight loss' },
    { key: 'weightGain', label: 'Weight gain' },
    { key: 'pcos', label: 'PCOS / PCOD management' },
    { key: 'diabetes', label: 'Diabetes / Blood sugar control' },
    { key: 'thyroid', label: 'Thyroid management' },
    { key: 'cholesterol', label: 'Cholesterol / Lipid management' },
    { key: 'hypertension', label: 'Hypertension / BP management' },
    { key: 'pregnancy', label: 'Pre-conception / Pregnancy nutrition' },
    { key: 'childNutrition', label: 'Child nutrition' },
    { key: 'generalWellness', label: 'General wellness / Healthy eating' },
  ];

  const referralOptions = [
    "Google",
    "Instagram",
    "Facebook",
    "Referral",
    "Doctor",
    "Other",
  ];

  const openForm = (planType) => {
    setSelectedPlan(planType);
    setFormData(prev => ({ ...prev, selectedPlan: planType }));
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setSelectedPlan('');
    setFormData({
      enquiringFor: '',
      relation: '',
      fullName: '',
      age: '',
      gender: '',
      contactNumber: '',
      email: '',
      location: '',
      occupation: '',
      goals: {
        weightLoss: false,
        weightGain: false,
        pcos: false,
        diabetes: false,
        thyroid: false,
        cholesterol: false,
        hypertension: false,
        pregnancy: false,
        childNutrition: false,
        generalWellness: false,
      },
      otherGoal: '',
      height: '',
      currentWeight: '',
      waistCircumference: '',
      hipCircumference: '',
      medicalConditions: '',
      consultationMode: '',
      howDidYouHear: '',
      selectedPlan: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData({
      ...formData,
      goals: { ...formData.goals, [name]: checked },
    });
  };

  const sendToWhatsApp = () => {
    const phoneNumber = "919876543210"; // Replace with your WhatsApp number
    
    const selectedGoals = Object.keys(formData.goals)
      .filter((key) => formData.goals[key])
      .map(key => {
        // Convert camelCase to readable text
        return key.replace(/([A-Z])/g, ' $1')
                 .replace(/^./, str => str.toUpperCase())
                 .trim();
      });

    const finalGoals = formData.otherGoal
      ? [...selectedGoals, formData.otherGoal]
      : selectedGoals;

    const message = `
*NEW CLIENT ENQUIRY - NUTRITION CONSULTATION*

*📋 PLAN SELECTED:* ${formData.selectedPlan}

*👤 PERSONAL DETAILS:*
*Enquiring For:* ${formData.enquiringFor || 'Not specified'}
${formData.enquiringFor === 'Someone else' ? `*Relation:* ${formData.relation}` : ''}
*Full Name:* ${formData.fullName}
*Age:* ${formData.age}
*Gender:* ${formData.gender}
*Contact:* ${formData.contactNumber}
*Email:* ${formData.email || 'Not provided'}
*Location:* ${formData.location}
*Occupation:* ${formData.occupation}

*🎯 HEALTH GOALS:*
${finalGoals.length > 0 ? finalGoals.map(goal => `• ${goal}`).join('\n') : 'No specific goals mentioned'}

*📊 HEALTH METRICS:*
*Height:* ${formData.height} cm
*Current Weight:* ${formData.currentWeight} kg
*Waist:* ${formData.waistCircumference || 'Not provided'} cm
*Hips:* ${formData.hipCircumference || 'Not provided'} cm

*🏥 MEDICAL INFORMATION:*
${formData.medicalConditions || 'No known medical conditions'}

*💬 CONSULTATION PREFERENCES:*
*Preferred Mode:* ${formData.consultationMode}
*How did you hear about us:* ${formData.howDidYouHear}

_Enquiry sent via website form_
    `.trim();

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    closeForm();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation for required fields
    const requiredFields = ['fullName', 'age', 'gender', 'contactNumber', 'location', 'occupation', 'height', 'currentWeight'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      alert('Please fill in all required fields (marked with *)');
      return;
    }
    
    if (!formData.enquiringFor) {
      alert('Please specify who you are enquiring for');
      return;
    }
    
    if (formData.enquiringFor === 'Someone else' && !formData.relation) {
      alert('Please specify your relation');
      return;
    }
    
    if (!formData.consultationMode) {
      alert('Please select preferred consultation mode');
      return;
    }
    
    if (!formData.howDidYouHear) {
      alert('Please let us know how you heard about us');
      return;
    }
    
    sendToWhatsApp();
  };

  return (
    <>
      <section style={styles.pricingSection}>
        <div style={styles.container}>
          {pricingPlans.map((plan, index) => (
            <div 
              key={index} 
              style={styles.card}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
              }}
            >
              <div style={styles.iconContainer}>{plan.icon}</div>
              <h2 style={styles.title}>{plan.title}</h2>
              <p style={styles.subtitle}>{plan.subtitle}</p>

              <div style={styles.priceContainer}>
                {plan.originalPrice && (
                  <span style={styles.originalPrice}>₹{plan.originalPrice}</span>
                )}
                {plan.discount && (
                  <span style={styles.discountBadge}>{plan.discount}</span>
                )}
              </div>

              <p style={styles.price}>
                <span style={styles.currency}>₹</span>
                {plan.price}
                <span style={styles.priceDetails}>{plan.priceDetails}</span>
              </p>

              <h3 style={styles.whatsIncluded}>WHAT'S INCLUDED:</h3>
              <ul style={styles.featuresList}>
                {plan.features.map((feature, i) => (
                  <li key={i} style={styles.featureItem}>
                    <span style={styles.checkmark}>✅</span> {feature}
                  </li>
                ))}
              </ul>

              <h3 style={styles.idealForTitle}>🔸 Ideal for:</h3>
              <p style={styles.idealForText}>{plan.idealFor}</p>

              <button 
                style={styles.button}
                onClick={() => openForm(plan.planType)}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#228b22';
                  e.target.style.borderColor = '#228b22';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#28a745';
                  e.target.style.borderColor = '#28a745';
                }}
              >
                {plan.buttonText} →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Client Enquiry Form Modal */}
      {showForm && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>
                <FaWhatsapp style={{ marginRight: '10px', color: '#25D366' }} />
                Client Enquiry Form - {selectedPlan}
              </h2>
              <button style={styles.closeButton} onClick={closeForm}>
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={styles.form}>
              {/* Section 1: Plan Selection */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Plan Selection</h3>
                <div style={styles.formGroup}>
                  <label style={styles.label}>Selected Plan *</label>
                  <input 
                    type="text" 
                    value={selectedPlan} 
                    style={styles.input} 
                    readOnly 
                  />
                </div>
              </div>

              {/* Section 2: Basic Information */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Basic Information</h3>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>1. Are you enquiring for: *</label>
                  <div style={styles.radioGroup}>
                    <label style={styles.radioLabel}>
                      <input 
                        type="radio" 
                        name="enquiringFor" 
                        value="Yourself" 
                        checked={formData.enquiringFor === 'Yourself'}
                        onChange={handleInputChange}
                        required 
                      />
                      Yourself
                    </label>
                    <label style={styles.radioLabel}>
                      <input 
                        type="radio" 
                        name="enquiringFor" 
                        value="Someone else" 
                        checked={formData.enquiringFor === 'Someone else'}
                        onChange={handleInputChange}
                      />
                      Someone else
                    </label>
                  </div>
                </div>

                {formData.enquiringFor === 'Someone else' && (
                  <div style={styles.formGroup}>
                    <label style={styles.label}>2. Please specify your relation: *</label>
                    <input 
                      type="text" 
                      name="relation" 
                      value={formData.relation}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="e.g., spouse, parent, friend"
                      required
                    />
                  </div>
                )}

                <div style={styles.formGroup}>
                  <label style={styles.label}>3. Full Name: *</label>
                  <input 
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    style={styles.input}
                    required 
                    placeholder="Enter your full name"
                  />
                </div>

                <div style={styles.formRow}>
                  <div style={styles.formGroupHalf}>
                    <label style={styles.label}>4. Age: *</label>
                    <input 
                      type="number" 
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      style={styles.input}
                      required 
                      placeholder="Your age"
                    />
                  </div>

                  <div style={styles.formGroupHalf}>
                    <label style={styles.label}>5. Gender: *</label>
                    <div style={styles.radioGroup}>
                      <label style={styles.radioLabel}>
                        <input 
                          type="radio" 
                          name="gender" 
                          value="Female" 
                          checked={formData.gender === 'Female'}
                          onChange={handleInputChange}
                          required 
                        />
                        Female
                      </label>
                      <label style={styles.radioLabel}>
                        <input 
                          type="radio" 
                          name="gender" 
                          value="Male" 
                          checked={formData.gender === 'Male'}
                          onChange={handleInputChange}
                        />
                        Male
                      </label>
                      <label style={styles.radioLabel}>
                        <input 
                          type="radio" 
                          name="gender" 
                          value="Other" 
                          checked={formData.gender === 'Other'}
                          onChange={handleInputChange}
                        />
                        Other
                      </label>
                    </div>
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>6. Contact Number: *</label>
                  <span style={styles.subLabel}>WhatsApp number preferred</span>
                  <input 
                    type="tel" 
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleInputChange}
                    style={styles.input}
                    required 
                    placeholder="Your WhatsApp number"
                  />
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>7. Email Address: (Optional)</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    style={styles.input}
                    placeholder="Enter your email"
                  />
                </div>

                <div style={styles.formRow}>
                  <div style={styles.formGroupHalf}>
                    <label style={styles.label}>8. City / Location: *</label>
                    <input 
                      type="text" 
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      style={styles.input}
                      required 
                      placeholder="Your city"
                    />
                  </div>

                  <div style={styles.formGroupHalf}>
                    <label style={styles.label}>9. Occupation: *</label>
                    <input 
                      type="text" 
                      name="occupation"
                      value={formData.occupation}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="e.g., IT professional, teacher, student"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Health Goals */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Health Goals</h3>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>10. Nutrition Concern / Goal:</label>
                  <span style={styles.subLabel}>Select one or more</span>
                  <div style={styles.checkboxGrid}>
                    {nutritionGoals.map(goal => (
                      <label key={goal.key} style={styles.checkboxLabel}>
                        <input 
                          type="checkbox" 
                          name={goal.key}
                          checked={formData.goals[goal.key]}
                          onChange={handleCheckboxChange}
                        />
                        {goal.label}
                      </label>
                    ))}
                  </div>
                  <input 
                    type="text" 
                    name="otherGoal" 
                    style={{...styles.input, marginTop: '12px'}} 
                    value={formData.otherGoal} 
                    onChange={handleInputChange} 
                    placeholder="Others (please specify)" 
                  />
                </div>
              </div>

              {/* Section 4: Health Metrics */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Health Metrics</h3>
                
                <div style={styles.formRow}>
                  <div style={styles.formGroupHalf}>
                    <label style={styles.label}>11. Height (in cm): *</label>
                    <input 
                      type="number" 
                      name="height"
                      value={formData.height}
                      onChange={handleInputChange}
                      style={styles.input}
                      required 
                      placeholder="Height in cm"
                    />
                  </div>

                  <div style={styles.formGroupHalf}>
                    <label style={styles.label}>12. Current Weight (in kg): *</label>
                    <input 
                      type="number" 
                      name="currentWeight"
                      value={formData.currentWeight}
                      onChange={handleInputChange}
                      step="0.1"
                      style={styles.input}
                      required 
                      placeholder="Weight in kg"
                    />
                  </div>
                </div>

                <div style={styles.formRow}>
                  <div style={styles.formGroupHalf}>
                    <label style={styles.label}>13. Waist Circumference (in cm): (Optional)</label>
                    <input 
                      type="number" 
                      name="waistCircumference"
                      value={formData.waistCircumference}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="Waist measurement"
                    />
                  </div>

                  <div style={styles.formGroupHalf}>
                    <label style={styles.label}>14. Hip Circumference (in cm): (Optional)</label>
                    <input 
                      type="number" 
                      name="hipCircumference"
                      value={formData.hipCircumference}
                      onChange={handleInputChange}
                      style={styles.input}
                      placeholder="Hip measurement"
                    />
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>15. Any known medical conditions or medications? (Optional)</label>
                  <textarea 
                    name="medicalConditions" 
                    value={formData.medicalConditions}
                    onChange={handleInputChange}
                    rows="4" 
                    style={styles.textarea}
                    placeholder="Please mention any medical conditions, medications, or allergies"
                  ></textarea>
                </div>
              </div>

              {/* Section 5: Consultation Preferences */}
              <div style={styles.section}>
                <h3 style={styles.sectionTitle}>Consultation Preferences</h3>
                
                <div style={styles.formGroup}>
                  <label style={styles.label}>16. Preferred consultation mode: *</label>
                  <div style={styles.radioGroup}>
                    <label style={styles.radioLabel}>
                      <input 
                        type="radio" 
                        name="consultationMode" 
                        value="Online" 
                        checked={formData.consultationMode === 'Online'}
                        onChange={handleInputChange}
                        required 
                      />
                      Online (Zoom / WhatsApp)
                    </label>
                    <label style={styles.radioLabel}>
                      <input 
                        type="radio" 
                        name="consultationMode" 
                        value="In-person" 
                        checked={formData.consultationMode === 'In-person'}
                        onChange={handleInputChange}
                      />
                      In-person (at clinic)
                    </label>
                  </div>
                </div>

                <div style={styles.formGroup}>
                  <label style={styles.label}>17. How did you hear about us? *</label>
                  <div style={styles.radioGroup}>
                    {referralOptions.map(option => (
                      <label key={option} style={styles.radioLabel}>
                        <input
                          type="radio"
                          name="howDidYouHear"
                          value={option}
                          checked={formData.howDidYouHear === option}
                          onChange={handleInputChange}
                          required
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div style={styles.formActions}>
                <button 
                  type="button" 
                  style={styles.cancelButton}
                  onClick={closeForm}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  style={styles.submitButton}
                >
                  <FaWhatsapp style={{ marginRight: '8px' }} />
                  Send via WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

// --- UPDATED STYLES ---
const styles = {
  pricingSection: {
    backgroundColor: '#F0FFF0',
    padding: '80px 24px',
    fontFamily: "'Inter', 'Segoe UI', 'Roboto', sans-serif",
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    gap: '30px',
    flexWrap: 'nowrap',
    width: '100%',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: '40px 35px',
    borderRadius: '20px',
    border: '1px solid #e8f5e8',
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left',
    transition: 'all 0.3s ease-in-out',
    color: '#2d3748',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    flex: '1',
    minHeight: '750px',
    position: 'relative',
  },
  iconContainer: {
    backgroundColor: '#e8f5e8',
    width: '70px',
    height: '70px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '24px',
    color: '#28a745',
  },
  title: {
    fontSize: '1.4rem',
    fontWeight: '700',
    margin: '0 0 12px 0',
    color: '#2d3748',
    lineHeight: '1.3',
    minHeight: '68px',
    display: 'flex',
    alignItems: 'center',
  },
  subtitle: {
    color: '#718096',
    marginBottom: '24px',
    fontSize: '0.95rem',
    lineHeight: '1.5',
    minHeight: '45px',
  },
  priceContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    height: '28px',
    marginBottom: '5px',
  },
  originalPrice: {
    fontSize: '1.2rem',
    color: '#a0aec0',
    textDecoration: 'line-through',
    fontWeight: '500',
  },
  discountBadge: {
    backgroundColor: '#28a745',
    color: '#ffffff',
    padding: '6px 12px',
    borderRadius: '8px',
    fontSize: '0.85rem',
    fontWeight: 'bold',
  },
  price: {
    fontSize: '3.5rem',
    fontWeight: '800',
    margin: '8px 0 20px 0',
    color: '#2d3748',
    display: 'flex',
    alignItems: 'baseline',
  },
  currency: {
    fontSize: '2rem',
    color: '#28a745',
    marginRight: '4px',
    fontWeight: '600',
  },
  priceDetails: {
    fontSize: '1rem',
    fontWeight: 'normal',
    color: '#718096',
    marginLeft: '8px',
  },
  whatsIncluded: {
    color: '#28a745',
    fontSize: '0.9rem',
    fontWeight: '700',
    margin: '24px 0 16px 0',
    letterSpacing: '1px',
    textTransform: 'uppercase',
  },
  featuresList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    flexGrow: 1,
    marginBottom: '20px',
  },
  featureItem: {
    marginBottom: '14px',
    display: 'flex',
    alignItems: 'flex-start',
    color: '#4a5568',
    fontSize: '0.95rem',
    lineHeight: '1.5',
  },
  checkmark: {
    color: '#28a745',
    marginRight: '12px',
    fontWeight: 'bold',
    fontSize: '1.1em',
    flexShrink: 0,
    marginTop: '2px',
  },
  idealForTitle: {
    color: '#28a745',
    fontSize: '0.9rem',
    fontWeight: '700',
    margin: '20px 0 8px 0',
    letterSpacing: '0.5px',
  },
  idealForText: {
    color: '#4a5568',
    fontSize: '0.9rem',
    lineHeight: '1.5',
    marginBottom: '32px',
  },
  button: {
    backgroundColor: '#28a745',
    color: '#ffffff',
    border: '2px solid #28a745',
    borderRadius: '12px',
    padding: '18px 24px',
    fontSize: '1.05rem',
    fontWeight: '700',
    cursor: 'pointer',
    marginTop: 'auto',
    transition: 'all 0.3s ease',
    textAlign: 'center',
    width: '100%',
  },

  // Modal Styles
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '20px',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '0',
    width: '100%',
    maxWidth: '800px',
    maxHeight: '95vh',
    overflow: 'auto',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px 30px 20px',
    borderBottom: '1px solid #e2e8f0',
    backgroundColor: '#f8fafc',
    borderTopLeftRadius: '12px',
    borderTopRightRadius: '12px',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  modalTitle: {
    margin: 0,
    fontSize: '1.4rem',
    fontWeight: '600',
    color: '#2d3748',
    display: 'flex',
    alignItems: 'center',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: '#718096',
    padding: '5px',
    borderRadius: '4px',
    transition: 'all 0.2s',
  },
  form: {
    padding: '30px',
  },
  section: {
    marginBottom: '30px',
    padding: '20px',
    backgroundColor: '#f8fafc',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
  },
  sectionTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#2d3748',
    marginBottom: '20px',
    paddingBottom: '10px',
    borderBottom: '2px solid #28a745',
  },
  formGroup: {
    marginBottom: '20px',
  },
  formRow: {
    display: 'flex',
    gap: '15px',
    marginBottom: '20px',
  },
  formGroupHalf: {
    flex: 1,
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#2d3748',
    fontSize: '0.95rem',
  },
  subLabel: {
    fontSize: '0.85rem',
    color: '#718096',
    display: 'block',
    marginBottom: '8px',
    fontStyle: 'italic',
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    border: '1px solid #cbd5e0',
    borderRadius: '8px',
    fontSize: '1rem',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box',
  },
  textarea: {
    width: '100%',
    padding: '12px 15px',
    border: '1px solid #cbd5e0',
    borderRadius: '8px',
    fontSize: '1rem',
    transition: 'border-color 0.2s',
    resize: 'vertical',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
    minHeight: '100px',
  },
  radioGroup: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    fontSize: '0.95rem',
  },
  checkboxGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '12px',
    marginBottom: '10px',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    padding: '8px',
    borderRadius: '4px',
    transition: 'background-color 0.2s',
  },
  formActions: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'flex-end',
    marginTop: '30px',
    paddingTop: '20px',
    borderTop: '1px solid #e2e8f0',
  },
  cancelButton: {
    padding: '12px 24px',
    border: '1px solid #cbd5e0',
    backgroundColor: 'white',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.2s',
  },
  submitButton: {
    padding: '12px 24px',
    border: 'none',
    backgroundColor: '#25D366',
    color: 'white',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    transition: 'all 0.2s',
  },
};

// Responsive media queries
const responsiveStyles = `
  @media (max-width: 1200px) {
    .pricing-container {
      max-width: 100%;
      padding: 0 20px;
      gap: 25px;
    }
    .pricing-card {
      padding: 35px 25px;
      min-height: 720px;
    }
  }
  
  @media (max-width: 1024px) {
    .pricing-container {
      flex-wrap: wrap;
      justify-content: center;
    }
    .pricing-card {
      flex: 0 1 calc(50% - 20px);
      min-height: 700px;
    }
  }
  
  @media (max-width: 768px) {
    .pricing-container {
      flex-direction: column;
      align-items: center;
    }
    .pricing-card {
      flex: 0 1 100%;
      max-width: 450px;
      min-height: auto;
    }
    
    .modal-content {
      margin: 10px;
      width: calc(100% - 20px);
    }
    
    .form-row {
      flex-direction: column;
      gap: 0;
    }
    
    .form-actions {
      flex-direction: column;
    }
    
    .checkbox-grid {
      grid-template-columns: 1fr;
    }
    
    .section {
      padding: 15px;
    }
  }
  
  @media (max-width: 480px) {
    .pricing-section {
      padding: 40px 15px;
    }
    .pricing-card {
      padding: 25px 20px;
    }
    
    .modal-header {
      padding: 20px;
    }
    
    .form {
      padding: 20px;
    }
    
    .radio-group {
      flex-direction: column;
      gap: 10px;
    }
  }
`;

// Add responsive styles to document head
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = responsiveStyles;
  document.head.appendChild(styleElement);
}

export default Pricing;