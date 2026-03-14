import React from 'react';

const ContactPage = () => {
  return (
    <div id="contact-page" className="page">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <form action="send_message.php" method="POST" className="contact-form">
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" rows="3" placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
        
        <div id="direct-contact-section">
          <h2 className="section-title">Direct Contact</h2>      
          <div className="feature-card">
            <h1>Get In Touch</h1>
            <h3>Belete Admas</h3>
            <p><strong>Phone:</strong> <a href="tel:+251929552386">+251-929-552-386</a></p>
            <p><strong>Email:</strong> <a href="mailto:beleteadmas12@gmail.com">beleteadmas12@gmail.com</a></p>
            <p><strong>Location:</strong> Gonder, Ethiopia</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;