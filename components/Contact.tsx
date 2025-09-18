'use client';

import React from 'react';
import { PhoneIcon, MailIcon, MapPinIcon } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-rivus-grey">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <PhoneIcon className="h-10 w-10 text-rivus-orange mb-4" />
            <h3 className="text-xl font-bold mb-2">Telefone</h3>
            <a href="tel:+5591999998888" className="text-rivus-text-muted hover:text-rivus-orange transition-colors">(91) 99999-8888</a>
          </div>
          <div className="flex flex-col items-center">
            <MailIcon className="h-10 w-10 text-rivus-orange mb-4" />
            <h3 className="text-xl font-bold mb-2">E-mail</h3>
            <a href="mailto:contato@rivusacademia.com" className="text-rivus-text-muted hover:text-rivus-orange transition-colors">contato@rivusacademia.com</a>
          </div>
          <div className="flex flex-col items-center">
            <MapPinIcon className="h-10 w-10 text-rivus-orange mb-4" />
            <h3 className="text-xl font-bold mb-2">Endereço Principal</h3>
            <p className="text-rivus-text-muted">Av. Gov. Hélio Gueiros, 123 - Ananindeua</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
