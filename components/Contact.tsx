
import React from 'react';
import { Language } from '../translations';
import ContactForm from './ContactForm';

interface ContactProps {
  language: Language;
}

const Contact: React.FC<ContactProps> = ({ language }) => {
  return (
    <ContactForm language={language} />
  );
};

export default Contact;
