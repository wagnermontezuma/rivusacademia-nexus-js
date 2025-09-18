'use client';

import React, { useState } from 'react';
import { LOCATIONS } from '../constants';

const CtaSection: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<string>(LOCATIONS[0]?.id || '');

  return (
    <section id="cta" className="py-20 bg-rivus-dark">
      <div className="container mx-auto px-6">
        <div className="bg-rivus-grey rounded-lg grid lg:grid-cols-2 items-center overflow-hidden">
          <div className="p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comece a treinar <span className="text-rivus-orange">hoje mesmo</span>.</h2>
            <p className="text-rivus-text-muted mb-8">
              Preencha o formulário e dê o primeiro passo para a sua transformação. Nossa equipe entrará em contato em breve.
            </p>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="sr-only">Nome</label>
                <input type="text" id="name" placeholder="Seu nome completo" className="w-full p-3 rounded-lg bg-rivus-dark border border-[#444] text-rivus-text-light focus:outline-none focus:ring-2 focus:ring-rivus-orange" />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">E-mail</label>
                <input type="email" id="email" placeholder="Seu melhor e-mail" className="w-full p-3 rounded-lg bg-rivus-dark border border-[#444] text-rivus-text-light focus:outline-none focus:ring-2 focus:ring-rivus-orange" />
              </div>
              <div>
                <label htmlFor="unit" className="sr-only">Unidade</label>
                <select id="unit" value={selectedUnit} onChange={(e) => setSelectedUnit(e.target.value)} className="w-full p-3 rounded-lg bg-rivus-dark border border-[#444] text-rivus-text-light focus:outline-none focus:ring-2 focus:ring-rivus-orange">
                  {LOCATIONS.map(loc => <option key={loc.id} value={loc.id}>{loc.name}</option>)}
                </select>
              </div>
              <button type="submit" className="w-full bg-rivus-orange text-white font-bold py-3 px-8 rounded-lg hover:bg-rivus-orange-hover transform hover:scale-105 transition-all duration-300">
                Matricule-se Agora
              </button>
            </form>
          </div>
          <div className="hidden lg:block h-full">
            <img src="https://picsum.photos/seed/cta/800/1000" alt="Pessoa treinando na academia" className="w-full h-full object-cover"/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
