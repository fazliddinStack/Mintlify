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
  "flex items-center justify-center gap-2 rounded-[30px] border-0 px-4 py-2 text-[14px] whitespace-nowrap cursor-pointer transition " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10b981]";
const tabActive = "bg-white text-[#0F4F57] shadow-[0_1px_3px_rgba(0,0,0,0.08)]";
const tabIdle =
  "bg-transparent text-[#4a5a60] hover:bg-white/30 hover:text-[#0f1f24]";

export default function Header() {
  const [active, setActive] = useState("guides");

  return (
    <div className="h-325 w-full bg-[#E3FBF0] font-sans">
      <h1 className="pt-16.75 text-center text-[59px] leading-16 font-normal text-[#0F4F57]">
        The documentation <br /> you want, effortlessly
      </h1>
      <p className="pt-6.75 text-center text-base leading-8 font-normal text-[#0F4F57]">
        Meet the modern standard for public facing documentation. Beautiful out
        of <br /> the box, easy to maintain, and optimized for user engagement.
      </p>

      <div className="mt-8 flex items-center justify-center gap-10 text-base font-normal">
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

      <div
        role="tablist"
        className="mx-auto mt-15 flex w-125 items-center justify-center gap-1 rounded-[30px] border-2 border-[#28616714] bg-emerald-500/10 p-1.5 text-[14px] font-normal max-[560px]:max-w-full max-[560px]:overflow-x-auto"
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

      <div className="mt-6.25 mb-24 flex items-center justify-center">
        <img src={headerImg} alt="" width={1000} />
      </div>

      <div className="flex justify-center gap-1.5">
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
