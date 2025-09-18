
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-rivus-grey">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Programas Rivus</h2>
        <p className="text-rivus-text-muted max-w-2xl mx-auto mb-12">
          Encontre a modalidade perfeita para seus objetivos. Oferecemos uma variedade de programas para todos os níveis e preferências.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <div key={index} className="bg-rivus-dark rounded-lg overflow-hidden group transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-rivus-orange/10">
              <img src={service.image} alt={service.title} className="w-full h-48 object-cover" />
              <div className="p-6 text-left">
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-rivus-text-muted mb-4 text-sm">{service.description}</p>
                <a href="#" className="font-semibold text-rivus-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Saiba mais &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
