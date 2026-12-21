import Link from "next/link";
import { profile, whatsappLink } from "@/data/site";
import { ArrowLeft, WhatsAppIcon } from "./icons";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#expertise", label: "Expertise" },
  { href: "/#experience", label: "Experience" },
  { href: "/#recommendations", label: "Reccommendations" },
  { href: profile.resume, label: "Resume" },
];

export function Nav({ back = false }: { back?: boolean }) {
  return (
    <header className="sticky top-0 z-40 px-4 pt-4 sm:px-8 sm:pt-6">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1176px] items-center justify-between gap-4 rounded-full border border-[#23262f] bg-[#0e1015]/80 py-2.5 pr-2.5 pl-4 backdrop-blur-md"
      >
        <Link href="/" className="font-display flex items-center gap-2.5 text-lg font-bold">
          <span className="bg-accent text-ink flex size-[34px] items-center justify-center rounded-full text-sm font-extrabold">
            {profile.initials}
          </span>
          {profile.name}
        </Link>
        <div className="flex items-center gap-7 text-[15px] text-[#c9cdd6]">
          {back ? (
            <Link href="/#work" className="hover:text-accent flex items-center gap-1.5">
              <ArrowLeft /> All work
            </Link>
          ) : (
            links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-accent hidden lg:inline">
                {l.label}
              </a>
            ))
          )}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent text-ink flex items-center gap-2 rounded-full px-5 py-3 font-semibold transition hover:brightness-110"
          >
            <WhatsAppIcon size={18} />
            Let&apos;s Talk
          </a>
        </div>
      </nav>
    </header>
  );
}
