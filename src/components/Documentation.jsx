import { ChevronRight } from "lucide-react";
import doc from "../assets/doc.svg";

export default function Documentation() {
  return (
    <div className="flex items-center justify-center px-4 sm:px-6">
      <div className="flex w-full max-w-6xl flex-col items-center overflow-hidden rounded-3xl bg-[#F3F4F6] px-4 pt-16 text-center md:pt-24">
        <h1 className="max-w-150 text-3xl leading-10 text-[#1F2937] sm:text-4xl sm:leading-12 md:text-5xl md:leading-14">
          The documentation you want, available today
        </h1>
        <p className="mt-3.5 text-[16px] text-[#4B5563]">
          Begin your documentation journey
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-0">
          <a href="#">
            <button className="relative z-1 mt-8 inline-flex items-center gap-2 rounded-full bg-[#1F2937] px-6 py-3 text-sm font-medium text-white shadow-lg ring-4 ring-[#1c2333]/10 transition hover:bg-[#2a3347] cursor-pointer">
              Get Started <ChevronRight size={14} />
            </button>
          </a>
          <a href="#">
            <button className="relative z-1 mt-8 inline-flex items-center gap-2 rounded-full bg-transparent px-6 py-3 text-sm font-medium text-[#1F2937] shadow-lg ring-4 ring-[#1c2333]/10 transition cursor-pointer">
              Contact Sales
            </button>
          </a>
        </div>

        <img
          src={doc}
          alt=""
          className="mt-12 h-auto w-full max-w-230 object-cover md:mt-16"
        />
      </div>
    </div>
  );
}