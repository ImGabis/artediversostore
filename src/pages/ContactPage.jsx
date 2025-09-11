import React from 'react';
import ContactInfo from '../components/ContactInfo';
import GoogleMap from '../components/GoogleMap';
import SocialMediaButtons from '../components/SocialMediaButtons';
import ContactForm from '../components/ContactForm';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <h1>Contáctanos</h1>
      <ContactInfo />
      <GoogleMap />
      <SocialMediaButtons />
      <ContactForm />
    </div>
  );
};

export default ContactPage;
