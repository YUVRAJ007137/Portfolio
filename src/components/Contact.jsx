import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiGithub,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiSend,
} from 'react-icons/fi';
import { FaDiscord } from 'react-icons/fa';
import { SiBuymeacoffee, SiGoogle } from 'react-icons/si';
import { profile } from '../data/portfolioData';
import ViewfinderBox from './ViewfinderBox';
import SlotText from './SlotText';
import { LivingHeading, Tilt3DCard } from './MotionPrimitives';
import './Contact.css';

const topics = ['Internship', 'AI System', 'Full-Stack Build', 'Collaboration'];

const socials = [
  { name: 'GitHub', url: 'https://github.com/YUVRAJ007137', icon: <FiGithub size={16} /> },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/yuvraj-chaudhari-tech/', icon: <FiLinkedin size={16} /> },
  { name: 'Instagram', url: 'https://instagram.com/yuvraj007c', icon: <FiInstagram size={16} /> },
  { name: 'Discord', url: 'https://discord.com/users/1000990816405307434', icon: <FaDiscord size={16} /> },
  { name: 'Buy Me a Coffee', url: 'https://buymeacoffee.com/yuvraj_chaudhari_007', icon: <SiBuymeacoffee size={15} /> },
  { name: 'Google Dev', url: 'https://g.dev/yuvrajchaudhari', icon: <SiGoogle size={14} /> },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio · ${topic}] Message from ${name || 'Visitor'}`);
    const bodyText = `Hi Yuvraj,\n\nTopic: ${topic}\nFrom: ${name} (${email})\n\n${message}`;
    const body = encodeURIComponent(bodyText);

    try {
      await navigator.clipboard?.writeText(bodyText);
    } catch {
      // Clipboard optional; proceed to mailto draft
    }

    setSent(true);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setSent(false), 4500);
  };

  return (
    <section className="contact-section" id="contact">
      <motion.div
        className="contact-glow"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />

      <div className="contact-inner">
        <motion.div
          className="contact-left"
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <ViewfinderBox compact>07 // GET IN TOUCH</ViewfinderBox>
          <LivingHeading as="h2" className="contact-heading">
            Got an idea?
            <br />
            Let&apos;s <ViewfinderBox>build it.</ViewfinderBox>
          </LivingHeading>
          <p className="contact-copy">
            Available for AI/ML &amp; Full-Stack engineering internships, freelance MVPs, and high-craft product builds.
          </p>

          <div className="contact-email-box">
            <a href={`mailto:${profile.email}`} className="contact-email-link">
              <FiMail size={16} />
              <span>{profile.email}</span>
            </a>
            <button type="button" className="contact-copy-btn" onClick={copyEmail}>
              {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="contact-socials">
            {socials.map((s, idx) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social live-hover-pill"
                style={{ '--pill-delay': `${idx * 0.35}s` }}
                aria-label={s.name}
                title={s.name}
              >
                {s.icon}
                <span>{s.name}</span>
                <FiArrowUpRight size={13} />
              </a>
            ))}
          </div>
        </motion.div>

        <Tilt3DCard
          as="form"
          maxTilt={2.5}
          floatDistance={3}
          className="contact-form-card"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-form-head">
            <h3>Start a Conversation</h3>
            <span>Opens pre-filled email &amp; copies brief</span>
          </div>

          <div className="contact-topics" role="group" aria-label="Inquiry topic">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                className={`contact-topic ${topic === t ? 'contact-topic--active' : ''}`}
                onClick={() => setTopic(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="contact-fields">
            <label className="contact-field">
              <span>Your Name</span>
              <input
                type="text"
                required
                placeholder="Alex Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label className="contact-field">
              <span>Your Email</span>
              <input
                type="email"
                required
                placeholder="alex@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="contact-field">
              <span>Project or Role Details</span>
              <textarea
                rows={4}
                required
                placeholder="Tell me about the product, timeline, or internship role..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </label>
          </div>

          <span className="cta-frame contact-submit-wrap">
            <button type="submit" className="cta-primary slot-trigger contact-submit">
              <SlotText light>{sent ? 'Draft Ready in Mail App' : 'Send Message'}</SlotText>
              <FiSend size={15} />
            </button>
          </span>

          {sent && (
            <p className="contact-toast" role="status">
              Mail draft opened and message copied to your clipboard.
            </p>
          )}
        </Tilt3DCard>
      </div>
    </section>
  );
};

export default Contact;
