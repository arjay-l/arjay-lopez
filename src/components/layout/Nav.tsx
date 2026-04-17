import { ArrowUp, BookUser, Code, Contact, Download, FileUser, FolderCheck } from "lucide-react";
import { Button } from "../ui/Button";

import Resume from "../.././assets/resume.pdf";

type Props = {
  activeSection: string;
  showNav: boolean;
};

export default function Nav({ activeSection, showNav }: Props) {
  const navItems = [
    { label: "about", link: "#about", icon: BookUser },
    { label: "skills", link: "#skills", icon: Code },
    { label: "project", link: "#project", icon: FolderCheck },
    { label: "contact", link: "#contact", icon: Contact },
  ];

  return (
    <>
      <nav
        className={`${showNav ? "" : "opacity-0 pointer-events-none"} duration-500 md:top-4 bottom-4 md:bottom-auto left-1/2 z-2 fixed flex justify-center items-center gap-4 bg-dark-3/50 backdrop-blur-sm px-4 py-2 rounded-full ring-2 ring-white/5 w-fit -translate-x-1/2`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <Button
              key={item.label}
              as="a"
              href={`${item.link}`}
              className={`flex items-center p-3 md:px-3 md:py-1 text-secondary hover:text-primary capitalize rounded-full ring-tertiary/50 duration-200 ${item.label == activeSection && "bg-tertiary/10 ring-2"}`}
            >
              <p className="hidden md:block">{item.label}</p>
              <Icon size={20} className={`md:hidden ${item.label == activeSection && "text-tertiary"}`} />
            </Button>
          );
        })}

        <Button
          as="a"
          href={Resume}
          target="_blank"
          className="hover:bg-white/10 px-6 py-2 rounded-full ring-outline/50 ring text-secondary hover:text-primary capitalize"
        >
          <p className="flex items-center gap-2">
            <span className="hidden md:block">Resume</span> <Download size={16} strokeWidth={3} className="hidden md:block" /> <FileUser size={20} className="md:hidden block" />
          </p>
        </Button>
      </nav>

      <Button
        as="a"
        href="#hero"
        className={`${showNav ? "translate-y-[150%] opacity-0 pointer-events-none" : ""} bottom-4 duration-500  md:left-auto md:right-4 left-1/2 z-2 fixed flex justify-center items-center gap-4 bg-dark-3/50 backdrop-blur-sm px-4 py-2 rounded-full ring-2 ring-white/5 w-fit -translate-x-1/2 md:translate-x-0`}
      >
        <ArrowUp />
      </Button>
    </>
  );
}
