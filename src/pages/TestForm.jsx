import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';

function TestForm() {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    
    emailjs.sendForm(
      'service_8uy6x9s',
      'template_740y2ug',  // New template ID
      formRef.current,
      'SU7KtqdgAhbS4lCMH'
    )
    .then((result) => {
      alert('✅ Email sent successfully! Check client\'s inbox.');
      console.log('Success:', result.text);
    })
    .catch((error) => {
      alert('❌ Failed: ' + error.text);
      console.error('Error:', error);
    });
  };

  return (
    <div style={{ padding: '50px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Test Email Form</h2>
      <p>Testing with new template: template_740y2ug</p>
      
      <form ref={formRef} onSubmit={sendEmail}>
        <input type="hidden" name="service_type" value="Test Form" />
        
        <div style={{ marginBottom: '15px' }}>
          <label>Name: </label>
          <input type="text" name="from_name" style={{ width: '100%', padding: '8px' }} required />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label>Phone: </label>
          <input type="text" name="from_phone" style={{ width: '100%', padding: '8px' }} required />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label>Email: </label>
          <input type="email" name="from_email" style={{ width: '100%', padding: '8px' }} required />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label>Message: </label>
          <textarea name="message" rows="4" style={{ width: '100%', padding: '8px' }} required></textarea>
        </div>
        
        <button type="submit" style={{ padding: '10px 20px', background: '#c6a43f', border: 'none', cursor: 'pointer' }}>
          Send Test Email
        </button>
      </form>
    </div>
  );
}

export default TestForm;