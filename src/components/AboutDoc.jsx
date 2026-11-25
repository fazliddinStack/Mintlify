import { BookOpen } from "lucide-react";
import top1 from "../assets/top1.png";
import top2 from "../assets/top2.png";
import bottom1 from "../assets/bottom1.png";
import bottom2 from "../assets/bottom2.png";
import bottom3 from "../assets/bottom3.png";

const cards = [
  {
    img: top1,
    box: "col-span-3 h-[304px] rounded-[40px_20px_20px_20px]",
    imgClass: "w-[95%] h-full",
    title: "Gorgeous out of the box",
    desc: "Opinionated when you're lazy, but infinitely flexible when you need it to be",
  },
  {
    img: top2,
    box: "col-span-3 h-[304px] rounded-[20px_40px_20px_20px]",
    imgClass: "w-[95%] h-full",
    title: "Developer forward",
    desc: "Content is powered by markdown and lives alongside your codebase",
  },
  {
    img: bottom1,
    box: "col-span-2 h-[352px] rounded-[20px_20px_20px_40px]",
    imgClass: "w-full h-[300px]",
    title: "Built for performance",
    desc: (
      <>
        Meticulously designed and optimized for a <br /> great user experience
      </>
    ),
  },
  {
    img: bottom2,
    box: "col-span-2 h-[352px] rounded-[20px]",
    imgClass: "w-full h-[300px]",
    title: "Conversion as a priority",
    desc: "Crafted for more user engagement and conversions",
  },
  {
    img: bottom3,
    box: "col-span-2 h-[352px] rounded-[20px_20px_40px_20px]",
    imgClass: "w-full h-[400px]",
    title: "Effortlessly maintained",
    desc: "Designed to make updating documentation easy",
  },
];

export default function AboutDoc() {
  return (
    <div className="mt-32 flex w-full flex-col items-center justify-center px-5 py-15 font-sans">
      <div className="flex items-center gap-2 text-[14px] text-[#1F2937]">
        <BookOpen size={15} />
        <span>The modern standard</span>
      </div>

      <h1 className="mt-5 mb-2.5 max-w-162.5 text-center text-[42px] leading-13.75 font-normal text-[#1F2937]">
        Beautiful documentation that converts users
      </h1>
      <p className="mt-3.5 mb-10 text-base text-[#777]">
        A platform you can rely on to reach your audience
      </p>

      <div className="grid w-full max-w-275 grid-cols-6 gap-2.5">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`flex min-w-0 flex-col items-center justify-end overflow-hidden bg-[#f5f5f5] text-center font-sans ${card.box}`}
          >
            <div className="relative mb-2.5 flex h-55 w-full items-center justify-center after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:bg-[linear-gradient(to_top,#f5f5f5_0%,rgba(245,245,245,0.4)_50%,transparent_100%)]">
              <img src={card.img} alt="" className={`object-contain ${card.imgClass}`} />
            </div>
            <p className="mt-1.25 mb-2.5 text-[14px] text-black">{card.title}</p>
            <p className="mt-3.5 text-[12px] leading-normal text-[#777]">
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}