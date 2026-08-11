export interface SocialLink {
  name: string;
  url: string;
  label: string;
  icon?: string;
}

export const socialConfig = {
  github: 'https://github.com/ArkhadeSarthak',
  linkedin: 'https://www.linkedin.com/in/sarthak-arkhade-970411378',
  instagram: 'https://www.instagram.com/itx_sarthak.arkhade/',
  email: 'mailto:arkhadesarthak2477@gmail.com',
  emailRaw: 'arkhadesarthak2477@gmail.com'
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'GitHub', url: socialConfig.github, label: 'github.com/ArkhadeSarthak' },
  { name: 'LinkedIn', url: socialConfig.linkedin, label: 'linkedin.com/in/sarthak-arkhade-970411378' },
  { name: 'Instagram', url: socialConfig.instagram, label: 'instagram.com/itx_sarthak.arkhade' },
  { name: 'Email', url: socialConfig.email, label: socialConfig.emailRaw }
];
