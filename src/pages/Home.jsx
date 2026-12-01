import React from 'react';
import Hero from '../components/Hero';
import StatsTicker from '../components/StatsTicker';
import ExperienceTimeline from '../components/ExperienceTimeline';
import Education from '../components/Education';
import ProjectsTerminal from '../components/ProjectsTerminal';
import YouTubeVideos from '../components/YouTubeVideos';
import AboutStatement from '../components/AboutStatement';
import GitHubStats from '../components/GitHubStats';
import Contact from '../components/Contact';

const Home = ({ onSelectProject, onOpenPalette }) => {
  return (
    <main id="main-content">
      <Hero onOpenPalette={onOpenPalette} />
      <StatsTicker />
      <ProjectsTerminal onSelectProject={onSelectProject} />
      <ExperienceTimeline />
      <Education />
      <YouTubeVideos />
      <AboutStatement />
      <GitHubStats />
      <Contact />
    </main>
  );
};

export default Home;
