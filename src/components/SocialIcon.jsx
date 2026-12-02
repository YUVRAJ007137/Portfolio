import React from 'react';
import { FiAward, FiGithub, FiInstagram, FiLinkedin } from 'react-icons/fi';
import { FaAws, FaDiscord } from 'react-icons/fa';
import { SiBuymeacoffee, SiGoogle } from 'react-icons/si';

const SocialIcon = ({ id, size = 16 }) => {
  switch (id) {
    case 'github':
      return <FiGithub size={size} aria-hidden="true" />;
    case 'linkedin':
      return <FiLinkedin size={size} aria-hidden="true" />;
    case 'instagram':
      return <FiInstagram size={size} aria-hidden="true" />;
    case 'discord':
      return <FaDiscord size={size} aria-hidden="true" />;
    case 'buymeacoffee':
      return <SiBuymeacoffee size={Math.max(13, size - 1)} aria-hidden="true" />;
    case 'googledev':
      return <SiGoogle size={Math.max(12, size - 2)} aria-hidden="true" />;
    case 'awsbuilder':
      return <FaAws size={size} aria-hidden="true" />;
    case 'hack2skill':
    default:
      return <FiAward size={size} aria-hidden="true" />;
  }
};

export default SocialIcon;
