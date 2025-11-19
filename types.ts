import React from 'react';

export type ViewMode = 'landing' | 'docs';

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: string;
}

export enum GeneratedImageState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  period: string;
  items: string[];
}

export interface FeatureProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}