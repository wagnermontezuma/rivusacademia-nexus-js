
export interface NavLink {
  label: string;
  href: string;
}

export interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
}

export interface Advantage {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

export interface Service {
  image: string;
  title: string;
  description: string;
}

export interface LocationInfo {
  id: string;
  name: string;
  address: string;
  state: string;
  city: string;
  image: string;
  mapUrl: string;
}
