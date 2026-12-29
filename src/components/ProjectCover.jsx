import React, { memo } from 'react';
import {
  FiAperture, FiAward, FiBookOpen, FiCast, FiCheckSquare, FiCode, FiCompass,
  FiEye, FiFileText, FiImage, FiMap, FiMessageCircle, FiShoppingBag,
  FiSliders, FiUsers, FiCoffee, FiSearch,
} from 'react-icons/fi';

// Each print pairs an ink color and paper color with a subject and line pattern.
const prints = {
  15: ['#064b39', '#acf4ad', FiShoppingBag, 'contour'],
  16: ['#142774', '#96caff', FiCast, 'wave'],
  1: ['#75231b', '#ffac81', FiEye, 'iris'],
  2: ['#44216f', '#cab0ff', FiMessageCircle, 'orbit'],
  3: ['#173c5a', '#83e0da', FiFileText, 'wave'],
  4: ['#6f3811', '#ffda85', FiCheckSquare, 'orbit'],
  5: ['#782547', '#ffa8bf', FiCoffee, 'contour'],
  6: ['#34206d', '#bcabff', FiImage, 'iris'],
  7: ['#173061', '#9aceff', FiCode, 'orbit'],
  8: ['#523619', '#f4d695', FiCompass, 'iris'],
  9: ['#19482a', '#bbe58d', FiMap, 'contour'],
  10: ['#601853', '#f6abe7', FiUsers, 'wave'],
  11: ['#592117', '#ff9669', FiSliders, 'wave'],
  12: ['#35336d', '#babaff', FiBookOpen, 'contour'],
  13: ['#184738', '#a3efdb', FiSearch, 'iris'],
  14: ['#583520', '#ffcf9a', FiAward, 'orbit'],
};

const ProjectCover = memo(function ProjectCover({ project }) {
  const [ink, paper, Icon, pattern] = prints[project.id] ??
    ['#202233', '#cedcf6', FiAperture, 'iris'];

  return (
    <span className="project-cover" aria-hidden="true" style={{ backgroundColor: paper, color: ink }}>
      <svg viewBox="0 0 320 184" preserveAspectRatio="xMidYMid slice" fill="none">
        <g stroke="currentColor" strokeWidth="1.15">
          {Array.from({ length: 36 }, (_, i) => {
            if (pattern === 'wave') {
              return <path key={i} d={`M-10 ${12+i*6} C100 ${-120+i*11} 215 ${304-i*11} 330 ${172-i*6}`} />;
            }
            if (pattern === 'iris') {
              return <ellipse key={i} cx="160" cy="92" rx="150" ry="49" transform={`rotate(${i*5} 160 92)`} />;
            }
            if (pattern === 'orbit') {
              return <circle key={i} cx={85+i*4.3} cy={128-i*2} r={64+i*2.2} />;
            }
            return <rect key={i} x={112-i*4} y={44-i*4} width={96+i*8} height={96+i*8}
              rx={28+i} transform={`rotate(${i*2-20} 160 92)`} />;
          })}
        </g>
        <circle cx="160" cy="92" r="43" fill={ink} />
        <Icon x="141" y="73" size={38} color={paper} strokeWidth="1.6" />
      </svg>
    </span>
  );
});

export default ProjectCover;
