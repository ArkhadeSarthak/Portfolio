import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa6';
import { Mail } from 'lucide-react';

export const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <FaGithub className={className} />
);

export const LinkedinIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <FaLinkedin className={className} />
);

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <FaInstagram className={className} />
);

export const MailIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <Mail className={className} />
);
