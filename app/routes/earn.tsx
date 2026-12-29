import { useState } from "react";
import { Link } from "react-router";
import {
  IconCheck,
  IconCircleCheck,
  IconCoin,
  IconHome,
  IconListCheck,
  IconMoon,
  IconPlayerPlay,
  IconUser,
  IconUsers,
  IconX,
} from "@tabler/icons-react";

export function meta() {
  return [
    { title: "Watch & Earn · Melon Earn V2" },
    { name: "description", content: "Watch ads and collect MELON" },
  ];
}

const adOffers = [
  { name: "Adsgram Rewards", reward: 40 },
  { name: "Adsgram Int", reward: 30 },
];

const missions = [
  { name: "Watch 50 ads", progress: "0/50 ads", reward: "+2000 MELON" },
  { name: "Watch 100 ads", progress: "0/100 ads", reward: "+3500 MELON" },
  { name: "Invite 200 ads", progress: "0/200 ads", reward: "+10000 MELON" },
];

export default function EarnRoute() {
  const [message, setMessage] = useState("");
  const [softLight, setSoftLight] = useState(false);

  return (
    <main className={`melon-app ${softLight ? "melon-soft" : ""}`}>
      <div className="app-shell">
        <header className="top-bar">
          <div className="brand"><span className="brand-fruit">🍉</span><span>Melon earn <b>V2</b></span></div>
          <div className="header-right"><span className="header-label">YOUR REWARDS SPACE</span><button className="moon-toggle" aria-label="Toggle background glow" onClick={() => setSoftLight(!softLight)}><IconMoon size={21} /></button></div>
        </header>
        <div className="lights" aria-hidden="true">{Array.from({ length: 16 }, (_, index) => <span key={index} />)}</div>

        <div className="content earn-content">
          <section className="holiday-banner">
            <span className="holiday-mark" aria-hidden="true">🍉</span>
            <div className="holiday-copy"><span>MELON EARN · CHRISTMAS EDITION</span><h1>Merry Christmas!</h1><p>A little joy. A little magic. Lots of MELON.</p></div>
            <span className="holiday-tree" aria-hidden="true">🎄</span>
          </section>

          <section className="earn-intro">
            <span className="tasks-eyebrow"><span>🍉</span> MELON EARN V2</span>
            <h2>Watch &amp; Earn</h2>
            <p>Watch ads, continue and collect MELON</p>
          </section>

          <section className="earn-steps" aria-label="How to earn">
            <div><IconPlayerPlay /><span>1. Watch ads</span></div>
            <div><IconCircleCheck /><span>2. Continue</span></div>
            <div><span className="step-melon">🍉</span><span>3. Get MELON</span></div>
          </section>

          <section className="ad-offers" aria-label="Ad offers">
            {adOffers.map(({ name, reward }) => (
              <article className="ad-offer" key={name}>
                <span className="ad-status" aria-hidden="true" />
                <div className="adsgram-logo" aria-hidden="true">A</div>
                <div className="ad-offer-info"><h3>{name}</h3><p>0/25 watched · 12h</p><span className="task-reward"><IconCoin size={17} /> +{reward}</span></div>
                <span className="ad-tag">AD</span>
                <button className="watch-button" onClick={() => setMessage("No task ad is available right now. Try again shortly.")}>Watch ads</button>
              </article>
            ))}
          </section>

          <section className="ad-task-card">
            <div className="ad-task-heading"><span className="task-play"><IconPlayerPlay size={24} /></span><div><h3>Adsgram Task</h3><p>No limit · 2-minute break after each reward</p></div><span className="task-reward"><IconCoin size={17} /> +20</span></div>
            <div className="ad-task-steps">1. Watch ads&nbsp; → &nbsp;2. Continue&nbsp; → &nbsp;3. +20 MELON</div>
            <div className="ad-preview"><div className="ad-placeholder" /><div className="ad-preview-copy"><span>+20 MELON · Watch ads, then Continue</span></div><button className="watch-button" onClick={() => setMessage("No task ad is available right now. Try again shortly.")}>Watch ads</button></div>
            <p className="ad-unavailable">No task ad is available right now. Try again shortly.</p>
          </section>

          <section className="missions">
            <h3 className="mission-heading"><span />Missions</h3>
            {missions.map(({ name, progress, reward }) => (
              <article className="mission-card" key={name}>
                <span className="mission-icon" aria-hidden="true">?</span>
                <div className="mission-info"><h4>{name}</h4><p>{progress} · <span>{reward}</span></p></div>
                <button className="claim-button" disabled>Claim</button>
                <div className="mission-progress"><span /></div>
              </article>
            ))}
          </section>
        </div>

        <nav className="bottom-nav" aria-label="Main navigation">
          <Link to="/"><IconHome size={23} stroke={1.8} /><span>Home</span></Link>
          <Link to="/tasks"><IconListCheck size={23} stroke={1.8} /><span>Tasks</span></Link>
          <Link to="/earn" className="selected" aria-current="page"><IconPlayerPlay size={23} stroke={1.8} /><span>Earn</span></Link>
          <Link to="/refer"><IconUsers size={23} stroke={1.8} /><span>Refer</span></Link>
          <Link to="/profile"><IconUser size={23} stroke={1.8} /><span>Profile</span></Link>
        </nav>
      </div>
      {message && <div className="toast" role="status"><IconCheck size={18} /><span>{message}</span><button aria-label="Dismiss message" onClick={() => setMessage("")}><IconX size={17} /></button></div>}
    </main>
  );
}
