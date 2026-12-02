import React from 'react';
import { FiActivity, FiLock, FiShield, FiShoppingBag, FiZap } from 'react-icons/fi';
import './ProjectMockup.css';

const ProjectMockup = ({ type }) => {
  if (type === 'zivro') {
    return (
      <div className="mockup mockup--zivro" aria-hidden="true">
        <div className="mockup__topbar">
          <span className="mockup__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mockup__zivro-brand">
            <img src="/zivro-logo.jpg" alt="" className="mockup__zivro-icon" />
            <span className="mockup__url">zivro // supabase-mumbai-prod</span>
          </span>
          <span className="mockup__pill mockup__pill--green">
            <FiShoppingBag size={11} /> 5K+ PLAY STORE
          </span>
        </div>

        <div className="mockup__zivro-body">
          <div className="mockup__zivro-roles">
            <div className="mockup__zivro-node">
              <strong>Customer</strong>
              <small>RN 0.81 · UPI / COD</small>
            </div>
            <div className="mockup__zivro-node">
              <strong>38+ Kitchens</strong>
              <small>Siren Order Desk</small>
            </div>
            <div className="mockup__zivro-node">
              <strong>Rider Fleet</strong>
              <small>Spatial Dispatch</small>
            </div>
            <div className="mockup__zivro-node">
              <strong>Super Admin</strong>
              <small>Analytics · Config</small>
            </div>
          </div>

          <div className="mockup__zivro-bus">
            <span>Zustand zivro-cart-v1</span>
            <i aria-hidden="true">→</i>
            <span>Scoped Realtime (-95% DB)</span>
            <i aria-hidden="true">→</i>
            <span>Deno + Razorpay RPC</span>
          </div>

          <div className="mockup__telemetry mockup__zivro-foot">
            <span>880+ GROCERY SKUS · SATANA</span>
            <span>EXPAND &amp; CONTRACT v1.0.6</span>
          </div>
        </div>
      </div>
    );
  }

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
