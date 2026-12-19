"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { shellWidth } from "@/lib/width";
import { Dumbbell, BookOpen } from "lucide-react";
import DarkModeToggleButton from "./DarkModeToggleButton";

const NAV = [
  { href: "/fitness", label: "Fitness", Icon: Dumbbell },
  { href: "/writings", label: "Writings", Icon: BookOpen },
];

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="w-full border-b border-zinc-200 dark:border-zinc-800 bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className={`${shellWidth(pathname)} mx-auto px-8 h-16 flex items-center justify-between`}>
        <Link href="/" className="font-bold text-xl tracking-tight">
          Eugene Teu
        </Link>
        <div className="flex items-center gap-2">
          {NAV.map(({ href, label, Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                title={label}
                className={`flex items-center justify-center w-10 h-10 rounded-xl border transition-colors ${
                  active
                    ? "border-foreground bg-zinc-100 dark:bg-zinc-800 text-foreground"
                    : "border-neutral-300 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400 hover:text-foreground hover:border-neutral-500"
                }`}
              >
                <Icon size={16} />
              </Link>
            );
          })}
          <DarkModeToggleButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
