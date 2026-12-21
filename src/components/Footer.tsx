import { profile, whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-[#1c1f27]">
      <div className="text-subtle mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4 px-6 py-7 text-sm sm:px-8">
        <span>
          © 2026 {profile.name} · {profile.role}
        </span>
        <a href={`mailto:${profile.email}`} className="hover:text-accent">
          {profile.email}
        </a>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${profile.name.split(" ")[0]} on WhatsApp`}
      className="pulse bg-accent text-ink fixed right-5 bottom-5 z-50 flex size-[60px] items-center justify-center rounded-full shadow-lg transition hover:scale-105 sm:right-7 sm:bottom-7"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
