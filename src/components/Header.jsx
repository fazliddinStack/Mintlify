import { useState } from "react";
import headerImg from "../assets/div.rounded-md.png";

const Icon = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const tabs = [
  {
    id: "guides",
    label: "Guides",
    icon: (
      <Icon>
        <path d="M12 7v14" />
        <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
      </Icon>
    ),
  },
  {
    id: "api",
    label: "API Reference",
    icon: (
      <Icon>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M15 3v18" />
      </Icon>
    ),
  },
  {
    id: "sdk",
    label: "SDK Docs",
    icon: (
      <Icon>
        <rect width="20" height="5" x="2" y="3" rx="1" />
        <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
        <path d="M10 12h4" />
      </Icon>
    ),
  },
  {
    id: "chat",
    label: "Chat",
    icon: (
      <Icon>
        <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
        <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
      </Icon>
    ),
  },
];

export default function Header() {
  const [active, setActive] = useState("guides");

  return (
    <div className="header">
      <h1>The documentation <br /> you want, effortlessly</h1>
      <p>
        Meet the modern standard for public facing documentation. Beautiful out
        of <br /> the box, easy to maintain, and optimized for user engagement.
      </p>

      <div className="headerLinks">
        <a href="#">Get Started</a>
        <a href="#">Documentation</a>
      </div>

      <div className="tabs" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active === tab.id}
            className={`tab ${active === tab.id ? "active" : ""}`}
            onClick={() => setActive(tab.id)}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
        
        <div className="headerImg">
          <img src={headerImg} alt="" width={1000}/>
        </div>

        <div className="headerBottom">
          <span>Powering developer experiences from fast growing startups to enterprises.</span>
          <b><a href="#">Learn More</a></b>
        </div>
    </div>
  );
}
