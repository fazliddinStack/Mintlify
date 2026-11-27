import { BookOpen } from "lucide-react";
import top1 from "../assets/top1.png";
import top2 from "../assets/top2.png";
import bottom1 from "../assets/bottom1.png";
import bottom2 from "../assets/bottom2.png";
import bottom3 from "../assets/bottom3.png";

// Grid: mobil 1 ustun -> sm 2 ustun -> lg 6 ustun (3 + 2 qatorlik)
const cards = [
  {
    img: top1,
    box: "lg:col-span-3 h-[304px] rounded-[30px_20px_20px_20px] lg:rounded-[40px_20px_20px_20px]",
    imgClass: "w-[95%] h-full",
    title: "Gorgeous out of the box",
    desc: "Opinionated when you're lazy, but infinitely flexible when you need it to be",
  },
  {
    img: top2,
    box: "lg:col-span-3 h-[304px] rounded-[20px_30px_20px_20px] lg:rounded-[20px_40px_20px_20px]",
    imgClass: "w-[95%] h-full",
    title: "Developer forward",
    desc: "Content is powered by markdown and lives alongside your codebase",
  },
  {
    img: bottom1,
    box: "lg:col-span-2 h-[352px] rounded-[20px_20px_20px_40px]",
    imgClass: "w-full h-[300px]",
    title: "Built for performance",
    desc: (
      <>
        Meticulously designed and optimized for a <br className="hidden lg:block" /> great user experience
      </>
    ),
  },
  {
    img: bottom2,
    box: "lg:col-span-2 h-[352px] rounded-[20px]",
    imgClass: "w-full h-[300px]",
    title: "Conversion as a priority",
    desc: "Crafted for more user engagement and conversions",
  },
  {
    img: bottom3,
    box: "sm:col-span-2 lg:col-span-2 h-[352px] rounded-[20px_20px_40px_20px]",
    imgClass: "w-full h-[400px]",
    title: "Effortlessly maintained",
    desc: "Designed to make updating documentation easy",
  },
];

export default function AboutDoc() {
  return (
    <div className="mt-16 flex w-full flex-col items-center justify-center px-4 py-10 font-sans sm:px-5 md:mt-32 md:py-15">
      <div className="flex items-center gap-2 text-[14px] text-[#1F2937]">
        <BookOpen size={15} />
        <span>The modern standard</span>
      </div>

      <h1 className="mt-5 mb-2.5 max-w-162.5 text-center text-[30px] leading-9 font-normal text-[#1F2937] sm:text-[36px] sm:leading-11 md:text-[42px] md:leading-13.75">
        Beautiful documentation that converts users
      </h1>
      <p className="mt-3.5 mb-8 text-center text-base text-[#777] md:mb-10">
        A platform you can rely on to reach your audience
      </p>

      <div className="grid w-full max-w-275 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`flex min-w-0 flex-col items-center justify-end overflow-hidden bg-[#f5f5f5] px-3 text-center font-sans ${card.box}`}
          >
            <div className="relative mb-2.5 flex h-55 w-full items-center justify-center after:pointer-events-none after:absolute after:inset-0 after:content-[''] after:bg-[linear-gradient(to_top,#f5f5f5_0%,rgba(245,245,245,0.4)_50%,transparent_100%)]">
              <img src={card.img} alt="" className={`object-contain ${card.imgClass}`} />
            </div>
            <p className="mt-1.25 mb-2.5 text-[14px] text-black">{card.title}</p>
            <p className="mt-3.5 mb-4 text-[12px] leading-normal text-[#777]">
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}