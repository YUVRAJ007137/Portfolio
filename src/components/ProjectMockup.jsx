import React from 'react';
import { FiActivity, FiLock, FiShield, FiZap } from 'react-icons/fi';
import './ProjectMockup.css';

const ProjectMockup = ({ type }) => {
  if (type === 'cv') {
    return (
      <div className="mockup mockup--cv" aria-hidden="true">
        <div className="mockup__topbar">
          <span className="mockup__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mockup__url">cam-04 // opencv-stream</span>
          <span className="mockup__pill mockup__pill--green">
            <FiActivity size={11} /> 92ms
          </span>
        </div>
        <div className="mockup__viewport">
          <div className="mockup__scanline" />
          <div className="mockup__bbox">
            <span className="mockup__bbox-tag">OBJECT_CHECK · 0.96</span>
          </div>
          <div className="mockup__telemetry">
            <span>FPS: 30.0</span>
            <span>FIREBASE SYNC: ACTIVE</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'chat') {
    return (
      <div className="mockup mockup--chat" aria-hidden="true">
        <div className="mockup__topbar">
          <span className="mockup__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mockup__url">talkdrop.app // channel-e2ee</span>
          <span className="mockup__pill mockup__pill--accent">
            <FiLock size={11} /> E2EE
          </span>
        </div>
        <div className="mockup__chat-body">
          <div className="mockup__bubble mockup__bubble--in">
            <span>Key exchange verified. Ready for payload drop.</span>
          </div>
          <div className="mockup__bubble mockup__bubble--out">
            <div className="mockup__file">
              <FiShield size={14} />
              <div>
                <strong>release-build-v2.zip</strong>
                <small>Encrypted · 18.4 MB · Supabase</small>
              </div>
            </div>
          </div>
          <div className="mockup__bubble mockup__bubble--in">
            <span>Received &amp; decrypted locally.</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mockup mockup--triage" aria-hidden="true">
      <div className="mockup__topbar">
        <span className="mockup__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mockup__url">grievance-os // gemini-triage</span>
        <span className="mockup__pill mockup__pill--accent">
          <FiZap size={11} /> AI TRIAGE
        </span>
      </div>
      <div className="mockup__triage-body">
        <div className="mockup__ticket mockup__ticket--urgent">
          <span className="mockup__ticket-badge">P1 · INFRASTRUCTURE</span>
          <strong>Server Room HVAC Alert #408</strong>
          <small>Auto-routed via Gemini API · SLA 2h</small>
        </div>
        <div className="mockup__ticket">
          <span className="mockup__ticket-badge mockup__ticket-badge--ok">RESOLVED</span>
          <strong>Lab Network Portal Access #402</strong>
          <small>Verified by Admin · Next.js + Supabase</small>
        </div>
      </div>
    </div>
  );
};

export default ProjectMockup;
