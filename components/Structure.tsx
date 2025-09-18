
import React from 'react';
import { GALLERY_IMAGES } from '../constants';

const Structure: React.FC = () => {
  return (
    <section id="structure" className="py-20 bg-rivus-dark">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossa Estrutura</h2>
        <p className="text-rivus-text-muted max-w-2xl mx-auto mb-12">
          Ambientes climatizados, equipamentos modernos e tudo que você precisa para um treino seguro e eficiente.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((image, index) => (
            <div key={index} className="overflow-hidden rounded-lg group">
              <img 
                src={image} 
                alt={`Estrutura da academia ${index + 1}`} 
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Structure;
