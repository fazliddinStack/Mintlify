import { useState } from "react";
import { Heart } from "lucide-react";

const columns = [
  [
    {
      name: "Name Surname",
      role: "CEO, Company",
      img: 11,
      text: "Short testimonial text goes here. Replace it with a real review from your customer.",
    },
    {
      name: "Name Surname",
      role: "Co-founder, Company",
      img: 12,
      text: "Medium length testimonial text goes here. It can take a few lines, and the card grows with the content automatically. Replace it with a real review.",
    },
    {
      name: "Name Surname",
      role: "Co-founder, Company",
      img: 5,
      text: "Longer testimonial text goes here. This one is used to show how cards of different heights stack in a masonry layout. Replace it with a real review from your customer, and keep adding more cards below if you need them.",
    },
  ],
  [
    {
      name: "Name Surname",
      role: "CEO, Company",
      img: 33,
      text: "Longer testimonial text goes here. It is used to show how cards of different heights stack in a masonry layout, so the columns look natural and uneven. Replace it with a real review from your customer.",
    },
    {
      name: "Name Surname",
      role: "Co-founder, Company",
      img: 14,
      text: "Short testimonial text goes here. Replace it with a real review.",
    },
    {
      name: "Name Surname",
      role: "Head of Product, Company",
      img: 47,
      text: "Medium length testimonial text goes here. It can take a few lines, and the card grows with the content. Replace it with a real review from your customer.",
    },
  ],
  [
    {
      name: "Name Surname",
      role: "CEO, Company",
      img: 9,
      text: "Short testimonial text goes here. Replace it with a real review from your customer.",
    },
    {
      name: "Name Surname",
      role: "CEO, Company",
      img: 15,
      text: "Longer testimonial text goes here. It is used to show how cards of different heights stack in a masonry layout, so the columns look natural. Replace it with a real review from your customer.",
    },
    {
      name: "Name Surname",
      role: "Co-founder, Company",
      img: 52,
      text: "Longer testimonial text goes here. This one is used to show how cards of different heights stack in a masonry layout. Replace it with a real review from your customer, and keep adding more cards below.",
    },
  ],
];

function Card({ name, role, img, text }) {
  return (
    <div className="rounded-2xl border border-gray-200/70 bg-white p-5">
      <div className="flex items-center gap-3">
        <img
          src={`https://i.pravatar.cc/80?img=${img}`}
          alt={name}
          className="size-10 rounded-full object-cover"
        />
        <div>
          <p className="text-[13px] text-[#1F2937]">{name}</p>
          <p className="text-[12px] text-gray-500">{role}</p>
        </div>
      </div>
      <p className="mt-4 text-[13px] leading-5 text-[#4B5563]">{text}</p>
    </div>
  );
}

export default function WallOfLove() {
  const [open, setOpen] = useState(false);

  return (
    <section className="mx-auto flex w-full flex-col items-center px-4 py-16 sm:px-6 md:py-24">
      <h6 className="flex items-center gap-1.5 text-[12px] text-[#1F2937]">
        <Heart size={12} fill="currentColor" /> <span>Wall of love</span>
      </h6>
      <h1 className="mt-5 text-center text-3xl text-[#1F2937] sm:text-4xl md:text-5xl">
        Built to impress
      </h1>
      <p className="mt-4 text-center text-[14px] text-[#4B5563]">
        Why leading companies build with your product
      </p>

      {/* Mobil: 1 ustun, sm+: 3 ustun */}
      <div
        className={`relative mt-10 w-full max-w-md overflow-hidden transition-all duration-500 sm:max-w-150 md:mt-16 ${
          open ? "max-h-[4000px]" : "max-h-160"
        }`}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {columns.map((col, i) => (
            <div key={i} className="flex flex-col gap-3">
              {col.map((item, j) => (
                <Card key={j} {...item} />
              ))}
            </div>
          ))}
        </div>

        {/* Pastdagi xiralashish */}
        {!open && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-[linear-gradient(to_top,white_15%,transparent)]" />
        )}
      </div>

      <button
        onClick={() => setOpen(!open)}
        className={`relative z-10 rounded-full border border-gray-200 bg-white px-4 py-1.5 text-[12px] text-[#1F2937] transition hover:bg-gray-50 ${
          open ? "mt-8" : "-mt-5"
        }`}
      >
        {open ? "Show less" : "Show more"}
      </button>
    </section>
  );
}