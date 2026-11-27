import { Rocket, ChevronRight } from "lucide-react";
import chat from "../assets/chat.png";
import {
  PanelRight,
  SquareCode,
  ChartLine,
  ScanSearch,
  CircleDollarSign,
  ScanEye,
} from "lucide-react";

export default function Chat() {
  const features = [
    {
      icon: PanelRight,
      title: "Editing",
      text: "Editing workflow built into where you work",
    },
    {
      icon: SquareCode,
      title: "API Playground",
      text: "Interactive experience built around your APIs",
    },
    {
      icon: ChartLine,
      title: "Documentation Analytics",
      text: "Understand what users are viewing and where they are converting",
    },
    {
      icon: ScanSearch,
      title: "Search",
      text: "Content is indexed on every update for lightning fast full-text search",
    },
    {
      icon: CircleDollarSign,
      title: "Leads Generator",
      text: "Identify sales prospects viewing your documentation",
    },
    {
      icon: ScanEye,
      title: "Preview Deployments",
      text: "Review and share your changes before they go live",
    },
  ];

  return (
    <div className="relative mt-16 flex w-full flex-col items-center justify-start overflow-hidden bg-[#F3F4F6] px-4 pb-16 md:mt-32 md:pb-28">
      <h6 className="mt-16 flex justify-center gap-1 text-[14px] text-[#1F2937] md:mt-28">
        <Rocket size={18} /> <span>Features</span>
      </h6>
      <h1 className="mt-6 text-center text-3xl text-[#1F2937] sm:text-4xl md:text-5xl">
        Documentation leveled up
      </h1>
      <p className="mt-5.5 text-center text-[16px] text-[#4B5563]">
        Built for the modern business to engage users
      </p>
      <img
        className="relative z-1 mt-10 h-auto w-full max-w-5xl"
        src={chat}
        alt="Chat"
      />

      {/* Gradient blob */}
      <div className="pointer-events-none absolute left-1/2 mt-40 h-120 w-[140%] max-w-4xl -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_closest-side_at_center,#D7F0FF_0%,#D9CFFF_33%,#FFD1EA_67%,#FFE3D2_100%)] blur-[70px] md:mt-80 md:h-220 md:blur-[90px]" />

      <h2 className="relative z-1 mt-10 text-[28px] text-gray-900 md:text-[32px]">
        AI Chat
      </h2>
      <p className="relative z-1 mt-4 max-w-80 text-center text-[15px] leading-6 text-[#4B5563]">
        GPT-4 powered chat box for users to get direct answers to their
        questions
      </p>
      <a href="#">
        <button className="relative z-1 mt-8 inline-flex items-center gap-2 rounded-full bg-[#1F2937] px-6 py-3 text-sm font-medium text-white shadow-lg ring-4 ring-[#1c2333]/10 transition hover:bg-[#2a3347] cursor-pointer">
          Get Started <ChevronRight size={14} />
        </button>
      </a>

      <div className="relative z-1 mt-20 grid w-full max-w-300 grid-cols-1 gap-px bg-gray-200 sm:grid-cols-2 lg:mt-40 lg:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="bg-[#F3F4F6] px-6 py-8">
            <Icon size={26} strokeWidth={1.5} className="text-[#4B5563]" />
            <h3 className="mt-6 text-[15px] text-[#1F2937]">{title}</h3>
            <p className="mt-2 max-w-65 text-[15px] leading-6 text-[#6B7280]">
              {text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}