export interface NavItem {
  label: string;
  href: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
  highlight: string;
  badge: string;
}

export interface PillarItem {
  iconName: string;
  title: string;
  tagline: string;
  description: string;
}

export interface FeatureHighlight {
  title: string;
  description: string;
  badge: string;
  benefit: string;
}
