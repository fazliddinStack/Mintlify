import { Rocket } from "lucide-react";

export default function Chat() {
  return (
    <>
      <div className="flex items-center justify-start flex-col w-full h-362.75 bg-[#F3F4F6] mt-32">
        <h6 className="flex justify-center gap-1 text-[14px] mt-28 text-[#1F2937]">
          <Rocket size={18} /> <span>Features</span>
        </h6>
        <h1 className="text-5xl text-[#1F2937] mt-6">Documentation leveled up</h1>
        <p className="text-[16px] text-[#4B5563] mt-5.5">Built for the modern business to engage users</p>
      </div>
    </>
  );
}
