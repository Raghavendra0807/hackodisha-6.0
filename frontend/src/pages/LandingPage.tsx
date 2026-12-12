import { ArrowDown, ArrowRight, Check, ClipboardList, Hand, HeartPulse, LockKeyhole, MessageSquareText } from "lucide-react";
import { Link } from "react-router-dom";
import { Brand } from "../components/ui";
import "./LandingPage.css";

const workspaces = [
  {
    icon: Hand,
    title: "Patient kiosk",
    copy: "Use large touch controls to share symptoms. Review each detail before it reaches the care team.",
    to: "/patient",
    action: "Open patient kiosk",
  },
  {
    icon: ClipboardList,
    title: "Clinician workspace",
    copy: "Review confirmed intake, see how each detail was entered, and approve messages for the patient.",
    to: "/doctor/login",
    action: "Open clinician workspace",
  },
];

export function LandingPage() {
  return (
    <div className="signal-home">
      <header className="signal-header signal-wrap">
        <Brand />
        <nav aria-label="Primary navigation">
          <a href="#workspaces">Workspaces</a>
          <Link to="/about">About</Link>
          <Link className="signal-nav-demo" to="/demo">Try demo <ArrowRight size={15} /></Link>
        </nav>
      </header>
      <main>
        <section className="signal-hero signal-wrap" aria-labelledby="signal-title">
          <div className="signal-intro">
            <p className="signal-kicker"><span /> Accessible clinical communication</p>
            <h1 id="signal-title">Care starts with <em>being understood.</em></h1>
            <p className="signal-lede">A shared space for deaf and hard-of-hearing patients and clinicians to communicate through visual intake, captions, and approved instructions.</p>
            <div className="signal-actions">
              <Link className="signal-primary" to="/demo">Try the walkthrough <ArrowRight size={19} /></Link>
              <a className="signal-secondary" href="#workspaces">Explore workspaces <ArrowDown size={17} /></a>
            </div>
            <p className="signal-note">Synthetic prototype for team review</p>
          </div>
          <div className="signal-preview">
            <div className="signal-preview-top"><span><HeartPulse size={19} /> SignalCare</span><span>Sample visit</span></div>
            <div className="signal-preview-body">
              <section className="signal-example">
                <div className="signal-example-icon"><Hand size={21} /></div>
                <div><p>Patient intake</p><h2>What would you like to share?</h2></div>
                <div className="signal-answer"><span>Headache</span><span><Check size={14} /> Confirmed by patient</span></div>
              </section>
              <section className="signal-example signal-example-message">
                <div className="signal-example-icon"><MessageSquareText size={21} /></div>
                <div><p>Doctor-approved message</p><h2>Ask me to repeat or write it down anytime.</h2></div>
              </section>
            </div>
            <div className="signal-preview-foot"><LockKeyhole size={15} /> Camera processing stays on the device.</div>
          </div>
        </section>
        <section className="signal-workspaces" id="workspaces" aria-labelledby="signal-workspaces-title">
          <div className="signal-wrap">
            <h2 id="signal-workspaces-title">Choose your workspace</h2>
            <div className="signal-workspace-grid">
              {workspaces.map(({ icon: Icon, title, copy, to, action }) => (
                <article className="signal-workspace" key={to}>
                  <span className="signal-example-icon"><Icon size={23} /></span>
                  <h3>{title}</h3><p>{copy}</p>
                  <Link to={to}>{action} <ArrowRight size={17} /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="signal-footer signal-wrap">
        <Brand />
        <Link to="/about">Prototype limitations and privacy <ArrowRight size={14} /></Link>
      </footer>
    </div>
  );
}
