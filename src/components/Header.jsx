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
    className="size-4 shrink-0"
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

const tabBase =
  "flex items-center justify-center gap-2 rounded-[30px] border-0 px-3 sm:px-4 py-2 text-[14px] whitespace-nowrap cursor-pointer transition " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10b981]";
const tabActive = "bg-white text-[#0F4F57] shadow-[0_1px_3px_rgba(0,0,0,0.08)]";
const tabIdle =
  "bg-transparent text-[#4a5a60] hover:bg-white/30 hover:text-[#0f1f24]";

export default function Header() {
  const [active, setActive] = useState("guides");

  return (
    <div className="w-full bg-[#E3FBF0] px-4 pb-16 font-sans sm:px-6 md:pb-24">
      <h1 className="pt-10 text-center text-[34px] leading-10 font-normal text-[#0F4F57] sm:text-5xl sm:leading-13 md:pt-16.75 md:text-[59px] md:leading-16">
        The documentation <br className="hidden sm:block" /> you want,
        effortlessly
      </h1>
      <p className="mx-auto max-w-2xl pt-5 text-center text-base leading-7 font-normal text-[#0F4F57] md:pt-6.75 md:leading-8">
        Meet the modern standard for public facing documentation. Beautiful out
        of <br className="hidden md:block" /> the box, easy to maintain, and
        optimized for user engagement.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-base font-normal sm:gap-10">
        <a
          href="#"
          className="rounded-full border-[5px] border-[#BFDBD8] bg-[#286167] px-7.5 py-2.75 text-white transition-all hover:bg-[#0F4F57]"
        >
          Get Started
        </a>
        <a href="#" className="text-[#0F4F57] hover:underline">
          Documentation
        </a>
      </div>

      {/* Tabs: ekranga sig'masa gorizontal scroll */}
      <div className="mt-10 flex justify-center md:mt-15">
        <div
          role="tablist"
          className="flex w-full max-w-125 items-center gap-1 overflow-x-auto rounded-[30px] border-2 border-[#28616714] bg-emerald-500/10 p-1.5 text-[14px] font-normal sm:justify-center"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={active === tab.id}
              className={`${tabBase} ${active === tab.id ? tabActive : tabIdle}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6.25 mb-12 flex items-center justify-center md:mb-24">
        <img
          src={headerImg}
          alt=""
          className="h-auto w-full max-w-250"
        />
      </div>

      <div className="flex flex-col items-center justify-center gap-1.5 text-center sm:flex-row">
        <span className="text-base font-normal text-[#0F4F57]/70">
          Powering developer experiences from fast growing startups to
          enterprises.
        </span>
        <b className="text-base font-medium text-[#0F4F57]/90">
          <a href="#" className="text-[#0F4F57]">
            Learn More
          </a>
        </b>
      </div>
    </div>
  );
}