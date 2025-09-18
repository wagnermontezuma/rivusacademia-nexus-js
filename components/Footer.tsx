
import React from 'react';
import { InstagramIcon, FacebookIcon } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-rivus-dark border-t border-rivus-grey py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold uppercase mb-4">Rivus Academia</h3>
            <p className="text-rivus-text-muted">Transformando corpos, moldando futuros.</p>
          </div>
          <div>
            <h4 className="font-bold text-rivus-text-light mb-4">Navegação Rápida</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-rivus-text-muted hover:text-rivus-orange">Quem Somos</a></li>
              <li><a href="#services" className="text-rivus-text-muted hover:text-rivus-orange">Serviços</a></li>
              <li><a href="#structure" className="text-rivus-text-muted hover:text-rivus-orange">Estrutura</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-rivus-text-light mb-4">Institucional</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-rivus-text-muted hover:text-rivus-orange">Trabalhe Conosco</a></li>
              <li><a href="#" className="text-rivus-text-muted hover:text-rivus-orange">Contratos</a></li>
              <li><a href="#" className="text-rivus-text-muted hover:text-rivus-orange">Canal de Denúncias</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-rivus-grey flex flex-col sm:flex-row justify-between items-center text-center">
          <p className="text-rivus-text-muted text-sm mb-4 sm:mb-0">
            &copy; {new Date().getFullYear()} Rivus Academia. Todos os direitos reservados.
          </p>
          <div className="flex space-x-4">
            <a href="#" aria-label="Instagram" className="text-rivus-text-muted hover:text-rivus-orange transition-colors">
              <InstagramIcon className="h-6 w-6" />
            </a>
            <a href="#" aria-label="Facebook" className="text-rivus-text-muted hover:text-rivus-orange transition-colors">
              <FacebookIcon className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
