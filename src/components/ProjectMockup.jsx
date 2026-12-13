import React from 'react';
import { FiActivity, FiCast, FiLock, FiShield, FiShoppingBag, FiZap } from 'react-icons/fi';
import './ProjectMockup.css';

const SYSTEM_MOCKUPS = {
  zivro: {
    logo: '/zivro-logo.jpg',
    url: 'zivro // supabase-mumbai-prod',
    pillClass: 'mockup__pill--green',
    PillIcon: FiShoppingBag,
    pillText: '5K+ PLAY STORE',
    nodes: [
      { title: 'Customer', detail: 'RN 0.81 · UPI / COD' },
      { title: '38+ Kitchens', detail: 'Siren Order Desk' },
      { title: 'Rider Fleet', detail: 'Spatial Dispatch' },
      { title: 'Super Admin', detail: 'Analytics · Config' },
    ],
    bus: ['Zustand zivro-cart-v1', 'Scoped Realtime (-95% DB)', 'Deno + Razorpay RPC'],
    footer: ['880+ GROCERY SKUS · SATANA', 'EXPAND & CONTRACT v1.0.6'],
  },
  vyrox: {
    logo: '/vyrox-logo.jpg',
    url: 'vyrox // webrtc-lan-host',
    pillClass: 'mockup__pill--blue',
    PillIcon: FiCast,
    pillText: 'MS STORE · MSIX',
    nodes: [
      { title: 'Host · WebView2', detail: 'asyncio · aiohttp · Tray' },
      { title: 'GPU · NVENC / QSV', detail: 'PyAV · FFmpeg H.264' },
      { title: 'QR · Zero-Install', detail: 'segno · Any Browser' },
      { title: 'Room · Sync + Chat', detail: 'Subtitles · PIN · yt-dlp' },
    ],
    bus: ['Local Media File', 'aiortc WebRTC LAN', 'Synced Browser Viewers'],
    footer: ['ZERO CLOUD · 0 MB UPLOAD', 'WIFI WATCH-PARTY · MSIX'],
  },
};

const ProjectMockup = ({ type }) => {
  const systemConfig = SYSTEM_MOCKUPS[type];
  if (systemConfig) {
    const { PillIcon } = systemConfig;
    return (
      <div className="mockup mockup--zivro" aria-hidden="true">
        <div className="mockup__topbar">
          <span className="mockup__dots">
            <i />
            <i />
            <i />
          </span>
          <span className="mockup__zivro-brand">
            <img src={systemConfig.logo} alt="" className="mockup__zivro-icon" />
            <span className="mockup__url">{systemConfig.url}</span>
          </span>
          <span className={`mockup__pill ${systemConfig.pillClass}`}>
            <PillIcon size={11} /> {systemConfig.pillText}
          </span>
        </div>

        <div className="mockup__zivro-body">
          <div className="mockup__zivro-roles">
            {systemConfig.nodes.map((node) => (
              <div key={node.title} className="mockup__zivro-node">
                <strong>{node.title}</strong>
                <small>{node.detail}</small>
              </div>
            ))}
          </div>

          <div className="mockup__zivro-bus">
            {systemConfig.bus.map((step, idx) => (
              <React.Fragment key={step}>
                {idx > 0 && <i aria-hidden="true">→</i>}
                <span>{step}</span>
              </React.Fragment>
            ))}
          </div>

          <div className="mockup__telemetry mockup__zivro-foot">
            {systemConfig.footer.map((item) => (
              <span key={item}>{item}</span>
            ))}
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
