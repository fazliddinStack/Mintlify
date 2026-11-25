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
    <>
      <div className="flex items-center justify-start flex-col w-full h-362.75 bg-[#F3F4F6] mt-32">
        <h6 className="flex justify-center gap-1 text-[14px] mt-28 text-[#1F2937]">
          <Rocket size={18} /> <span>Features</span>
        </h6>
        <h1 className="text-5xl text-[#1F2937] mt-6">
          Documentation leveled up
        </h1>
        <p className="text-[16px] text-[#4B5563] mt-5.5">
          Built for the modern business to engage users
        </p>
        <img className="relative z-1 mt-10" src={chat} alt="Chat" />

        <div className="absolute mt-80 rounded-full blur-[90px] w-4xl h-220 bg-[radial-gradient(ellipse_closest-side_at_center,#D7F0FF_0%,#D9CFFF_33%,#FFD1EA_67%,#FFE3D2_100%)]" />

        <h2 className="relative z-1 text-[32px] text-gray-900">AI Chat</h2>
        <p className="relative z-1 mt-4 max-w-80 text-center text-[15px] leading-6 text-[#4B5563]">
          GPT-4 powered chat box for users to get direct answers to their
          questions
        </p>
        <a href="#">
          <button className="relative z-1 mt-8 inline-flex items-center gap-2 rounded-full bg-[#1F2937] px-6 py-3 text-sm font-medium text-white shadow-lg ring-4 ring-[#1c2333]/10 transition hover:bg-[#2a3347] cursor-pointer">
            Get Started <ChevronRight size={14} />
          </button>
        </a>

        <div className="grid w-300 grid-cols-1 gap-px bg-gray-200 md:grid-cols-3 relative z-1 mt-40">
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
    </>
  );
}
