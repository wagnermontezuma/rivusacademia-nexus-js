
import React from 'react';
import type { NavLink, HeroSlide, Advantage, Service, LocationInfo } from './types';

// Icon Components
export const DumbbellIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path d="m21.5 21.5-1.4-1.4"/><path d="M3.9 3.9 2.5 2.5"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1 2.828-2.829l6.364 6.364a2 2 0 1 1-2.829 2.829l-1.767-1.768z"/></svg>
);
export const UsersIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
);
export const ZapIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);
export const PhoneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);
export const MailIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);
export const MapPinIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);
export const ChevronLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m15 18-6-6 6-6"/></svg>
);
export const ChevronRightIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
);
export const MenuIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
);
export const XIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
);
export const InstagramIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
export const FacebookIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
export const WhatsappIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
);

// Constant Data
export const NAV_LINKS: NavLink[] = [
  { label: 'Quem Somos', href: '#about' },
  { label: 'Serviços', href: '#services' },
  { label: 'Estrutura', href: '#structure' },
  { label: 'Localização', href: '#location' },
  { label: 'Contato', href: '#contact' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: 'https://picsum.photos/seed/gym1/1920/1080',
    title: 'TRANSFORME SEU CORPO, MOLDE SEU FUTURO',
    subtitle: 'Na Rivus Academia, seu objetivo é a nossa missão.',
  },
  {
    image: 'https://picsum.photos/seed/gym2/1920/1080',
    title: 'SUPERE SEUS LIMITES, ALCANCE A GRANDEZA',
    subtitle: 'Equipamentos de ponta e os melhores instrutores.',
  },
  {
    image: 'https://picsum.photos/seed/gym3/1920/1080',
    title: 'ENERGIA QUE CONTAGIA, RESULTADOS QUE INSPIRAM',
    subtitle: 'Junte-se à nossa comunidade e comece sua jornada.',
  },
];

export const ADVANTAGES: Advantage[] = [
  {
    icon: DumbbellIcon,
    title: 'Ambientes Modernos',
    description: 'Equipamentos de última geração em um espaço projetado para sua melhor performance.',
  },
  {
    icon: UsersIcon,
    title: 'Instrutores Especializados',
    description: 'Nossa equipe está pronta para te guiar e motivar em cada etapa do seu treino.',
  },
  {
    icon: ZapIcon,
    title: 'Modalidades para Todos',
    description: 'De musculação a dança, encontre a atividade perfeita para você e atinja seus objetivos.',
  },
];

export const SERVICES: Service[] = [
  {
    image: 'https://picsum.photos/seed/service1/400/300',
    title: 'Musculação',
    description: 'Treinos de força para hipertrofia e definição muscular com acompanhamento profissional.',
  },
  {
    image: 'https://picsum.photos/seed/service2/400/300',
    title: 'CrossFit',
    description: 'Alta intensidade e funcionalidade para levar seu condicionamento ao próximo nível.',
  },
  {
    image: 'https://picsum.photos/seed/service3/400/300',
    title: 'Lutas',
    description: 'Aulas de boxe, muay thai e jiu-jitsu para desenvolver técnica, disciplina e resistência.',
  },
  {
    image: 'https://picsum.photos/seed/service4/400/300',
    title: 'Dança',
    description: 'Movimente o corpo, queime calorias e divirta-se em nossas aulas de dança.',
  },
];

export const GALLERY_IMAGES: string[] = [
  'https://picsum.photos/seed/gallery1/600/400',
  'https://picsum.photos/seed/gallery2/600/400',
  'https://picsum.photos/seed/gallery3/600/400',
  'https://picsum.photos/seed/gallery4/600/400',
  'https://picsum.photos/seed/gallery5/600/400',
  'https://picsum.photos/seed/gallery6/600/400',
];

export const LOCATIONS: LocationInfo[] = [
    {
        id: 'unit1',
        name: 'Rivus Ananindeua',
        address: 'Av. Gov. Hélio Gueiros, 123 - Coqueiro, Ananindeua - PA, 67120-370',
        state: 'PA',
        city: 'Ananindeua',
        image: 'https://picsum.photos/seed/location1/800/600',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.636993116813!2d-48.402047!3d-1.370008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x92a461b2e2b34a2d%3A0x8e2c1c6e2a2b4a2c!2sAnanindeua%2C%20State%20of%20Par%C3%A1%2C%20Brazil!5e0!3m2!1sen!2sus!4v1628282828282!5m2!1sen!2sus'
    },
    {
        id: 'unit2',
        name: 'Rivus Belém',
        address: 'R. dos Mundurucus, 456 - Jurunas, Belém - PA, 66025-660',
        state: 'PA',
        city: 'Belém',
        image: 'https://picsum.photos/seed/location2/800/600',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.472740453396!2d-48.487053!3d-1.455833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x92a48df2f2a7a7a7%3A0x1b1c1c1c1c1c1c1c!2sBel%C3%A9m%2C%20State%20of%20Par%C3%A1%2C%20Brazil!5e0!3m2!1sen!2sus!4v1628282828283!5m2!1sen!2sus'
    },
];

