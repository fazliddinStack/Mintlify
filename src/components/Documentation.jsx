import { ChevronRight } from "lucide-react";
import doc from "../assets/doc.svg"

export default function Documentation() {
  return (
    <>
      <div className="flex justify-center items-center">
        <div className="w-6xl h-265.25 rounded-3xl bg-[#F3F4F6] text-center flex justify-center items-center flex-col">
          <h1 className="text-5xl text-[#1F2937] max-w-150 leading-14 -mt-130">
            The documentation you want, available today
          </h1>
          <p className="text-[#4B5563] text-[16px] mt-3.5">
            Begin your documentation journey
          </p>

          <div className="flex items-center justify-center gap-7">
            <a href="#">
              <button className="relative z-1 mt-8 inline-flex items-center gap-2 rounded-full bg-[#1F2937] px-6 py-3 text-sm font-medium text-white shadow-lg ring-4 ring-[#1c2333]/10 transition hover:bg-[#2a3347] cursor-pointer">
                Get Started <ChevronRight size={14} />
              </button>
            </a>
            <a href="#">
              <button className="relative z-1 mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium bg-transparent text-[#1F2937] shadow-lg ring-4 ring-[#1c2333]/10 transition cursor-pointer">
                Contact Sales
              </button>
            </a>
          </div>
          
          <img src={doc} alt="" className="absolute mt-115 object-cover w-230"/>
        </div>
      </div>
    </>
  );
}
