
import React from 'react';
import { ADVANTAGES } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-rivus-dark">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-rivus-text-light">
              Mais que uma Academia, <span className="text-rivus-orange">um Estilo de Vida</span>
            </h2>
            <p className="text-rivus-text-muted leading-relaxed">
              Na Rivus Academia, acreditamos que a atividade física é a chave para uma vida plena e saudável. Nossa missão é oferecer um ambiente inspirador, com infraestrutura de ponta e uma equipe dedicada a ajudar você a superar seus limites e alcançar seus objetivos.
            </p>
            <p className="text-rivus-text-muted leading-relaxed">
              Valorizamos o compromisso, a inovação e, acima de tudo, a comunidade que construímos juntos. Seja você um iniciante ou um atleta experiente, aqui você encontrará o suporte e a motivação para evoluir sempre.
            </p>
          </div>
          <div className="grid md:grid-cols-1 gap-6">
            {ADVANTAGES.map((advantage, index) => (
              <div key={index} className="bg-rivus-grey p-6 rounded-lg flex items-start space-x-4 transition-transform duration-300 hover:-translate-y-2">
                <div className="flex-shrink-0 bg-rivus-orange/10 p-3 rounded-full">
                   <advantage.icon className="h-8 w-8 text-rivus-orange" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-rivus-text-light mb-2">{advantage.title}</h3>
                  <p className="text-rivus-text-muted">{advantage.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
