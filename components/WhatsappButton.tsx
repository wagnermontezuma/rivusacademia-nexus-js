'use client';

import React from 'react';
import { WhatsappIcon } from '../constants';

const WhatsappButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/5591999998888?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20a%20Rivus%20Academia."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg transform hover:scale-110 transition-transform duration-300 z-50"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <WhatsappIcon className="h-8 w-8" />
    </a>
  );
};

export default WhatsappButton;
