import { useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import logo from "../assets/fullicon.svg";

const columns = {
  Product: ["Documentation", "Pricing", "Enterprise"],
  Company: ["Customers", "Careers", "Blog"],
};

// lucide has no X (Twitter) logo, so this one stays inline
const XIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor">
    <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
  </svg>
);

const SlackIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-4.5 w-4.5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
  >
    <rect x="3" y="9.5" width="7" height="3.5" rx="1.75" />
    <rect x="14" y="11" width="7" height="3.5" rx="1.75" />
    <rect x="9.5" y="3" width="3.5" height="7" rx="1.75" />
    <rect x="11" y="14" width="3.5" height="7" rx="1.75" />
  </svg>
);

const socials = [
  { label: "X", Icon: XIcon },
  { label: "GitHub", Icon: GithubIcon },
  { label: "Slack", Icon: SlackIcon },
];

const themes = [
  { id: "system", label: "System", Icon: Monitor },
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
];

export default function Footer() {
  const [theme, setTheme] = useState("system");

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const pick = (id) => {
    setTheme(id);
    const dark =
      id === "dark" ||
      (id === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  };

  return (
    <div className="mt-20 flex items-center justify-center px-0 md:mt-36 md:px-4">
      <footer className="w-full max-w-6xl rounded-t-2xl bg-white px-6 pt-16 text-sm text-slate-900 md:px-16 md:pt-24 dark:bg-slate-950 dark:text-slate-100">
        <div className="mx-auto max-w-250">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1fr_auto_auto] md:gap-x-35">
            <div className="col-span-2 flex flex-col justify-between md:col-span-1">
              <div className="flex items-center gap-2 text-xl font-bold">
                <img
                  src={logo}
                  alt="Logo"
                  className="cursor-pointer"
                  onClick={scrollToTop}
                />
              </div>
              <div className="mt-8 flex items-center text-slate-500 md:mt-24 dark:text-slate-400">
                {socials.map(({ label, Icon }, i) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className={`px-3 first:pl-0 hover:text-slate-900 dark:hover:text-white ${i ? "border-l border-slate-200 dark:border-slate-800" : ""}`}
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(columns).map(([title, links]) => (
              <nav key={title} className="md:min-w-42.5">
                <h3 className="mb-6 text-[15px]">{title}</h3>
                <ul className="space-y-5">
                  {links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-[15px] text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-5 border-t border-slate-200 py-8 sm:grid-cols-3 md:mt-20 dark:border-slate-800">
            <a
              href="#"
              className="mx-auto flex w-fit items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 sm:mx-0 dark:border-slate-800"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              All systems normal
            </a>
            <p className="order-last text-center text-slate-500 sm:order-0 dark:text-slate-400">
              © 2023 Mintlify, Inc.
            </p>
            <div className="flex justify-center gap-5 text-slate-500 sm:justify-end dark:text-slate-400">
              {themes.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  onClick={() => pick(id)}
                  aria-label={label}
                  aria-pressed={theme === id}
                  className="hover:text-slate-900 aria-pressed:text-slate-900 dark:hover:text-white dark:aria-pressed:text-white"
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}