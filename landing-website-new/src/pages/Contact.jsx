import React, { useState } from 'react';

const Contact = () => {
  // State to hold the form data (name, email, message)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  // State to check if the form has been submitted
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Function to update state when user types in an input
  const handleChange = (e) => {
    const { value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Function to handle the form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    console.log('Form data submitted:', formData);
    setIsSubmitted(true); // Set submitted to true
  };

  // If the form is submitted, show the "Thank You" message
  if (isSubmitted) {
    return (
      <div id="thankYouMessage">
        <h3>Thank You, {formData.name}!</h3>
        <p>We have received your message and will get back to you shortly.</p>
        <div className="message-recap">
          <strong>Your Message:</strong>
          <p>"{formData.message}"</p>
        </div>
      </div>
    );
  }

  // Otherwise, show the form
  return (
    <section className="content-page">
      <h2>Get In Touch</h2>
      <p>Have questions or ready to book? Send us a message!</p>

      <form id="contactForm" onSubmit={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message:</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;