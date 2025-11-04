import React from 'react';

const styles = {
  container: {
    padding: '40px 20px',
    maxWidth: '800px',
    margin: '0 auto',
    lineHeight: '1.6',
    fontFamily: 'sans-serif',
  },
  mainHeading: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  section: {
    marginBottom: '25px',
  },
  heading: {
    fontSize: '1.5rem',
    marginBottom: '15px',
    borderBottom: '1px solid #ccc',
    paddingBottom: '5px',
  },
  list: {
    listStyleType: 'disc',
    marginLeft: '20px',
  },
  listItem: {
    marginBottom: '10px',
  },
  bold: {
    fontWeight: 'bold',
  },
  declaration: {
    marginTop: '40px',
    borderTop: '1px solid #000',
    paddingTop: '20px',
  },
  signature: {
    marginTop: '30px',
  },
  dietitianInfo: {
    marginTop: '40px',
    textAlign: 'right',
    fontStyle: 'italic',
  }
};

const TermsAndConditions = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.mainHeading}>Client Agreement – 100 Days Healthy Eating & Weight Management Program</h1>

      <div style={styles.section}>
        <h2 style={styles.heading}>1. Program Overview</h2>
        <p>The 100 Days Program is a personalized nutrition and lifestyle guidance plan designed and monitored by a <span style={styles.bold}>Clinical Dietitian</span>.</p>
        <p>The goal is to help you achieve <span style={styles.bold}>sustainable weight management, improved health</span>, and <span style={styles.bold}>lasting lifestyle changes</span> through a structured, evidence-based approach — without crash diets or shortcuts.</p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>2. Assessment & Plan</h2>
        <ul style={styles.list}>
          <li style={styles.listItem}>A detailed <span style={styles.bold}>initial assessment</span> will be conducted via Zoom before starting the program.</li>
          <li style={styles.listItem}>Based on your health details, dietary preferences, and goals, a <span style={styles.bold}>personalized meal plan</span> will be designed.</li>
          <li style={styles.listItem}>Clients are requested to share relevant <span style={styles.bold}>medical reports and current medications</span> before the consultation for accurate planning.</li>
          <li style={styles.listItem}>Plans will be updated periodically based on your progress, feedback, and results.</li>
        </ul>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>3. Payment Policy</h2>
        <ul style={styles.list}>
          <li style={styles.listItem}>Full payment must be made <span style={styles.bold}>before</span> the program begins.</li>
          <li style={styles.listItem}>Payments are accepted via <span style={styles.bold}>UPI transfer</span> (details will be shared privately).</li>
          <li style={styles.listItem}>Once payment is made, the fee is <span style={styles.bold}>non-refundable and non-transferable</span>, as the program is fully customized for each client.</li>
          <li style={styles.listItem}>In the <span style={styles.bold}>unlikely event</span> that the dietitian is unable to continue the program due to an emergency or unavoidable situation, you will be offered:
            <ul style={{...styles.list, listStyleType: 'circle', marginTop: '10px'}}>
              <li>A <span style={styles.bold}>partial refund</span> for the remaining period, or</li>
              <li>The <span style={styles.bold}>option to resume</span> the program later, once services resume — whichever you prefer.</li>
            </ul>
          </li>
        </ul>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>4. Follow-up & Communication</h2>
        <ul style={styles.list}>
          <li style={styles.listItem}>Daily follow-ups and updates will be maintained via <span style={styles.bold}>WhatsApp</span>.</li>
          <li style={styles.listItem}>Usual response time: <span style={styles.bold}>within working hours (10 AM – 7 PM, Monday to Saturday)</span>.</li>
          <li style={styles.listItem}><span style={styles.bold}>Sundays and public holidays</span> are non-working days.</li>
          <li style={styles.listItem}>If the dietitian remains unavailable for more than <span style={styles.bold}>5 consecutive working days</span> without prior notice, the program duration will be <span style={styles.bold}>extended</span> so that you do not lose any active service days.</li>
          <li style={styles.listItem}>Clients are expected to stay in touch and provide regular updates on weight, food logs, and progress.</li>
        </ul>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>5. Client Responsibilities</h2>
        <ul style={styles.list}>
          <li style={styles.listItem}>The client must <span style={styles.bold}>follow the given plan consistently</span> and communicate any health changes, side effects, or new medications immediately.</li>
          <li style={styles.listItem}>The outcome of the program depends on the client's <span style={styles.bold}>commitment, adherence, and honesty</span> in following the plan.</li>
          <li style={styles.listItem}><span style={styles.bold}>Avoid sharing</span> or reusing the personalized plan for others, as each program is designed specifically for the individual.</li>
          <li style={styles.listItem}>The dietitian will not be responsible for unsatisfactory results if the plan is not followed as instructed.</li>
        </ul>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>6. Confidentiality</h2>
        <p>All personal, medical, and contact details shared during the program will remain <span style={styles.bold}>strictly confidential</span> and used only for nutrition planning, progress monitoring, and communication purposes.</p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>7. Media & Testimonials</h2>
        <ul style={styles.list}>
          <li style={styles.listItem}>Transformation photographs, progress screenshots, or WhatsApp feedback messages may be used by the dietitian for educational and promotional purposes (such as Instagram posts, stories, or website testimonials).</li>
          <li style={styles.listItem}>The client's identity will not be revealed if they prefer to stay anonymous.</li>
          <li style={styles.listItem}>Any such photographs or testimonials will be posted only after obtaining the client's explicit consent.</li>
          <li style={styles.listItem}>The client reserves the right to decline permission for sharing their images or messages, and this will not affect their participation in the program in any way.</li>
        </ul>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>8. Program Extension or Pause</h2>
        <p>If you need to pause the program for personal or medical reasons, you may do so <span style={styles.bold}>once</span>, with prior notice, and <span style={styles.bold}>resume within a mutually agreed time frame</span>. No additional charges will apply for this pause, provided the remaining duration is resumed within that period.</p>
      </div>

      <div style={styles.section}>
        <h2 style={styles.heading}>9. Disclaimer</h2>
        <ul style={styles.list}>
          <li style={styles.listItem}>This program is intended for nutrition and lifestyle improvement and is <span style={styles.bold}>not a substitute for medical treatment</span>.</li>
          <li style={styles.listItem}>Individual results may vary depending on health condition, metabolism, and consistency.</li>
          <li style={styles.listItem}>The dietitian does not promote or endorse crash diets, supplements, or shortcuts to achieve rapid results.</li>
        </ul>
      </div>
      
      <div style={{...styles.section, ...styles.declaration}}>
        <h2 style={styles.heading}>Client Declaration</h2>
        <p>
          I, __________________________, have read and understood the above terms and conditions of the <span style={styles.bold}>100 Days Healthy Eating & Weight Management Program</span> conducted by <span style={styles.bold}>Dietitian Karpagam Ramesh</span>.
        </p>
        <p>
          I agree to participate in the program under these terms and confirm that all personal and medical information provided by me is true and accurate to the best of my knowledge.
        </p>
        <div style={styles.signature}>
          <p>Client Signature: __________________________</p>
          <p>Date: __________________________</p>
        </div>
      </div>

      <div style={styles.dietitianInfo}>
        <p>Dietitian: Karpagam Ramesh – M.Sc Clinical Dietitian</p>
        <p>Instagram: @dietitian_karpagam</p>
      </div>
    </div>
  );
};

export default TermsAndConditions;