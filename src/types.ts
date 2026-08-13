export interface Project {
  id: string;
  title: string;
  tags: string[];
  image: string;
  shortDescription: string;
  fullDescription: string;
  actionText: string;
  highlights?: string[];
  stats?: { label: string; value: string }[];
  date?: string;
}

export interface Skill {
  id: string;
  title: string;
  iconName: string;
  description: string;
  extendedDetails: string;
  toolsUsed: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
