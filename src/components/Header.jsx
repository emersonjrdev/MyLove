import { useEffect, useState } from "react";
import { Heart, Menu, Moon, Sun, X } from "lucide-react";
import Button from "./ui/Button";
import MusicButton from "./MusicButton";

const links = [
  { href: "#carta", label: "Carta" },
  { href: "#motivos", label: "Motivos" },
  { href: "#historia", label: "Nossa história" },
  { href: "#musica", label: "Música" },
  { href: "#galeria", label: "Galeria" },
];

export default function Header({ dark, onToggleTheme, music }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-suave ${
        scrolled || menuOpen ? "border-b border-wine/10 bg-paper/85 backdrop-blur-md" : "bg-transparent"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#inicio" className="group flex min-h-[44px] items-center gap-2 text-wine" onClick={() => setMenuOpen(false)}>
          <Heart size={16} fill="currentColor" className="transition-transform duration-500 group-hover:scale-110" aria-hidden="true" />
          <span className="font-display text-lg italic">Para minha pequena</span>
        </a>

        <nav aria-label="Seções" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-3 py-2 text-sm text-ink-soft transition hover:bg-wine/[0.06] hover:text-wine"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <MusicButton music={music} compact />
          <Button
            variant="icon"
            aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"}
            onClick={onToggleTheme}
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
          <Button
            variant="icon"
            className="lg:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-celular"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      <nav
        id="menu-celular"
        aria-label="Seções"
        hidden={!menuOpen}
        className="border-t border-wine/10 lg:hidden"
      >
        <ul className="mx-auto max-w-6xl px-4 py-3">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="font-display flex min-h-[48px] items-center border-b border-wine/[0.06] text-xl italic text-ink last:border-0"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
